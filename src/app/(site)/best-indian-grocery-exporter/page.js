import SpecialistLanding, { specialistMetadata } from '@/components/SpecialistLanding';

// Words and products for this page: src/data/specialist/.
const SLUG = 'best-indian-grocery-exporter';
export const metadata = await specialistMetadata(SLUG);

export default function Page() {
  return <SpecialistLanding slug={SLUG} />;
}
