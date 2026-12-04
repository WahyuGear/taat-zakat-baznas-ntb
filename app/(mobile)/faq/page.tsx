
"use client";

import { FormEvent, useEffect, useRef, useState } from "react";

type Message = {
  role: "user" | "assistant";
  content: string;
};

const suggestions = [
  "Apa itu zakat?",
  "Bagaimana menghitung zakat penghasilan?",
  "Apa perbedaan zakat, infak, dan sedekah?",
  "Bagaimana cara membayar zakat?",
];

export default function FAQPage() {
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content:
        "Assalamu'alaikum! Saya ZAVIRA AI, asisten virtual BAZNAS NTB. Silakan tanyakan apa saja seputar zakat, infak, dan sedekah. Insyaallah saya bantu.",
    },
  ]);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages, loading]);

  async function sendMessage(e?: FormEvent, selectedMessage?: string) {
    e?.preventDefault();

    const text = (selectedMessage ?? message).trim();

    if (!text || loading) return;

    const history = messages.slice(-8);

    setMessage("");
    setMessages((prev) => [
      ...prev,
      { role: "user", content: text },
    ]);
    setLoading(true);

    try {
      const response = await fetch("/api/zavira", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: text,
          history,
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.reply) {
        throw new Error(data.error || "Gagal mendapatkan jawaban.");
      }

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: data.reply,
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            "Maaf, saat ini ZAVIRA belum dapat memproses pertanyaan. Silakan coba kembali beberapa saat lagi.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-[#F5F7FB] px-4 pb-28 pt-5">
      <div className="mx-auto max-w-2xl">
        <div className="mb-5 rounded-2xl bg-green-800 p-5 text-white shadow-sm">
          <div className="mb-3 flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-xl font-bold text-green-800">
              Z
            </div>
            <div>
              <h1 className="text-xl font-bold">FAQ & Konsultasi ZAVIRA</h1>
              <p className="text-sm text-green-100">
                Asisten Virtual BAZNAS NTB
              </p>
            </div>
          </div>
          <p className="text-sm leading-relaxed text-green-50">
            Temukan informasi seputar zakat, infak, dan sedekah.
            Tanyakan langsung kepada ZAVIRA AI untuk mendapatkan
            bantuan dan penjelasan.
          </p>
        </div>

        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="flex items-center justify-between border-b border-slate-100 px-4 py-3">
            <div>
              <h2 className="font-semibold text-slate-800">
                Percakapan dengan ZAVIRA
              </h2>
              <p className="text-xs text-green-700">
                Asisten virtual siap membantu
              </p>
            </div>
            <span className="h-2.5 w-2.5 rounded-full bg-green-500" />
          </div>

          <div className="max-h-[55vh] min-h-[320px] space-y-4 overflow-y-auto p-4">
            {messages.map((item, index) => (
              <div
                key={index}
                className={`flex ${
                  item.role === "user"
                    ? "justify-end"
                    : "justify-start"
                }`}
              >
                <div
                  className={`max-w-[88%] whitespace-pre-wrap rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                    item.role === "user"
                      ? "rounded-br-md bg-green-700 text-white"
                      : "rounded-bl-md bg-slate-100 text-slate-700"
                  }`}
                >
                  {item.content}
                </div>
              </div>
            ))}

            {loading && (
              <div className="flex justify-start">
                <div className="rounded-2xl rounded-bl-md bg-slate-100 px-4 py-3 text-sm text-slate-500">
                  ZAVIRA sedang menyiapkan jawaban...
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {messages.length === 1 && (
            <div className="border-t border-slate-100 px-4 py-3">
              <p className="mb-2 text-xs font-semibold text-slate-500">
                Pertanyaan yang sering diajukan
              </p>
              <div className="flex flex-wrap gap-2">
                {suggestions.map((item) => (
                  <button
                    key={item}
                    type="button"
                    disabled={loading}
                    onClick={() => sendMessage(undefined, item)}
                    className="rounded-full border border-green-200 px-3 py-2 text-left text-xs text-green-800 transition hover:bg-green-50 disabled:opacity-50"
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>
          )}

          <form
            onSubmit={sendMessage}
            className="border-t border-slate-100 p-3"
          >
            <div className="flex items-end gap-2 rounded-xl border border-slate-200 bg-slate-50 p-2 focus-within:border-green-400">
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    sendMessage();
                  }
                }}
                placeholder="Tulis pertanyaan seputar zakat..."
                rows={2}
                disabled={loading}
                className="max-h-32 min-h-[44px] flex-1 resize-none bg-transparent px-2 py-2 text-sm outline-none placeholder:text-slate-400"
              />

              <button
                type="submit"
                disabled={!message.trim() || loading}
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-green-700 text-lg text-white transition hover:bg-green-800 disabled:opacity-40"
                aria-label="Kirim pertanyaan"
              >
                ↑
              </button>
            </div>
            <p className="mt-2 text-center text-[10px] text-slate-400">
              Jawaban AI dapat memerlukan verifikasi untuk keputusan
              atau ketentuan zakat yang bersifat resmi.
            </p>
          </form>
        </section>

        <div className="mt-4 rounded-xl border border-green-100 bg-white p-4 text-center">
          <p className="text-sm font-semibold text-slate-800">
            Masih membutuhkan bantuan?
          </p>
          <p className="mt-1 text-xs text-slate-500">
            Hubungi layanan BAZNAS NTB melalui WhatsApp.
          </p>
          <a
            href="https://wa.me/6287700377773"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-flex rounded-lg bg-green-700 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-green-800"
          >
            Hubungi WhatsApp
          </a>
        </div>
      </div>
    </main>
  );
}