import { prisma } from "@/lib/prisma";
import { hashShortLinkCode } from "@/lib/donation/short-link";

export async function verifyDonationShortLink(code: string) {
  // Kode harus terdiri dari 12 karakter URL-safe
  if (!/^[A-Za-z0-9_-]{12}$/.test(code)) {
    return null;
  }

  const codeHash = hashShortLinkCode(code);

  const shortLink = await prisma.donationShortLink.findUnique({
    where: { codeHash },
    select: {
      donationId: true,
      expiresAt: true,
    },
  });

  if (!shortLink) {
    return null;
  }

  // Tolak link yang sudah kedaluwarsa
  if (shortLink.expiresAt <= new Date()) {
    return null;
  }

  return shortLink.donationId;
}