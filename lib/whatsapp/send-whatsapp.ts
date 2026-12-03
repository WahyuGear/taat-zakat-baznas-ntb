
type WhatsAppResult = {
  success: boolean;
  message: string;
};

function normalizeWhatsAppNumber(phone: string) {
  let number = phone.replace(/\D/g, "");

  if (number.startsWith("0")) {
    number = "62" + number.slice(1);
  } else if (number.startsWith("8")) {
    number = "62" + number;
  }

  if (!/^62\d{8,13}$/.test(number)) {
    throw new Error("Format nomor WhatsApp tidak valid.");
  }

  return number;
}

export async function sendWhatsApp(
  phone: string,
  message: string
): Promise<WhatsAppResult> {
  const token = process.env.FONNTE_TOKEN;

  if (!token) {
    throw new Error("FONNTE_TOKEN belum dikonfigurasi.");
  }

  const target = normalizeWhatsAppNumber(phone);

  const formData = new FormData();
  formData.append("target", target);
  formData.append("message", message);

  const response = await fetch("https://api.fonnte.com/send", {
    method: "POST",
    headers: {
      Authorization: token,
    },
    body: formData,
    cache: "no-store",
  });

  const result = await response.json();

  if (!response.ok || result.status === false) {
    console.error("FONNTE ERROR:", result);

    return {
      success: false,
      message: "Pengiriman WhatsApp gagal.",
    };
  }

  return {
    success: true,
    message: "Permintaan pengiriman WhatsApp berhasil diproses.",
  };
}