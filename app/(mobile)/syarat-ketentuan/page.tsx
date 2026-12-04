
export default function SyaratKetentuanPage() {
  return (
    <main className="min-h-screen bg-[#F5F7FB] px-4 pb-28 pt-6">
      <article className="mx-auto max-w-3xl rounded-2xl border border-slate-100 bg-white p-5 shadow-sm sm:p-8">
        <p className="mb-2 text-sm font-semibold text-green-700">
          BAZNAS Provinsi Nusa Tenggara Barat
        </p>

        <h1 className="text-2xl font-bold text-slate-900">
          Syarat & Ketentuan
        </h1>

        <p className="mt-2 text-sm text-slate-500">
          Terakhir diperbarui: 4 Desember 2026
        </p>

        <div className="mt-6 space-y-6 text-sm leading-7 text-slate-700">
          <section>
            <h2 className="mb-2 text-lg font-semibold text-slate-900">
              1. Ketentuan Umum
            </h2>
            <p>
              Selamat datang di platform layanan digital BAZNAS
              Provinsi Nusa Tenggara Barat. Dengan mengakses atau
              menggunakan website ini, pengguna dianggap telah
              membaca dan memahami ketentuan penggunaan layanan
              yang tercantum pada halaman ini.
            </p>
          </section>

          <section>
            <h2 className="mb-2 text-lg font-semibold text-slate-900">
              2. Penggunaan Layanan
            </h2>
            <p>
              Pengguna wajib menggunakan platform secara wajar,
              bertanggung jawab, dan sesuai dengan peraturan
              perundang-undangan yang berlaku.
            </p>
            <ul className="mt-2 list-disc space-y-1 pl-5">
              <li>Memberikan informasi yang benar dan dapat dipertanggungjawabkan.</li>
              <li>Tidak menggunakan layanan untuk tindakan penipuan atau melanggar hukum.</li>
              <li>Tidak mengganggu keamanan dan operasional website.</li>
              <li>Menjaga kerahasiaan informasi akun dan akses pribadi.</li>
            </ul>
          </section>

          <section>
            <h2 className="mb-2 text-lg font-semibold text-slate-900">
              3. Layanan Zakat, Infak, dan Sedekah
            </h2>
            <p>
              Platform menyediakan informasi dan fasilitas layanan
              yang berkaitan dengan zakat, infak, dan sedekah.
              Pengguna diharapkan memastikan kebenaran data dan
              nominal sebelum menyelesaikan proses transaksi.
            </p>
            <p className="mt-2">
              Ketentuan mengenai perhitungan, pembayaran, dan
              penyaluran dana mengikuti ketentuan serta prosedur
              resmi BAZNAS yang berlaku.
            </p>
          </section>

          <section>
            <h2 className="mb-2 text-lg font-semibold text-slate-900">
              4. Informasi dan Konten
            </h2>
            <p>
              Informasi yang tersedia pada website ditujukan untuk
              membantu pengguna memahami layanan BAZNAS NTB.
              Pengguna dapat menghubungi BAZNAS NTB melalui kanal
              resmi apabila membutuhkan konfirmasi atau penjelasan
              lebih lanjut.
            </p>
          </section>

          <section>
            <h2 className="mb-2 text-lg font-semibold text-slate-900">
              5. Layanan ZAVIRA AI
            </h2>
            <p>
              ZAVIRA AI merupakan asisten virtual yang membantu
              memberikan informasi awal seputar zakat, infak, dan
              sedekah. Jawaban yang dihasilkan oleh AI dapat
              mengandung kekeliruan dan tidak menggantikan
              konfirmasi atau keputusan resmi BAZNAS.
            </p>
            <p className="mt-2">
              Untuk persoalan yang memerlukan kepastian hukum,
              perhitungan khusus, atau keputusan resmi, pengguna
              disarankan menghubungi petugas BAZNAS NTB.
            </p>
          </section>

          <section>
            <h2 className="mb-2 text-lg font-semibold text-slate-900">
              6. Keamanan dan Gangguan Layanan
            </h2>
            <p>
              BAZNAS NTB berupaya menjaga ketersediaan dan keamanan
              platform. Namun, pemeliharaan, pembaruan sistem,
              gangguan jaringan, atau keadaan di luar kendali
              pengelola dapat memengaruhi akses layanan.
            </p>
          </section>

          <section>
            <h2 className="mb-2 text-lg font-semibold text-slate-900">
              7. Hak Kekayaan Intelektual
            </h2>
            <p>
              Nama, logo, materi, dan konten milik BAZNAS yang
              ditampilkan pada platform dilindungi oleh ketentuan
              yang berlaku. Penggunaan atau penggandaan materi
              harus memperhatikan hak dan izin dari pemiliknya.
            </p>
          </section>

          <section>
            <h2 className="mb-2 text-lg font-semibold text-slate-900">
              8. Perubahan Ketentuan
            </h2>
            <p>
              Syarat dan Ketentuan ini dapat diperbarui sewaktu-waktu
              untuk menyesuaikan perkembangan layanan dan peraturan
              yang berlaku. Versi terbaru akan ditampilkan pada
              halaman ini.
            </p>
          </section>

          <section>
            <h2 className="mb-2 text-lg font-semibold text-slate-900">
              9. Kontak Resmi
            </h2>
            <p>
              Jika memiliki pertanyaan mengenai penggunaan
              platform, silakan kunjungi website resmi BAZNAS NTB.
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