
import Image from "next/image";
import Link from "next/link";

const socialLinks = [
  {
    name: "Facebook",
    href: "https://web.facebook.com/Humas.2020?locale=id_ID",
    icon: "facebook",
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/baznas_ntb/",
    icon: "instagram",
  },
  {
    name: "TikTok",
    href: "https://www.tiktok.com/@baznas_ntb?is_from_webapp=1&sender_device=pc",
    icon: "tiktok",
  },
  {
    name: "YouTube",
    href: "https://www.youtube.com/@baznasntbtv",
    icon: "youtube",
  },
];

function SocialIcon({ name }: { name: string }) {
  if (name === "facebook") {
    return (
      <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current">
        <path d="M13.5 21v-8h2.7l.4-3h-3.1V8.1c0-.9.3-1.5 1.6-1.5h1.6V3.9c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3V10H7.2v3h2.8v8h3.5Z" />
      </svg>
    );
  }

  if (name === "instagram") {
    return (
      <svg viewBox="0 0 24 24" className="h-5 w-5 fill-none stroke-current" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </svg>
    );
  }

  if (name === "tiktok") {
    return (
      <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current">
        <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.38v13.67a2.9 2.9 0 0 1-2.9 2.9 2.9 2.9 0 1 1 2.9-2.9c0-.18-.02-.36-.05-.53V11.7a6.3 6.3 0 0 0-2.85-.68 6.28 6.28 0 1 0 6.28 6.28V10.4a8.15 8.15 0 0 0 4.77 1.53V8.55a4.85 4.85 0 0 1-1-.1Z" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current">
      <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.2 3.6-6.2 3.6Z" />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="border-t border-green-100 bg-white px-5 py-10">
      <div className="mx-auto flex max-w-5xl flex-col items-center text-center">
        <a
          href="https://ntb.baznas.go.id"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Website resmi BAZNAS NTB"
          className="transition-opacity hover:opacity-80"
        >
          <Image
            src="/logo-baznas-ntb.png"
            alt="BAZNAS NTB"
            width={180}
            height={60}
            className="h-auto w-40 object-contain"
          />
        </a>

        <p className="mt-3 max-w-md text-sm leading-relaxed text-slate-500">
          Platform Donasi Resmi BAZNAS Provinsi Nusa Tenggara Barat.
        </p>

        {/* MEDIA SOSIAL */}
        <div className="mt-6 flex items-center justify-center gap-5">
          {socialLinks.map((social) => (
            <a
              key={social.name}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={social.name}
              title={social.name}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-green-100 text-green-800 transition-all hover:border-green-700 hover:bg-green-50 hover:text-green-700"
            >
              <SocialIcon name={social.icon} />
            </a>
          ))}
        </div>

        {/* LINK HALAMAN */}
        <nav
          aria-label="Informasi website"
          className="mt-7 flex flex-wrap items-center justify-center gap-x-5 gap-y-3 text-xs font-medium text-green-800"
        >
          <Link href="/kebijakan-privasi" className="hover:text-green-600">
            Kebijakan Privasi
          </Link>

          <Link href="/syarat-ketentuan" className="hover:text-green-600">
            Syarat &amp; Ketentuan
          </Link>

          <Link href="/faq" className="hover:text-green-600">
            FAQ
          </Link>
        </nav>

        {/* COPYRIGHT */}
        <div className="mt-7 border-t border-slate-100 pt-5 text-xs leading-relaxed text-slate-400">
          <p>© 2026 BAZNAS NTB. Seluruh Hak Dilindungi.</p>
        </div>

        {/* DEVELOPER */}
        <p className="mt-4 text-xs text-slate-500">
          Developed by{" "}
          <a
            href="https://professional-landing-page-ten.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-green-800 hover:text-green-600 hover:underline"
          >
            Hizbul Wahyudi
          </a>
        </p>
      </div>
    </footer>
  );
}