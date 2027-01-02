import { listPublishedReviews } from '@/lib/shop/store';
import { localBusinessSchema } from '@/lib/schemas';

// Review markup for the company, built only from real, published buyer reviews (approved in Admin → Reviews) and placed
// only on pages that also show those reviews (<BuyerReviews />), as Google requires. Renders nothing until there are some.
export default async function ReviewsSchema() {
  const reviews = await listPublishedReviews().catch(() => []);
  if (!reviews.length) return null;
  const business = localBusinessSchema();
  const avg = reviews.reduce((t, r) => t + r.rating, 0) / reviews.length;
  const ld = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': business['@id'],
    name: business.name,
    url: business.url,
    aggregateRating: { '@type': 'AggregateRating', ratingValue: avg.toFixed(1), reviewCount: reviews.length, bestRating: 5, worstRating: 1 },
    review: reviews.slice(0, 10).map((r) => ({
      '@type': 'Review',
      author: { '@type': 'Person', name: r.name },
      datePublished: String(r.created_at).slice(0, 10),
      reviewBody: r.body,
      reviewRating: { '@type': 'Rating', ratingValue: r.rating, bestRating: 5, worstRating: 1 },
    })),
  };
  // A review is a buyer's own text: "</script>" inside one must not end the tag.
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, '\\u003c') }} />;
}
