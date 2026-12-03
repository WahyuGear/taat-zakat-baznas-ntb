import { prisma } from "@/lib/prisma";
import DateFilterInput from "@/components/admin/date-filter-input";
import {
  FolderKanban,
  HeartHandshake,
  Users,
  Wallet,
} from "lucide-react";
import StatsCard from "@/components/admin/stats-card";
import Link from "next/link";

type SearchParams = {
  from?: string;
  to?: string;
  status?: string;
  campaignId?: string;
  search?: string;
};

export default async function LaporanPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const params = await searchParams;

  const from = params.from ?? "";
  const to = params.to ?? "";
  const status = params.status ?? "";
  const campaignId = params.campaignId ?? "";
  const search = params.search?.trim() ?? "";

  const campaigns = await prisma.campaign.findMany({
    orderBy: {
      title: "asc",
    },
    select: {
      id: true,
      title: true,
    },
  });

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
      where.createdAt.gte = new Date(`${from}T00:00:00`);
    }

    if (to) {
      where.createdAt.lte = new Date(`${to}T23:59:59.999`);
    }
  }

  const donations = await prisma.donation.findMany({
    where,
    orderBy: {
      createdAt: "desc",
    },
    include: {
      campaign: {
        select: {
          id: true,
          title: true,
        },
      },
    },
  });

  const totalDonation = donations.length;

  const uniqueDonors = new Set(
    donations.map((item) => item.email.toLowerCase())
  ).size;

  const totalAmount = donations.reduce(
    (sum, item) => sum + item.amount,
    0
  );

  const successAmount = donations
    .filter((item) => item.paymentStatus === "SUCCESS")
    .reduce((sum, item) => sum + item.amount, 0);

  const campaignCount = new Set(
    donations.map((item) => item.campaignId)
  ).size;

  const query = new URLSearchParams();

  if (from) query.set("from", from);
  if (to) query.set("to", to);
  if (status) query.set("status", status);
  if (campaignId) query.set("campaignId", campaignId);
  if (search) query.set("search", search);

  const resetUrl = "/admin/laporan";

  return (
    <div className="space-y-8">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
        <div>
          <h1 className="text-4xl font-bold">
            Laporan Keseluruhan
          </h1>

          <p className="text-gray-500">
            Rekap transaksi donasi berdasarkan periode dan filter.
          </p>
        </div>

        <div className="flex gap-3">
          <Link
            href="/api/export/excel"
            className="rounded-xl bg-green-600 px-5 py-3 text-white"
          >
            Export Excel
          </Link>

          <Link
  href={`/api/export/excel?${query.toString()}`}
  className="rounded-xl bg-green-600 px-5 py-3 text-white"
>
  Export Excel
</Link>
        </div>
      </div>

<form
  method="GET"
  className="rounded-3xl border bg-white p-5 shadow-sm"
>
  <div className="grid gap-4 lg:grid-cols-3">
    <DateFilterInput
      name="from"
      label="Dari tanggal"
      defaultValue={from}
    />

    <DateFilterInput
      name="to"
      label="Sampai tanggal"
      defaultValue={to}
    />

    <div>
      <label className="mb-2 block text-sm font-semibold">
        Status
      </label>

      <select
        name="status"
        defaultValue={status}
        className="h-11 w-full rounded-xl border border-gray-200 bg-white px-4 text-sm outline-none transition focus:border-green-500 focus:ring-2 focus:ring-green-100"
      >
        <option value="">Semua Status</option>
        <option value="SUCCESS">SUCCESS</option>
        <option value="PENDING">PENDING</option>
        <option value="FAILED">FAILED</option>
        <option value="EXPIRED">EXPIRED</option>
      </select>
    </div>
  </div>

  <div className="mt-4 grid gap-4 lg:grid-cols-[1.5fr_1fr_auto]">
    <div>
      <label className="mb-2 block text-sm font-semibold">
        Cari transaksi
      </label>

      <input
        type="text"
        name="search"
        defaultValue={search}
        placeholder="Nama, email, WhatsApp, Order ID..."
        className="h-11 w-full rounded-xl border border-gray-200 px-4 text-sm outline-none transition focus:border-green-500 focus:ring-2 focus:ring-green-100"
      />
    </div>

    <div>
      <label className="mb-2 block text-sm font-semibold">
        Campaign
      </label>

      <select
        name="campaignId"
        defaultValue={campaignId}
        className="h-11 w-full rounded-xl border border-gray-200 bg-white px-4 text-sm outline-none transition focus:border-green-500 focus:ring-2 focus:ring-green-100"
      >
        <option value="">Semua Campaign</option>

        {campaigns.map((campaign) => (
          <option
            key={campaign.id}
            value={campaign.id}
          >
            {campaign.title}
          </option>
        ))}
      </select>
    </div>

    <div className="flex items-end gap-2">
      <button
        type="submit"
        className="h-11 rounded-xl bg-green-600 px-5 text-sm font-semibold text-white transition hover:bg-green-700"
      >
        Terapkan
      </button>

      <Link
        href={resetUrl}
        className="flex h-11 items-center rounded-xl border border-gray-200 px-5 text-sm font-semibold transition hover:bg-gray-50"
      >
        Reset
      </Link>
    </div>
  </div>
</form>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        <StatsCard
          title="Transaksi"
          value={totalDonation}
          icon={<HeartHandshake />}
        />

        <StatsCard
          title="Donatur"
          value={uniqueDonors}
          icon={<Users />}
        />

        <StatsCard
          title="Dana"
          value={`Rp ${totalAmount.toLocaleString("id-ID")}`}
          icon={<Wallet />}
        />

        <StatsCard
          title="Dana SUCCESS"
          value={`Rp ${successAmount.toLocaleString("id-ID")}`}
          icon={<FolderKanban />}
        />
      </div>

      <div className="rounded-3xl border bg-white p-6 shadow">
        <div className="mb-4">
          <h2 className="text-xl font-bold">
            Hasil Laporan
          </h2>

          <p className="text-sm text-gray-500">
            {from || to
              ? `Periode ${from || "..."} sampai ${to || "..."}`
              : "Semua periode"}
            {" • "}
            {campaignCount} campaign
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[1000px]">
            <thead className="bg-gray-100">
              <tr>
                <th className="p-4 text-left">Tanggal</th>
                <th className="p-4 text-left">Donatur</th>
                <th className="p-4 text-left">Campaign</th>
                <th className="p-4 text-right">Nominal</th>
                <th className="p-4 text-left">Metode</th>
                <th className="p-4 text-left">Status</th>
                <th className="p-4 text-left">Order ID</th>
              </tr>
            </thead>

            <tbody>
              {donations.map((item) => (
                <tr
                  key={item.id}
                  className="border-t"
                >
                  <td className="p-4">
                    {item.createdAt.toLocaleDateString(
                      "id-ID"
                    )}
                  </td>

                  <td className="p-4">
                    <div className="font-semibold">
                      {item.donorName}
                    </div>

                    <div className="text-xs text-gray-500">
                      {item.email}
                    </div>

                    <div className="text-xs text-gray-500">
                      {item.phone}
                    </div>
                  </td>

                  <td className="p-4">
                    {item.campaign.title}
                  </td>

                  <td className="p-4 text-right font-semibold">
                    Rp {item.amount.toLocaleString("id-ID")}
                  </td>

                  <td className="p-4">
                    {item.paymentMethod || "-"}
                  </td>

                  <td className="p-4">
                    <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-semibold">
                      {item.paymentStatus}
                    </span>
                  </td>

                  <td className="p-4 text-xs">
                    {item.orderId || "-"}
                  </td>
                </tr>
              ))}

              {donations.length === 0 && (
                <tr>
                  <td
                    colSpan={7}
                    className="p-10 text-center text-gray-500"
                  >
                    Tidak ada transaksi yang sesuai dengan filter.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}