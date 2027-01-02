import SpecialistLanding, { specialistMetadata } from '@/components/SpecialistLanding';

// Words and products for this page: src/data/specialist/.
const SLUG = 'rice-export-from-india-to-usa';
export const metadata = await specialistMetadata(SLUG);

export default function Page() {
  return <SpecialistLanding slug={SLUG} />;
}
