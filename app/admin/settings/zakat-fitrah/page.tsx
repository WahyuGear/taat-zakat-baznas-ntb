
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Save, Users, Wallet } from "lucide-react";

export default function ZakatFitrahSettingsPage() {
  const [rate, setRate] = useState("50000");
  const [people, setPeople] = useState("4");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadSetting() {
      try {
        const response = await fetch("/api/admin/zakat-fitrah");
        const data = await response.json();

        if (!response.ok || !data.success) {
          throw new Error(data.message || "Gagal mengambil tarif.");
        }

        setRate(String(data.setting.ratePerPerson));
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Terjadi kesalahan."
        );
      } finally {
        setLoading(false);
      }
    }

    loadSetting();
  }, []);

  async function handleSave() {
    setSaving(true);
    setMessage("");
    setError("");

    try {
      const response = await fetch("/api/admin/zakat-fitrah", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ratePerPerson: Number(rate),
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Gagal menyimpan tarif.");
      }

      setRate(String(data.setting.ratePerPerson));
      setMessage("Tarif Zakat Fitrah berhasil diperbarui.");
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Terjadi kesalahan."
      );
    } finally {
      setSaving(false);
    }
  }

  const formatRupiah = (value: number) =>
    new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0,
    }).format(value);

  const numericRate = Number(rate);
  const numericPeople = Number(people);
  const total =
    Number.isSafeInteger(numericRate) &&
    Number.isSafeInteger(numericPeople) &&
    numericRate > 0 &&
    numericPeople > 0
      ? numericRate * numericPeople
      : 0;

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div>
        <Link
          href="/admin/settings"
          className="inline-flex items-center gap-2 text-sm text-slate-500 hover:text-green-700"
        >
          <ArrowLeft size={16} />
          Kembali ke Pengaturan
        </Link>

        <h1 className="mt-4 text-3xl font-bold text-slate-900">
          Pengaturan Zakat Fitrah
        </h1>

        <p className="mt-1 text-slate-500">
          Atur tarif zakat fitrah per jiwa untuk transaksi pembayaran.
        </p>
      </div>

      <div className="rounded-3xl border bg-white p-6 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="rounded-2xl bg-green-100 p-3 text-green-700">
            <Wallet size={24} />
          </div>
          <div>
            <h2 className="font-bold text-slate-900">
              Tarif per Jiwa
            </h2>
            <p className="text-sm text-slate-500">
              Tarif yang digunakan untuk menghitung pembayaran.
            </p>
          </div>
        </div>

        {loading ? (
          <p className="mt-6 text-sm text-slate-500">
            Memuat pengaturan...
          </p>
        ) : (
          <>
            <label className="mt-6 block text-sm font-semibold text-slate-700">
              Tarif Zakat Fitrah (Rp)
            </label>

            <input
              type="number"
              min="1"
              max="100000000"
              step="1"
              value={rate}
              onChange={(e) => setRate(e.target.value)}
              className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 text-lg font-semibold outline-none focus:border-green-600 focus:ring-2 focus:ring-green-100"
            />

            <p className="mt-2 text-sm text-slate-500">
              Tarif saat ini: {formatRupiah(Number(rate) || 0)} per jiwa.
            </p>

            <button
              type="button"
              onClick={handleSave}
              disabled={saving}
              className="mt-5 inline-flex items-center gap-2 rounded-xl bg-green-700 px-5 py-3 font-semibold text-white hover:bg-green-800 disabled:opacity-50"
            >
              <Save size={18} />
              {saving ? "Menyimpan..." : "Simpan Tarif"}
            </button>
          </>
        )}

        {message && (
          <p className="mt-4 rounded-xl bg-green-50 p-3 text-sm text-green-700">
            {message}
          </p>
        )}

        {error && (
          <p className="mt-4 rounded-xl bg-red-50 p-3 text-sm text-red-700">
            {error}
          </p>
        )}
      </div>

      <div className="rounded-3xl border bg-white p-6 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="rounded-2xl bg-blue-100 p-3 text-blue-700">
            <Users size={24} />
          </div>
          <div>
            <h2 className="font-bold text-slate-900">
              Simulasi Pembayaran
            </h2>
            <p className="text-sm text-slate-500">
              Contoh perhitungan berdasarkan jumlah jiwa.
            </p>
          </div>
        </div>

        <label className="mt-6 block text-sm font-semibold text-slate-700">
          Jumlah Jiwa
        </label>

        <input
          type="number"
          min="1"
          max="1000"
          step="1"
          value={people}
          onChange={(e) => setPeople(e.target.value)}
          className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-green-600"
        />

        <div className="mt-5 rounded-2xl bg-slate-50 p-5">
          <div className="flex justify-between text-sm text-slate-500">
            <span>Tarif per jiwa</span>
            <span>{formatRupiah(numericRate || 0)}</span>
          </div>

          <div className="mt-3 flex justify-between text-sm text-slate-500">
            <span>Jumlah jiwa</span>
            <span>{numericPeople || 0} orang</span>
          </div>

          <div className="mt-4 border-t pt-4">
            <p className="text-sm text-slate-500">Total pembayaran</p>
            <p className="mt-1 text-2xl font-bold text-green-700">
              {formatRupiah(total)}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}