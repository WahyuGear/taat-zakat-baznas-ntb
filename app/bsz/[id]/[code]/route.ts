import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string; code: string }> }
) {
  try {
    const { id, code } = await params;

    const donationId = Number(id);

    if (!Number.isSafeInteger(donationId) || donationId <= 0) {
      return NextResponse.json(
        { success: false, message: "ID donasi tidak valid." },
        { status: 400 }
      );
    }

    const secret = process.env.JWT_SECRET;

    if (!secret) {
      console.error("JWT_SECRET belum dikonfigurasi.");

      return NextResponse.json(
        { success: false, message: "Konfigurasi keamanan bermasalah." },
        { status: 500 }
      );
    }

    const decoded = jwt.verify(code, secret);

    if (
      typeof decoded !== "object" ||
      decoded === null ||
      Number(decoded.donationId) !== donationId ||
      decoded.purpose !== "bsz-download"
    ) {
      return NextResponse.json(
        { success: false, message: "Link download tidak valid." },
        { status: 403 }
      );
    }

    const targetUrl = new URL(
      `/api/bsz/${donationId}`,
      request.url
    );

    targetUrl.searchParams.set("download", code);

    return NextResponse.redirect(targetUrl);
  } catch (error) {
    console.error("BSZ SHORT LINK ERROR:", error);

    return NextResponse.json(
      { success: false, message: "Link download tidak valid atau kedaluwarsa." },
      { status: 403 }
    );
  }
}