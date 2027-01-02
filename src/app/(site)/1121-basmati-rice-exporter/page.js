import SpecialistLanding, { specialistMetadata } from '@/components/SpecialistLanding';

// Words and products for this page: src/data/specialist/.
const SLUG = '1121-basmati-rice-exporter';
export const metadata = await specialistMetadata(SLUG);

export default function Page() {
  return <SpecialistLanding slug={SLUG} />;
}
