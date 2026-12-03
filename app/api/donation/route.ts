
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { cookies } from "next/headers";
import { verifyToken } from "@/lib/auth/jwt";
import { generateDonationAccessToken } from "@/lib/donation/access-token";
import midtransClient from "midtrans-client";

export async function POST(req: Request) {
  let donationId: number | null = null;

  try {
    const body = await req.json();

    const {
      donorName,
      email,
      phone,
      message,
      amount,
      campaignSlug,
    } = body;

    // Validasi campaign
    const campaign = await prisma.campaign.findUnique({
      where: { slug: campaignSlug },
    });

    if (!campaign) {
      return NextResponse.json(
        { success: false, message: "Campaign tidak ditemukan" },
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

    // Validasi nominal
    const donationAmount = Number(amount);

    if (
      !Number.isSafeInteger(donationAmount) ||
      donationAmount <= 0
    ) {
      return NextResponse.json(
        { success: false, message: "Nominal donasi tidak valid" },
        { status: 400 }
      );
    }

    // Normalisasi data
    const cleanDonorName =
      typeof donorName === "string" ? donorName.trim() : "";

    const cleanEmail =
      typeof email === "string" ? email.trim().toLowerCase() : "";

    const cleanPhone =
      typeof phone === "string" ? phone.trim() : "";

    const cleanMessage =
      typeof message === "string" ? message.trim() : "";

    if (!cleanDonorName) {
      return NextResponse.json(
        { success: false, message: "Nama lengkap wajib diisi" },
        { status: 400 }
      );
    }

    if (!cleanEmail) {
      return NextResponse.json(
        { success: false, message: "Email wajib diisi" },
        { status: 400 }
      );
    }

    // Validasi konfigurasi Midtrans sebelum membuat transaksi
    const serverKey = process.env.MIDTRANS_SERVER_KEY;
    const clientKey = process.env.MIDTRANS_CLIENT_KEY;

    if (!serverKey || !clientKey) {
      return NextResponse.json(
        {
          success: false,
          message: "Konfigurasi Midtrans belum lengkap",
        },
        { status: 500 }
      );
    }

    // Buat token khusus transaksi tamu
    const guestAccess =
      userId === null ? generateDonationAccessToken() : null;

    // Buat order ID
    const orderId = `BAZNAS-${Date.now()}-${Math.floor(
      Math.random() * 1000
    )}`;

    // Simpan transaksi
    const donation = await prisma.donation.create({
      data: {
        donorName: cleanDonorName,
        email: cleanEmail,
        phone: cleanPhone,
        message: cleanMessage || null,
        amount: donationAmount,
        campaignId: campaign.id,
        userId,
        orderId,
        paymentStatus: "PENDING",
        ...(guestAccess
          ? { accessTokenHash: guestAccess.accessTokenHash }
          : {}),
      },
    });

    donationId = donation.id;

    // Buat transaksi Midtrans
    const snap = new midtransClient.Snap({
      isProduction:
        process.env.MIDTRANS_IS_PRODUCTION === "true",
      serverKey,
      clientKey,
    });

    const parameter = {
      transaction_details: {
        order_id: orderId,
        gross_amount: donationAmount,
      },
      customer_details: {
        first_name: cleanDonorName,
        email: cleanEmail,
        phone: cleanPhone || undefined,
      },
      credit_card: {
        secure: true,
      },
    };

    const transaction =
      await snap.createTransaction(parameter);

    // Simpan Snap Token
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
      },
    });

    return NextResponse.json({
      success: true,
      message: "Transaksi berhasil dibuat",
      donation: updatedDonation,
      accessToken: guestAccess?.accessToken ?? null,
      token: transaction.token,
      redirect_url: transaction.redirect_url,
    });
  } catch (error) {
    console.error("DONATION MIDTRANS ERROR:", error);

    // Tandai transaksi gagal jika Midtrans gagal dibuat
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
        console.error("DONATION CLEANUP ERROR:", cleanupError);
      }
    }

    return NextResponse.json(
      {
        success: false,
        message: "Gagal membuat transaksi pembayaran",
      },
      { status: 500 }
    );
  }
}