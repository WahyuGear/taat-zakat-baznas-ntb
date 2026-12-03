import { prisma } from "@/lib/prisma";
import { generateShortLinkCode } from "@/lib/donation/short-link";

export async function createDonationShortLink(donationId: number) {
  const { code, codeHash } = generateShortLinkCode();

  const expiresAt = new Date();
  expiresAt.setDate(expiresAt.getDate() + 90);

  await prisma.donationShortLink.create({
    data: {
      codeHash,
      donationId,
      expiresAt,
    },
  });

  return code;
}