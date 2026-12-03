
"use client";

import { useEffect, useState } from "react";

declare global {
  interface Window {
    snap?: {
      pay: (
        token: string,
        options?: {
          onSuccess?: (result: unknown) => void;
          onPending?: (result: unknown) => void;
          onError?: (result: unknown) => void;
          onClose?: () => void;
        }
      ) => void;
    };
  }
}

export default function FitrahPaymentForm() {
  const [rate, setRate] = useState(50000);
  const [people, setPeople] = useState(1);

  const [donorName, setDonorName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");

  const [loadingRate, setLoadingRate] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const total = people * rate;

  const formatRupiah = (value: number) =>
    new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0,
    }).format(value);

  useEffect(() => {
    let active = true;

    async function loadRate() {
      try {
        const response = await fetch("/api/zakat-fitrah/setting");
        const data = await response.json();

        if (!response.ok || !data.success) {
          throw new Error("Gagal mengambil tarif Zakat Fitrah.");
        }

        if (active) {
          setRate(Number(data.ratePerPerson));
        }
      } catch (err) {
        if (active) {
          setError(
            err instanceof Error
              ? err.message
              : "Gagal mengambil tarif."
          );
        }
      } finally {
        if (active) setLoadingRate(false);
      }
    }

    loadRate();

    return () => {
      active = false;
    };
  }, []);

  async function handlePayment(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");

    if (!window.snap) {
      setError(
        "Midtrans belum siap. Silakan refresh halaman dan coba kembali."
      );
      return;
    }

    if (!Number.isInteger(people) || people < 1 || people > 1000) {
      setError("Jumlah jiwa harus antara 1 sampai 1000.");
      return;
    }

    setSubmitting(true);

    try {
      const response = await fetch("/api/zakat-fitrah/donation", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          fitrahPeople: people,
          donorName,
          email,
          phone,
          message,
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.success || !data.token) {
        throw new Error(
          data.message || "Gagal membuat transaksi pembayaran."
        );
      }

      const statusUrl = data.accessToken
  ? `/dashboard/pembayaran/${data.donation.id}?access=${encodeURIComponent(data.accessToken)}`
  : `/dashboard/pembayaran/${data.donation.id}`;

window.snap.pay(data.token, {
  onSuccess: () => {
    window.location.href = statusUrl;
  },
  onPending: () => {
    window.location.href = statusUrl;
  },
  onError: () => {
    alert("Pembayaran belum berhasil. Silakan coba kembali.");
    setSubmitting(false);
  },
  onClose: () => {
    setSubmitting(false);
  },
});

    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Terjadi kesalahan saat membuat pembayaran."
      );
      setSubmitting(false);
    }
  }

  return (
    <div className="mx-auto w-full max-w-2xl space-y-6">
      <div className="rounded-2xl bg-emerald-50 p-5">
        <p className="text-sm font-medium text-emerald-800">
          Tarif Zakat Fitrah per jiwa
        </p>

        <p className="mt-2 text-3xl font-bold text-emerald-900">
          {loadingRate ? "Memuat..." : formatRupiah(rate)}
        </p>

        <p className="mt-2 text-sm text-emerald-700">
          Tarif mengikuti pengaturan terbaru dari admin BAZNAS.
        </p>
      </div>

      <form onSubmit={handlePayment} className="space-y-5">
        <div>
          <label className="mb-2 block text-sm font-semibold text-slate-700">
            Jumlah jiwa yang dibayarkan
          </label>

          <div className="flex items-center gap-3">
            <button
              type="button"
              disabled={people <= 1 || submitting}
              onClick={() => setPeople((value) => Math.max(1, value - 1))}
              className="h-12 w-12 rounded-xl border border-slate-300 text-xl font-bold disabled:opacity-40"
            >
              −
            </button>

            <input
              type="number"
              min="1"
              max="1000"
              value={people}
              disabled={submitting}
              onChange={(e) => {
                const value = Number(e.target.value);
                setPeople(value);
              }}
              className="h-12 min-w-0 flex-1 rounded-xl border border-slate-300 text-center text-xl font-bold"
              required
            />

            <button
              type="button"
              disabled={people >= 1000 || submitting}
              onClick={() => setPeople((value) => Math.min(1000, value + 1))}
              className="h-12 w-12 rounded-xl border border-slate-300 text-xl font-bold disabled:opacity-40"
            >
              +
            </button>
          </div>
        </div>

        <div className="rounded-2xl border border-emerald-200 bg-white p-5">
          <p className="text-sm text-slate-600">
            Total Zakat Fitrah
          </p>

          <p className="mt-2 text-2xl font-bold text-emerald-700">
            {formatRupiah(total)}
          </p>

          <p className="mt-2 text-xs text-slate-500">
            {people} jiwa × {formatRupiah(rate)}
          </p>
        </div>

        <div className="space-y-4">
          <h2 className="text-lg font-bold text-slate-900">
            Data Muzaki
          </h2>

          <div>
            <label className="mb-1 block text-sm font-medium">
              Nama lengkap
            </label>
            <input
              type="text"
              value={donorName}
              onChange={(e) => setDonorName(e.target.value)}
              maxLength={150}
              required
              disabled={submitting}
              placeholder="Masukkan nama lengkap"
              className="w-full rounded-xl border border-slate-300 px-4 py-3"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium">
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              maxLength={254}
              required
              disabled={submitting}
              placeholder="nama@email.com"
              className="w-full rounded-xl border border-slate-300 px-4 py-3"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium">
              Nomor HP / WhatsApp
            </label>
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              maxLength={30}
              disabled={submitting}
              placeholder="08xxxxxxxxxx"
              className="w-full rounded-xl border border-slate-300 px-4 py-3"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium">
              Pesan atau doa (opsional)
            </label>
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              maxLength={1000}
              disabled={submitting}
              rows={3}
              placeholder="Tuliskan pesan atau doa..."
              className="w-full rounded-xl border border-slate-300 px-4 py-3"
            />
          </div>
        </div>

        {error && (
          <div className="rounded-xl bg-red-50 p-4 text-sm text-red-700">
            {error}
          </div>
        )}

        <button
          type="submit"
          disabled={loadingRate || submitting || rate < 1}
          className="w-full rounded-xl bg-emerald-700 px-5 py-4 font-bold text-white transition hover:bg-emerald-800 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {submitting
            ? "Memproses pembayaran..."
            : `Bayar Zakat Fitrah ${formatRupiah(total)}`}
        </button>

        <p className="text-center text-xs text-slate-500">
          Pembayaran diproses secara aman melalui Midtrans.
        </p>
      </form>
    </div>
  );
}