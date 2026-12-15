import type { Metadata } from "next";

import { EVENT_BASE } from "@/config/media";
import { siteConfig } from "@/config/site";

const BANNER_2026 = `${EVENT_BASE}/YOUTUBE_28.png`;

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
  const fullTitle = `ChouxCream シュークリーム ${year} Celebration — ${ordinal(anniversary)} Anniversary`;

  if (year === 2026) {
    const description =
      "ฉลองครบรอบ 3 ปี ChouxCream (シュークリーム) — รวมโมเมนต์ ความทรงจำ สถิติไลฟ์สตรีม และเรื่องราวดีๆ ตลอดปี 2026";
    const image = {
      url: BANNER_2026,
      width: 1280,
      height: 720,
      alt: "ChouxCream 3rd Anniversary 2026 Celebration",
    };

    return {
      title: options.shortTitle
        ? "2026 (3rd Anniversary Recap)"
        : { default: fullTitle, template: `%s - ${siteConfig.template}` },
      description,
      openGraph: {
        type: "website",
        title: fullTitle,
        description,
        siteName: siteConfig.template,
        images: [image],
      },
      twitter: {
        card: "summary_large_image",
        title: fullTitle,
        description,
        images: [BANNER_2026],
      },
    };
  }

  const description = `ฉลองครบรอบ ${anniversary} ปี ChouxCream (シュークリーム) — ของขวัญและความทรงจำพิเศษประจำปี ${year}`;

  return {
    title: options.shortTitle
      ? `${year}`
      : { default: fullTitle, template: `%s - ${siteConfig.template}` },
    description,
    openGraph: {
      type: "website",
      title: fullTitle,
      description,
      siteName: siteConfig.template,
    },
    twitter: {
      card: "summary",
      title: fullTitle,
      description,
    },
  };
}
