
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// GET: Tarif Zakat Fitrah untuk halaman publik
export async function GET() {
  try {
    const setting = await prisma.zakatFitrahSetting.upsert({
      where: { id: 1 },
      update: {},
      create: {
        id: 1,
        ratePerPerson: 50000,
      },
      select: {
        ratePerPerson: true,
      },
    });

    return NextResponse.json({
      success: true,
      ratePerPerson: setting.ratePerPerson,
    });
  } catch (error) {
    console.error("GET PUBLIC ZAKAT FITRAH SETTING ERROR:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Gagal mengambil tarif Zakat Fitrah.",
      },
      { status: 500 }
    );
  }
}