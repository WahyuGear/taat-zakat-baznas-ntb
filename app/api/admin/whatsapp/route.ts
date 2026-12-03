
import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";
import { verifyToken } from "@/lib/auth/jwt";

export async function POST(req: NextRequest) {
  try {
    // Autentikasi pengguna
    const cookieStore = await cookies();
    const token = cookieStore.get("token")?.value;

    if (!token) {
      return NextResponse.json(
        { success: false, message: "Belum login." },
        { status: 401 }
      );
    }

    const currentUser = await verifyToken(token);

    if (!currentUser) {
      return NextResponse.json(
        { success: false, message: "Sesi tidak valid." },
        { status: 401 }
      );
    }

    // Hanya SUPER_ADMIN yang boleh menguji WhatsApp
    if (currentUser.role !== "SUPER_ADMIN") {
      return NextResponse.json(
        { success: false, message: "Akses hanya untuk Super Admin." },
        { status: 403 }
      );
    }

    // Pastikan token Fonnte tersedia
    const fonnteToken = process.env.FONNTE_TOKEN;

    if (!fonnteToken) {
      return NextResponse.json(
        { success: false, message: "FONNTE_TOKEN belum diatur di server." },
        { status: 500 }
      );
    }

    const body = await req.json();

    const target = String(body.target ?? "").trim();
    const message = String(body.message ?? "").trim();

    if (!target || !message) {
      return NextResponse.json(
        {
          success: false,
          message: "Nomor tujuan dan pesan wajib diisi.",
        },
        { status: 400 }
      );
    }

    // Validasi sederhana nomor telepon internasional
    if (!/^\+?[1-9]\d{7,14}$/.test(target)) {
      return NextResponse.json(
        {
          success: false,
          message: "Format nomor tidak valid. Gunakan format internasional, misalnya 6281234567890.",
        },
        { status: 400 }
      );
    }

    // Kirim pesan melalui Fonnte
    const formData = new FormData();
    formData.append("target", target.replace(/^\+/, ""));
    formData.append("message", message);

    const response = await fetch("https://api.fonnte.com/send", {
      method: "POST",
      headers: {
        Authorization: fonnteToken,
      },
      body: formData,
      cache: "no-store",
    });

    const result = await response.json();

    if (!response.ok || result.status === false) {
      console.error("FONNTE SEND ERROR:", result);

      return NextResponse.json(
        {
          success: false,
          message: "Fonnte gagal mengirim pesan.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Permintaan pengiriman WhatsApp berhasil diproses.",
      result,
    });
  } catch (error) {
    console.error("WHATSAPP TEST ERROR:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Terjadi kesalahan saat mengirim WhatsApp.",
      },
      { status: 500 }
    );
  }
}