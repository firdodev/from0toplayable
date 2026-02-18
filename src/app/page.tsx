import { PresentationShell } from '@/components/PresentationShell';
import { slides } from '@/data/slides';

export default function Home() {
  return <PresentationShell slides={slides} />;
}
