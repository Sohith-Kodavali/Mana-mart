import "server-only";
import { stegaClean } from "@sanity/client/stega";
import { createImageUrlBuilder } from "@sanity/image-url";
import { sanityFetch } from "./live";
import { WEBSITE_CONTENT_QUERY } from "./queries";
import {
  defaultHome,
  defaultSettings,
  type WebsiteContent,
  type TrustVideo,
} from "./defaults";
import { projectId, dataset } from "./env";
import type { WEBSITE_CONTENT_QUERY_RESULT } from "./types.generated";
import type { Product } from "../lib/products";

const images = createImageUrlBuilder({ projectId, dataset });
type CmsImage = NonNullable<
  NonNullable<
    NonNullable<WEBSITE_CONTENT_QUERY_RESULT["home"]>["hero"]
  >["image"]
>;

function imageUrl(
  image: CmsImage | null | undefined,
  width = 1600,
  height = 1200,
) {
  if (!image?.asset) return undefined;
  return images
    .image({
      asset: image.asset,
      crop: image.crop ?? undefined,
      hotspot: image.hotspot ?? undefined,
    })
    .width(width)
    .height(height)
    .fit("crop")
    .auto("format")
    .url();
}

function textFields<T extends Record<string, string>>(
  fallback: T,
  value: Partial<Record<keyof T, string | null>> | null | undefined,
): T {
  return Object.fromEntries(
    Object.entries(fallback).map(([key, text]) => [
      key,
      typeof value?.[key] === "string" ? value[key] : text,
    ]),
  ) as T;
}

export function secureMediaUrl(value: string | null | undefined) {
  if (!value) return undefined;
  try {
    const url = new URL(stegaClean(value));
    return url.protocol === "https:" ? url.href : undefined;
  } catch {
    return undefined;
  }
}

export async function getWebsiteData(
  products: Product[],
): Promise<{ content: WebsiteContent; products: Product[] }> {
  let data: WEBSITE_CONTENT_QUERY_RESULT | null = null;
  try {
    data = (await sanityFetch({ query: WEBSITE_CONTENT_QUERY })).data;
  } catch {
    console.warn(
      "Sanity content unavailable; keeping the store preview available.",
    );
  }
  const home = data?.home;
  const points = home?.story?.points?.flatMap((point) =>
    point.title && point.text
      ? [{ _key: point._key, title: point.title, text: point.text }]
      : [],
  );
  const faqs = home?.faq?.items?.flatMap((item) =>
    item.question && item.answer
      ? [{ _key: item._key, question: item.question, answer: item.answer }]
      : [],
  );
  const content: WebsiteContent = {
    settings: textFields(defaultSettings, data?.settings),
    home: {
      hero: {
        ...textFields(defaultHome.hero, home?.hero),
        imageUrl: imageUrl(home?.hero?.image),
        imageAlt: home?.hero?.image?.alt
          ? stegaClean(home.hero.image.alt)
          : undefined,
      },
      shop: textFields(defaultHome.shop, home?.shop),
      story: {
        ...textFields(
          {
            eyebrow: defaultHome.story.eyebrow,
            title: defaultHome.story.title,
            emphasis: defaultHome.story.emphasis,
            description: defaultHome.story.description,
          },
          home?.story,
        ),
        points: points?.length ? points : defaultHome.story.points,
      },
      monthly: textFields(defaultHome.monthly, home?.monthly),
      faq: {
        ...textFields(
          {
            eyebrow: defaultHome.faq.eyebrow,
            title: defaultHome.faq.title,
            emphasis: defaultHome.faq.emphasis,
          },
          home?.faq,
        ),
        items: faqs?.length ? faqs : defaultHome.faq.items,
      },
      videos: textFields(defaultHome.videos, home?.videos),
      closing: textFields(defaultHome.closing, home?.closing),
    },
    videos: (data?.videos ?? []).flatMap((video) => {
      const url = secureMediaUrl(video.videoUrl);
      if (!url || !video.title) return [];
      return [
        {
          _id: video._id,
          title: video.title,
          caption: video.caption,
          videoUrl: url,
          posterUrl: imageUrl(video.poster, 1200, 675),
          captionsUrl: secureMediaUrl(video.captionsUrl),
        } satisfies TrustVideo,
      ];
    }),
  };
  return {
    content,
    products: products.map((product) => {
      const marketing = data?.products.find(
        (item) => item.productId && stegaClean(item.productId) === product.id,
      );
      if (!marketing) return product;
      return {
        ...product,
        note: marketing.note ?? product.note,
        description: marketing.description ?? undefined,
        allergenNote: marketing.allergenNote ?? undefined,
        imageUrl: imageUrl(marketing.image, 800, 1000),
        imageAlt: marketing.image?.alt
          ? stegaClean(marketing.image.alt)
          : undefined,
      };
    }),
  };
}
