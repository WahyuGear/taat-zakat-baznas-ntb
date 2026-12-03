import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import ExcelJS from "exceljs";

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);

    const from = searchParams.get("from") ?? "";
    const to = searchParams.get("to") ?? "";
    const status = searchParams.get("status") ?? "";
    const campaignId = searchParams.get("campaignId") ?? "";
    const search = searchParams.get("search")?.trim() ?? "";

    const where: any = {};

    if (status) {
      where.paymentStatus = status;
    }

    if (campaignId) {
      where.campaignId = Number(campaignId);
    }

    if (search) {
      where.OR = [
        {
          donorName: {
            contains: search,
            mode: "insensitive",
          },
        },
        {
          email: {
            contains: search,
            mode: "insensitive",
          },
        },
        {
          phone: {
            contains: search,
            mode: "insensitive",
          },
        },
        {
          orderId: {
            contains: search,
            mode: "insensitive",
          },
        },
        {
          transactionId: {
            contains: search,
            mode: "insensitive",
          },
        },
      ];
    }

    if (from || to) {
      where.createdAt = {};

      if (from) {
        where.createdAt.gte = new Date(
          `${from}T00:00:00`
        );
      }

      if (to) {
        where.createdAt.lte = new Date(
          `${to}T23:59:59.999`
        );
      }
    }

    const workbook = new ExcelJS.Workbook();

    const sheet = workbook.addWorksheet(
      "Laporan Donasi"
    );

    sheet.columns = [
      {
        header: "No",
        key: "no",
        width: 8,
      },
      {
        header: "Donatur",
        key: "donor",
        width: 30,
      },
      {
        header: "Email",
        key: "email",
        width: 35,
      },
      {
        header: "WhatsApp",
        key: "phone",
        width: 20,
      },
      {
        header: "Campaign",
        key: "campaign",
        width: 35,
      },
      {
        header: "Nominal",
        key: "amount",
        width: 20,
      },
      {
        header: "Metode",
        key: "method",
        width: 20,
      },
      {
        header: "Status",
        key: "status",
        width: 18,
      },
      {
        header: "Order ID",
        key: "orderId",
        width: 30,
      },
      {
        header: "Tanggal",
        key: "date",
        width: 20,
      },
    ];

    const donations =
      await prisma.donation.findMany({
        where,
        include: {
          campaign: true,
        },
        orderBy: {
          createdAt: "desc",
        },
      });

    donations.forEach((item, index) => {
      sheet.addRow({
        no: index + 1,
        donor: item.donorName,
        email: item.email,
        phone: item.phone,
        campaign: item.campaign.title,
        amount: item.amount,
        method: item.paymentMethod || "-",
        status: item.paymentStatus,
        orderId: item.orderId || "-",
        date: item.createdAt.toLocaleDateString(
          "id-ID"
        ),
      });
    });

    sheet.getRow(1).font = {
      bold: true,
    };

    const buffer =
      await workbook.xlsx.writeBuffer();

    return new NextResponse(buffer, {
      headers: {
        "Content-Type":
          "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
        "Content-Disposition":
          'attachment; filename="laporan-donasi.xlsx"',
      },
    });
  } catch (error) {
    console.error(
      "EXCEL EXPORT ERROR:",
      error
    );

    return NextResponse.json(
      {
        success: false,
        message: "Gagal membuat laporan Excel",
      },
      {
        status: 500,
      }
    );
  }
}