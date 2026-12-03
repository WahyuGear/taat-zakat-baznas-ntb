
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { verifyToken } from "@/lib/auth/jwt";
import { cookies } from "next/headers";

async function getAdmin() {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  if (!token) return null;

  const user = verifyToken(token);

  if (
    !user ||
    (user.role !== "ADMIN" && user.role !== "SUPER_ADMIN")
  ) {
    return null;
  }

  return user;
}

// GET: Mengambil tarif Zakat Fitrah
export async function GET() {
  try {
    const admin = await getAdmin();

    if (!admin) {
      return NextResponse.json(
        { success: false, message: "Akses ditolak." },
        { status: 401 }
      );
    }

    const setting = await prisma.zakatFitrahSetting.upsert({
      where: { id: 1 },
      update: {},
      create: {
        id: 1,
        ratePerPerson: 50000,
      },
    });

    return NextResponse.json({
      success: true,
      setting,
    });
  } catch (error) {
    console.error("GET ZAKAT FITRAH SETTING ERROR:", error);

    return NextResponse.json(
      { success: false, message: "Gagal mengambil pengaturan tarif." },
      { status: 500 }
    );
  }
}

// PUT: Mengubah tarif Zakat Fitrah
export async function PUT(req: Request) {
  try {
    const admin = await getAdmin();

    if (!admin) {
      return NextResponse.json(
        { success: false, message: "Akses ditolak." },
        { status: 401 }
      );
    }

    const body = await req.json();
    const ratePerPerson = Number(body.ratePerPerson);

    if (
      !Number.isSafeInteger(ratePerPerson) ||
      ratePerPerson < 1 ||
      ratePerPerson > 100000000
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Tarif harus berupa bilangan bulat positif yang valid.",
        },
        { status: 400 }
      );
    }

    const setting = await prisma.zakatFitrahSetting.upsert({
      where: { id: 1 },
      update: { ratePerPerson },
      create: { id: 1, ratePerPerson },
    });

    return NextResponse.json({
      success: true,
      message: "Tarif Zakat Fitrah berhasil diperbarui.",
      setting,
    });
  } catch (error) {
    console.error("UPDATE ZAKAT FITRAH SETTING ERROR:", error);

    return NextResponse.json(
      { success: false, message: "Gagal memperbarui tarif." },
      { status: 500 }
    );
  }
}