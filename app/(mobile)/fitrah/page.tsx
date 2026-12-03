
import FitrahPaymentForm from "@/components/fitrah/fitrah-payment-form";

export default function FitrahPage() {
  return (
    <main className="mx-auto w-full max-w-5xl space-y-8 px-4 py-8">
      <section className="space-y-3 text-center">
        <div className="text-5xl">🌙</div>

        <h1 className="text-3xl font-bold text-slate-900">
          Tunaikan Zakat Fitrah
        </h1>

        <p className="mx-auto max-w-2xl text-slate-600">
          Tunaikan kewajiban zakat fitrah Anda dan keluarga melalui
          BAZNAS NTB. Pilih jumlah jiwa, lengkapi data muzaki,
          dan lakukan pembayaran dengan mudah.
        </p>
      </section>

      <FitrahPaymentForm />
    </main>
  );
}