import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { galleryPhotos, jobVideos } from "@config/photos";
import { CtaBand } from "@/components/layout/CtaBand";
import { PageIntro } from "@/components/layout/PageIntro";
import { Section } from "@/components/layout/Section";
import { JobVideo } from "@/components/tools/JobVideo";
import { MainActions } from "@/components/ui/buttons";
import { pages } from "@/content/pages";
import { cityPath } from "@/lib/areas";
import { sharedCity } from "@/lib/jobPhotos";
import { pageMetadata } from "@/lib/seo";

const copy = pages.jobPhotos;

export const metadata = pageMetadata(copy);

/**
 * Every real job photo and video from config/photos.ts. With none set, the
 * page does not exist (it is also left out of the sitemap and footer).
 */
export default function JobPhotosPage() {
  if (galleryPhotos.length === 0 && jobVideos.length === 0) notFound();
  const place = sharedCity(galleryPhotos);
  return (
    <>
      <PageIntro
        heading={copy.heading}
        answer={copy.answer}
        trail={[{ name: "Job photos", path: copy.path }]}
      >
        <MainActions location="job-photos-intro" service="gutter-cleaning" />
      </PageIntro>

      {jobVideos.length > 0 ? (
        <Section
          id="videos"
          heading="What does the work look like on video?"
          intro="Short clips filmed on the roof, with the sound removed. Press play to watch."
        >
          <div className="grid gap-8 sm:grid-cols-2 lg:max-w-3xl">
            {jobVideos.map((v) => (
              <JobVideo key={v.src} video={v} />
            ))}
          </div>
        </Section>
      ) : null}

      {galleryPhotos.length > 0 ? (
        <Section
          id="photos"
          heading="What do the jobs look like up close?"
          intro={
            <>
              {place ? (
                <>
                  All taken on gutter cleaning work in{" "}
                  <Link
                    href={cityPath(place)}
                    className="font-semibold text-navy underline underline-offset-4"
                  >
                    {place.name}, CA
                  </Link>
                  .{" "}
                </>
              ) : null}
              Open any photo to see it full size.
            </>
          }
          tone={jobVideos.length > 0 ? "off-white" : "white"}
        >
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
            {galleryPhotos.map((p) => (
              <li key={p.src}>
                <a href={p.src} className="block overflow-hidden rounded-card">
                  <Image
                    src={p.src}
                    width={p.width}
                    height={p.height}
                    alt={p.alt}
                    sizes="(min-width: 1024px) 270px, (min-width: 640px) 33vw, 50vw"
                    className="aspect-[3/4] w-full object-cover motion-safe:transition-transform motion-safe:hover:scale-[1.02]"
                  />
                </a>
              </li>
            ))}
          </ul>
        </Section>
      ) : null}

      <CtaBand location="job-photos-cta" />
    </>
  );
}
