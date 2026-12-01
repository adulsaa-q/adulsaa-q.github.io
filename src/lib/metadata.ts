import type { Metadata } from "next";

import { canonicalUrl } from "@/lib/site-url";

export const socialImage = {
  url: canonicalUrl("/og/q-portfolio.png"),
  width: 1200,
  height: 630,
  alt: "Adul Sa-a / Q — Data, BI and Automation",
};

export function socialShareImage(path = "/og/q-portfolio.png", alt = socialImage.alt) {
  return {
    url: canonicalUrl(path),
    width: 1200,
    height: 630,
    alt,
  };
}

export function createPageMetadata({
  title,
  description,
  path,
  type = "website",
  image = "/og/q-portfolio.png",
  imageAlt,
}: {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article";
  image?: string;
  imageAlt?: string;
}): Metadata {
  const url = canonicalUrl(path);
  const shareImage = socialShareImage(image, imageAlt ?? (image === "/og/q-portfolio.png" ? socialImage.alt : `${title} — Adul Sa-a / Q`));

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      type,
      url,
      siteName: "Adul Sa-a / Q — Data, BI & Automation",
      locale: "th_TH",
      alternateLocale: ["en_US"],
      images: [shareImage],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [shareImage],
    },
  };
}
