import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo/metadata";
import { breadcrumbJsonLd } from "@/lib/seo/breadcrumbs";
import { parseLocale } from "@/i18n/routing";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Footer } from "@/components/layout/Footer";
import { PageHeader } from "@/components/sections/PageHeader";
import { JsonLd } from "@/components/seo/JsonLd";
import { PhotoGrid } from "@/components/sections/PhotoGrid";
import { SocialGrid } from "@/components/sections/SocialGrid";
import { VideoGrid } from "@/components/sections/VideoGrid";
import { getMedia } from "@/lib/content/media";

// Renders Footer, whose copyright year is `new Date().getFullYear()` —
// see the fuller comment on app/[locale]/tour/page.tsx's revalidate.
export const revalidate = 3600;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("Media");
  return pageMetadata({
    locale: parseLocale(locale),
    path: "/media",
    title: t("title"),
    description: t("metaDescription"),
  });
}


export default async function MediaPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const [t, nav, media] = await Promise.all([
    getTranslations("Media"),
    getTranslations("Nav"),
    getMedia(),
  ]);
  const photos = media.photos.filter((photo) => !photo.hidden);
  const videos = media.videos.filter((video) => !video.hidden);

  return (
    <>
      <PageHeader eyebrow={t("eyebrow")} title={t("title")} />
      <div className="gutter-x flex flex-col gap-12 py-10 md:py-14">
        {media.showPhotos && (
          <section>
            <h2 className="font-display mb-4 text-2xl text-gold uppercase">{t("photosHeading")}</h2>
            <PhotoGrid photos={photos} emptyLabel={t("emptyPhotos")} />
          </section>
        )}

        {media.showVideos && (
          <section>
            <h2 className="font-display mb-4 text-2xl text-gold uppercase">{t("videosHeading")}</h2>
            <VideoGrid videos={videos} emptyLabel={t("emptyVideos")} />
          </section>
        )}

        <section>
          <h2 className="font-display mb-4 text-2xl text-gold uppercase">{t("socialsHeading")}</h2>
          <SocialGrid />
        </section>
      </div>
      <Footer variant="live" />
      <JsonLd
        data={breadcrumbJsonLd(parseLocale(locale), nav("home"), [
          { name: t("title"), path: "/media" },
        ])}
      />
    </>
  );
}
