
import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { prisma } from "@/lib/prisma";
import { generateBSZ } from "@/lib/bsz/generate-bsz";
import { verifyToken } from "@/lib/auth/jwt";
import { hashDonationAccessToken } from "@/lib/donation/access-token";
import jwt from "jsonwebtoken";
import { verifyDonationShortLink } from "@/lib/donation/verify-short-link";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const donationId = Number(id);

    if (!Number.isSafeInteger(donationId) || donationId <= 0) {
      return NextResponse.json(
        { success: false, message: "ID donasi tidak valid." },
        { status: 400 }
      );
    }

    const donation = await prisma.donation.findUnique({
      where: { id: donationId },
      include: {
        user: true,
        campaign: true,
      },
    });

    if (!donation) {
      return NextResponse.json(
        { success: false, message: "Data donasi tidak ditemukan." },
        { status: 404 }
      );
    }

    // Verifikasi akses transaksi
const cookieStore = await cookies();
const jwtToken = cookieStore.get("token")?.value;
const jwtUser = jwtToken ? verifyToken(jwtToken) : null;

let authorized = false;

// Akses melalui link pendek universal
const shortCode = new URL(request.url).searchParams.get("short");

if (shortCode) {
  const shortDonationId = await verifyDonationShortLink(shortCode);
  authorized = shortDonationId === donation.id;
}

// Akses khusus dari link WhatsApp
const downloadToken = new URL(request.url).searchParams.get("download");

if (downloadToken) {
  try {
    const decoded = jwt.verify(
      downloadToken,
      process.env.JWT_SECRET || "BAZNAS_NTB_SECRET"
    );

    if (
      typeof decoded === "object" &&
      decoded !== null &&
      "donationId" in decoded &&
      "purpose" in decoded &&
      Number(decoded.donationId) === donation.id &&
      decoded.purpose === "bsz-download"
    ) {
      authorized = true;
    }
  } catch {
    authorized = false;
  }
}

// Akses donatur yang login
if (!authorized && donation.userId !== null && jwtUser) {
  const user = await prisma.user.findUnique({
    where: { id: jwtUser.id },
    select: { id: true },
  });

  authorized = user?.id === donation.userId;
}

// Akses donatur tamu
if (!authorized && donation.userId === null) {
  const accessToken = new URL(request.url).searchParams.get("access");

  if (
    accessToken &&
    /^[a-f0-9]{64}$/i.test(accessToken) &&
    donation.accessTokenHash
  ) {
    authorized =
      hashDonationAccessToken(accessToken) === donation.accessTokenHash;
  }
}

    if (!authorized) {
      return NextResponse.json(
        { success: false, message: "Anda tidak memiliki akses ke dokumen ini." },
        {
          status: 403,
          headers: { "Cache-Control": "no-store" },
        }
      );
    }

    if (donation.paymentStatus !== "SUCCESS") {
      return NextResponse.json(
        {
          success: false,
          message: "BSZ hanya dapat diterbitkan untuk transaksi yang berhasil.",
        },
        { status: 400 }
      );
    }

    const zakatTypes = [
      "ZAKAT_PENGHASILAN",
      "ZAKAT_MAL",
      "ZAKAT_PERTANIAN",
      "ZAKAT_PETERNAKAN",
      "ZAKAT_PERDAGANGAN",
      "ZAKAT_FITRAH",
    ];

    if (!zakatTypes.includes(donation.campaign.type)) {
      return NextResponse.json(
        {
          success: false,
          message: "BSZ hanya dapat diterbitkan untuk transaksi zakat.",
        },
        { status: 400 }
      );
    }

    const bszNumber = `BSZ-${new Date(
      donation.createdAt
    ).getFullYear()}-${String(donation.id).padStart(6, "0")}`;

    const objectType =
      donation.campaign.type !== "GENERAL"
        ? donation.campaign.type.replaceAll("_", " ")
        : donation.campaign.category;

    const pdf = await generateBSZ({
      bszNumber,

      period: new Intl.DateTimeFormat("id-ID", {
        month: "long",
        year: "numeric",
      }).format(donation.createdAt),

      donorName: donation.user?.name || donation.donorName,
      npwz: donation.user?.npwz || null,

      npwp: null,
      address: null,

      phone: donation.phone || donation.user?.phone || null,
      email: donation.email,

      objectType,
      description: donation.campaign.title,
      paymentMethod: donation.paymentMethod || null,

      amount: donation.amount,
      total: donation.amount,

      fitrahPeople: donation.fitrahPeople,
      fitrahRate: donation.fitrahRate,

      transactionDate: donation.settlementTime || donation.createdAt,

      officerName: null,

      verificationUrl: `${
        process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"
      }/verifikasi/bsz/${bszNumber}`,
    });

    return new NextResponse(Buffer.from(pdf), {
      status: 200,
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `inline; filename="${bszNumber}.pdf"`,
        "Cache-Control": "no-store",
        "Referrer-Policy": "no-referrer",
      },
    });
  } catch (error) {
    console.error("BSZ GENERATION ERROR:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Gagal membuat Bukti Setor Zakat.",
      },
      { status: 500 }
    );
  }
}