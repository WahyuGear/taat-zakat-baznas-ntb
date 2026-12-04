
export default function KebijakanPrivasiPage() {
  return (
    <main className="min-h-screen bg-[#F5F7FB] px-4 pb-28 pt-6">
      <article className="mx-auto max-w-3xl rounded-2xl border border-slate-100 bg-white p-5 shadow-sm sm:p-8">
        <p className="mb-2 text-sm font-semibold text-green-700">
          BAZNAS Provinsi Nusa Tenggara Barat
        </p>

        <h1 className="text-2xl font-bold text-slate-900">
          Kebijakan Privasi
        </h1>

        <p className="mt-2 text-sm text-slate-500">
          Terakhir diperbarui: 4 Desember 2026
        </p>

        <div className="mt-6 space-y-6 text-sm leading-7 text-slate-700">
          <section>
            <h2 className="mb-2 text-lg font-semibold text-slate-900">
              1. Pendahuluan
            </h2>
            <p>
              BAZNAS Provinsi Nusa Tenggara Barat menghargai privasi
              setiap pengunjung dan pengguna platform layanan digital
              ini. Kebijakan ini menjelaskan secara umum bagaimana
              informasi pengguna dapat diproses ketika menggunakan
              layanan website BAZNAS NTB.
            </p>
          </section>

          <section>
            <h2 className="mb-2 text-lg font-semibold text-slate-900">
              2. Informasi yang Dapat Dikumpulkan
            </h2>
            <p>
              Dalam penggunaan layanan, informasi yang dapat diminta
              atau diproses meliputi identitas dan informasi kontak,
              informasi pendaftaran, informasi transaksi pembayaran
              zakat atau donasi, serta informasi yang disampaikan
              pengguna melalui formulir dan layanan komunikasi.
            </p>
            <p className="mt-2">
              Jenis informasi yang diproses bergantung pada layanan
              yang digunakan dan data yang diberikan oleh pengguna.
            </p>
          </section>

          <section>
            <h2 className="mb-2 text-lg font-semibold text-slate-900">
              3. Penggunaan Informasi
            </h2>
            <p>Informasi dapat digunakan untuk mendukung kegiatan:</p>
            <ul className="mt-2 list-disc space-y-1 pl-5">
              <li>Pendaftaran dan pengelolaan data muzaki.</li>
              <li>Pelayanan pembayaran zakat, infak, dan sedekah.</li>
              <li>Administrasi dan pelaporan layanan.</li>
              <li>Komunikasi serta penyampaian informasi layanan.</li>
              <li>Peningkatan keamanan dan kualitas platform.</li>
            </ul>
          </section>

          <section>
            <h2 className="mb-2 text-lg font-semibold text-slate-900">
              4. Perlindungan Informasi
            </h2>
            <p>
              BAZNAS NTB berupaya menjaga informasi pengguna melalui
              langkah-langkah pengamanan yang sesuai. Akses terhadap
              informasi perlu dibatasi kepada pihak yang berwenang
              sesuai tugas dan kebutuhan pelayanan.
            </p>
          </section>

          <section>
            <h2 className="mb-2 text-lg font-semibold text-slate-900">
              5. Pembagian Informasi
            </h2>
            <p>
              Informasi pengguna tidak dimaksudkan untuk diperjualbelikan.
              Informasi dapat diproses atau disampaikan kepada pihak
              pendukung layanan apabila diperlukan untuk operasional,
              berdasarkan kewajiban hukum, atau dengan persetujuan
              pengguna sesuai ketentuan yang berlaku.
            </p>
          </section>

          <section>
            <h2 className="mb-2 text-lg font-semibold text-slate-900">
              6. Hak Pengguna
            </h2>
            <p>
              Pengguna dapat menghubungi BAZNAS NTB untuk meminta
              informasi mengenai data pribadinya, menyampaikan
              permintaan perbaikan data, atau mengajukan pertanyaan
              terkait pemrosesan informasi sesuai peraturan
              perlindungan data pribadi yang berlaku.
            </p>
          </section>

          <section>
            <h2 className="mb-2 text-lg font-semibold text-slate-900">
              7. Perubahan Kebijakan
            </h2>
            <p>
              Kebijakan Privasi ini dapat diperbarui sesuai kebutuhan
              layanan dan perubahan ketentuan yang berlaku. Perubahan
              akan ditampilkan melalui halaman ini.
            </p>
          </section>

          <section>
            <h2 className="mb-2 text-lg font-semibold text-slate-900">
              8. Kontak
            </h2>
            <p>
              Untuk pertanyaan atau permintaan terkait Kebijakan
              Privasi, silakan menghubungi BAZNAS Provinsi Nusa
              Tenggara Barat melalui kanal komunikasi resmi:
            </p>
            <a
              href="https://ntb.baznas.go.id"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-block font-semibold text-green-700 hover:underline"
            >
              Website Resmi BAZNAS NTB
            </a>
          </section>
        </div>

        <div className="mt-8 border-t border-slate-100 pt-5 text-center text-xs text-slate-400">
          © 2026 BAZNAS NTB. Seluruh Hak Dilindungi.
        </div>
      </article>
    </main>
  );
}