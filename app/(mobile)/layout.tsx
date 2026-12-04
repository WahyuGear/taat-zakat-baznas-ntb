
import Image from "next/image";
import TopBar from "@/components/app/top-bar";
import BottomNav from "@/components/app/bottom-nav";
import ZaviraChat from "@/components/zavira/zavira-chat";

export default function MobileLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <main className="relative flex min-h-screen justify-center bg-[#eef2f7]">

      {/* Gambar kiri */}
      <div className="pointer-events-none fixed left-[calc(43%-680px)] top-40 z-0 hidden w-[420px] aspect-[700/1100] rounded-3xl overflow-hidden shadow-lg shadow-black/10 xl:block">
        <Image
          src="/images/desktop-left-v2.webp"
          alt="Dekorasi BAZNAS NTB"
          fill
          sizes="460px"
          className="object-contain opacity-35"
          priority
        />
      </div>

      {/* Gambar kanan */}
      <div className="pointer-events-none fixed right-[calc(43%-680px)] top-40 z-0 hidden w-[420px] aspect-[700/1100] rounded-3xl overflow-hidden shadow-lg shadow-black/10 xl:block">
        <Image
          src="/images/desktop-right-v2.webp"
          alt="Dekorasi BAZNAS NTB"
          fill
          sizes="460px"
          className="object-contain opacity-35"
          priority
        />
      </div>

      {/* Aplikasi utama */}
      <div className="relative z-10 min-h-screen w-full max-w-[430px] overflow-hidden bg-white shadow-xl">

        <TopBar />

        <div className="pb-24">
          {children}
        </div>

        <ZaviraChat />

        <BottomNav />

      </div>
    </main>
  );
}