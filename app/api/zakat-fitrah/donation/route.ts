
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { verifyToken } from "@/lib/auth/jwt";
import { cookies } from "next/headers";
import { generateDonationAccessToken } from "@/lib/donation/access-token";
import midtransClient from "midtrans-client";

export async function POST(req: Request) {
  let donationId: number | null = null;

  try {
    const body = await req.json();

    // Validasi jumlah jiwa
    const fitrahPeople = Number(body.fitrahPeople);

    if (
      !Number.isSafeInteger(fitrahPeople) ||
      fitrahPeople < 1 ||
      fitrahPeople > 1000
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Jumlah jiwa harus antara 1 sampai 1000.",
        },
        { status: 400 }
      );
    }

    // Validasi identitas muzaki
    const donorName = String(body.donorName ?? "").trim();
    const email = String(body.email ?? "").trim().toLowerCase();
    const phone = String(body.phone ?? "").trim();
    const message = String(body.message ?? "").trim();

    if (donorName.length < 2 || donorName.length > 150) {
      return NextResponse.json(
        { success: false, message: "Nama muzaki tidak valid." },
        { status: 400 }
      );
    }

    if (
      email.length > 254 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    ) {
      return NextResponse.json(
        { success: false, message: "Alamat email tidak valid." },
        { status: 400 }
      );
    }

    if (phone.length > 30 || message.length > 1000) {
      return NextResponse.json(
        { success: false, message: "Data kontak atau pesan terlalu panjang." },
        { status: 400 }
      );
    }

    // Pastikan konfigurasi Midtrans lengkap
    const serverKey = process.env.MIDTRANS_SERVER_KEY;
    const clientKey = process.env.MIDTRANS_CLIENT_KEY;

    if (!serverKey || !clientKey) {
      return NextResponse.json(
        {
          success: false,
          message: "Konfigurasi Midtrans belum lengkap.",
        },
        { status: 500 }
      );
    }

    // Ambil tarif terbaru
    const setting = await prisma.zakatFitrahSetting.upsert({
      where: { id: 1 },
      update: {},
      create: {
        id: 1,
        ratePerPerson: 50000,
      },
    });

    const fitrahRate = setting.ratePerPerson;
    const amount = fitrahPeople * fitrahRate;

    if (!Number.isSafeInteger(amount) || amount < 1) {
      return NextResponse.json(
        { success: false, message: "Nominal pembayaran tidak valid." },
        { status: 400 }
      );
    }

    // Cari campaign Zakat Fitrah
    const campaign = await prisma.campaign.findFirst({
      where: {
        slug: "zakat-fitrah",
        type: "ZAKAT_FITRAH",
        isActive: true,
      },
    });

    if (!campaign) {
      return NextResponse.json(
        {
          success: false,
          message: "Campaign Zakat Fitrah belum tersedia atau tidak aktif.",
        },
        { status: 404 }
      );
    }

    // Ambil user dari JWT
    const cookieStore = await cookies();
    const token = cookieStore.get("token")?.value;

    let userId: number | null = null;

    if (token) {
      const user = verifyToken(token);
      if (user) userId = user.id;
    }

    // Buat token khusus tamu
    const guestAccess =
      userId === null ? generateDonationAccessToken() : null;

    const orderId = `FITRAH-${Date.now()}-${Math.floor(
      Math.random() * 1000
    )}`;

    // Simpan transaksi
    const donation = await prisma.donation.create({
      data: {
        donorName,
        email,
        phone: phone || "",
        message: message || null,
        amount,
        fitrahPeople,
        fitrahRate,
        orderId,
        paymentStatus: "PENDING",
        campaignId: campaign.id,
        userId,
        ...(guestAccess
          ? { accessTokenHash: guestAccess.accessTokenHash }
          : {}),
      },
    });

    donationId = donation.id;

    // Buat transaksi Midtrans Snap
    const snap = new midtransClient.Snap({
      isProduction: process.env.MIDTRANS_IS_PRODUCTION === "true",
      serverKey,
      clientKey,
    });

    const parameter = {
      transaction_details: {
        order_id: orderId,
        gross_amount: amount,
      },
      customer_details: {
        first_name: donorName,
        email,
        phone: phone || undefined,
      },
      credit_card: {
        secure: true,
      },
    };

    const transaction = await snap.createTransaction(parameter);

    const updatedDonation = await prisma.donation.update({
      where: { id: donation.id },
      data: { snapToken: transaction.token },
      select: {
        id: true,
        donorName: true,
        email: true,
        amount: true,
        paymentStatus: true,
        orderId: true,
        snapToken: true,
        campaignId: true,
        userId: true,
        fitrahPeople: true,
        fitrahRate: true,
      },
    });

    return NextResponse.json({
      success: true,
      donation: updatedDonation,
      accessToken: guestAccess?.accessToken ?? null,
      token: transaction.token,
      redirect_url: transaction.redirect_url,
    });
  } catch (error) {
    console.error("ZAKAT FITRAH DONATION ERROR:", error);

    // Tandai transaksi gagal jika Midtrans gagal
    if (donationId !== null) {
      try {
        await prisma.donation.updateMany({
          where: {
            id: donationId,
            paymentStatus: "PENDING",
          },
          data: { paymentStatus: "FAILED" },
        });
      } catch (cleanupError) {
        console.error("FITRAH DONATION CLEANUP ERROR:", cleanupError);
      }
    }

    return NextResponse.json(
      {
        success: false,
        message: "Gagal membuat transaksi Zakat Fitrah.",
      },
      { status: 500 }
    );
  }
}