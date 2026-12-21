"use client";

import type { TrustVideo } from "../sanity/defaults";

export default function TrustVideos({
  videos,
  heading,
}: {
  videos: TrustVideo[];
  heading: { title: string; description: string };
}) {
  if (!videos.length) return null;
  return (
    <section
      className="trust-videos section-wrap"
      id="videos"
      aria-labelledby="trust-video-title"
    >
      <div className="section-heading">
        <div>
          <span className="eyebrow">FROM OUR HANDS TO YOUR HOME</span>
          <h2 id="trust-video-title">{heading.title}</h2>
        </div>
        <p>{heading.description}</p>
      </div>
      <div className="trust-video-grid">
        {videos.map((video) => (
          <article key={video._id}>
            <video
              controls
              playsInline
              preload="none"
              poster={video.posterUrl}
              aria-label={video.title}
              crossOrigin={video.captionsUrl ? "anonymous" : undefined}
            >
              <source src={video.videoUrl} />
              {video.captionsUrl && (
                <track
                  kind="captions"
                  src={video.captionsUrl}
                  srcLang="en"
                  label="English"
                />
              )}
              Your browser doesn’t support video.{" "}
              <a href={video.videoUrl}>Watch this clip</a>.
            </video>
            <h3>{video.title}</h3>
            <p>{video.caption}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
