import { SITE_URL } from '@/config/site';

const abs = (u) => (u && u.startsWith('/') ? `${SITE_URL}${u}` : u);

/**
 * A video with its VideoObject JSON-LD, for factory, Sortex and container-loading footage.
 * Not used on any page yet: add it where a real video exists and pass real values.
 *
 * Props
 *   title, description  what the video shows (required; `name` also works for the title)
 *   thumbnailUrl        preview image path or URL (required; `poster` also works)
 *   uploadDate          ISO date the video was published, e.g. '2026-12-01' (required)
 *   duration            ISO 8601, e.g. 'PT1M30S' (optional)
 *   contentUrl          direct file, e.g. '/videos/sortex.mp4'  -> rendered with <video>
 *   embedUrl            player URL, e.g. a YouTube embed        -> rendered with <iframe>
 * One of contentUrl or embedUrl is required. If a required value is missing the component renders nothing,
 * so a half-filled video never ships invalid markup.
 */
export default function VideoEmbed({ title, name: nameProp, description, thumbnailUrl, poster: posterProp, uploadDate, duration, contentUrl, embedUrl }) {
  const name = title || nameProp;
  const poster = thumbnailUrl || posterProp;
  if (!name || !description || !poster || !uploadDate || (!contentUrl && !embedUrl)) return null;

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'VideoObject',
    name,
    description,
    thumbnailUrl: [abs(poster)],
    uploadDate,
    ...(duration ? { duration } : {}),
    ...(contentUrl ? { contentUrl: abs(contentUrl) } : {}),
    ...(embedUrl ? { embedUrl: abs(embedUrl) } : {}),
  };

  return (
    <figure style={{ margin: 0 }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      {contentUrl ? (
        <video controls preload="none" poster={poster} style={{ width: '100%', borderRadius: 14 }} aria-label={name}>
          <source src={contentUrl} />
        </video>
      ) : (
        <iframe
          src={embedUrl}
          title={name}
          loading="lazy"
          allow="accelerometer; encrypted-media; picture-in-picture"
          allowFullScreen
          style={{ width: '100%', aspectRatio: '16 / 9', border: 0, borderRadius: 14 }}
        />
      )}
      <figcaption className="visually-hidden">{description}</figcaption>
    </figure>
  );
}
