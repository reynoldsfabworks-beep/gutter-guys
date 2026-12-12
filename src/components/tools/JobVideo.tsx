import { getImageProps } from "next/image";
import type { Video } from "@config/photos";

/**
 * A short job video. It never plays on its own and loads nothing until
 * someone presses play, so it costs the page only its poster. The clips have
 * no sound, so the caption under it describes what it shows.
 */
export function JobVideo({ video }: { video: Video }) {
  // The poster goes through the image optimizer like any other photo.
  const {
    props: { src: poster },
  } = getImageProps({
    src: video.poster,
    alt: "",
    width: 360,
    height: Math.round((360 * video.height) / video.width),
  });
  return (
    <figure className="mx-auto w-full max-w-sm lg:max-w-none">
      <video
        controls
        muted
        playsInline
        preload="none"
        poster={poster}
        width={video.width}
        height={video.height}
        aria-describedby="job-video-caption"
        className="h-auto w-full rounded-card bg-navy"
      >
        <source src={video.src} type="video/mp4" />
      </video>
      <figcaption id="job-video-caption" className="mt-3 text-muted">
        {video.description}
      </figcaption>
    </figure>
  );
}
