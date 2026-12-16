import type { Metadata } from "next";

import { siteConfig } from "@/config/site";

export interface YearMetadataConfig {
  shortTitle?: string;
  title?: string;
  description: string;
  image?: {
    url: string;
    width?: number;
    height?: number;
    alt?: string;
  };
}

const DISCORD_SITE_NAME = "Made with 💛 by Ponlponl123";

const YEAR_METADATA: Partial<Record<number, YearMetadataConfig>> = {
  2026: {
    shortTitle: "2026 (3rd Anniversary Recap)",
    description:
      "ฉลองครบรอบ 3 ปี ChouxCream (シュークリーム) — รวมโมเมนต์ ความทรงจำ สถิติไลฟ์สตรีม และเรื่องราวดีๆ ตลอดปี 2026",
  },
};

function ordinal(n: number): string {
  const mod100 = n % 100;

  if (mod100 >= 11 && mod100 <= 13) return `${n}th`;
  switch (n % 10) {
    case 1:
      return `${n}st`;
    case 2:
      return `${n}nd`;
    case 3:
      return `${n}rd`;
    default:
      return `${n}th`;
  }
}

export function buildAnniversaryMetadata(
  year: number,
  options: { shortTitle?: boolean } = {},
): Metadata {
  const anniversary = Math.max(1, year - 2023);
  const override = YEAR_METADATA[year];

  const fullTitle =
    override?.title ??
    `ChouxCream シュークリーム ${year} Celebration — ${ordinal(anniversary)} Anniversary`;
  const description =
    override?.description ??
    `ฉลองครบรอบ ${anniversary} ปี ChouxCream (シュークリーム) — ของขวัญและความทรงจำพิเศษประจำปี ${year}`;
  const image = override?.image;

  return {
    title: options.shortTitle
      ? (override?.shortTitle ?? `${year}`)
      : { default: fullTitle, template: `%s - ${siteConfig.template}` },
    description,
    openGraph: {
      type: "website",
      title: fullTitle,
      description,
      siteName: DISCORD_SITE_NAME,
      ...(image
        ? {
            images: [
              {
                url: image.url,
                width: image.width ?? 1280,
                height: image.height ?? 720,
                alt: image.alt ?? fullTitle,
              },
            ],
          }
        : {}),
    },
    twitter: {
      card: image ? "summary_large_image" : "summary",
      title: fullTitle,
      description,
      ...(image ? { images: [image.url] } : {}),
    },
  };
}
