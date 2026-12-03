
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { verifyDonationShortLink } from "@/lib/donation/verify-short-link";

const zakatTypes = [
  "ZAKAT_PENGHASILAN",
  "ZAKAT_MAL",
  "ZAKAT_PERTANIAN",
  "ZAKAT_PETERNAKAN",
  "ZAKAT_PERDAGANGAN",
  "ZAKAT_FITRAH",
];

export async function GET(
  request: Request,
  { params }: { params: Promise<{ code: string }> }
) {
  try {
    const { code } = await params;
    const donationId = await verifyDonationShortLink(code);

    if (!donationId) {
      return NextResponse.json(
        { success: false, message: "Link tidak valid atau kedaluwarsa." },
        { status: 404 }
      );
    }

    const donation = await prisma.donation.findUnique({
      where: { id: donationId },
      select: {
        id: true,
        paymentStatus: true,
        campaign: {
          select: { type: true },
        },
      },
    });

    if (!donation) {
      return NextResponse.json(
        { success: false, message: "Data donasi tidak ditemukan." },
        { status: 404 }
      );
    }

    if (donation.paymentStatus !== "SUCCESS") {
      return NextResponse.json(
        { success: false, message: "Pembayaran belum berhasil." },
        { status: 400 }
      );
    }

    const isZakat = zakatTypes.includes(donation.campaign.type);

    const targetUrl = new URL(
      isZakat
        ? `/api/bsz/${donation.id}`
        : `/api/receipt/${donation.id}`,
      request.url
    );

    targetUrl.searchParams.set("short", code);

    return NextResponse.redirect(targetUrl);
  } catch (error) {
    console.error("DONATION SHORT LINK ERROR:", error);

    return NextResponse.json(
      { success: false, message: "Gagal membuka dokumen donasi." },
      { status: 500 }
    );
  }
}