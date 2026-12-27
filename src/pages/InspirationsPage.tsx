import { Breadcrumbs } from '../components/Breadcrumbs';
import { InspirationsSection } from '../components/InspirationsSection';

interface InspirationsPageProps {
  onNavigate: (href: string) => void;
}

export function InspirationsPage({ onNavigate }: InspirationsPageProps) {
  return (
    <div className="bg-[#03050a]">
      <div className="mx-auto max-w-7xl px-5 pt-10 md:px-8 md:pt-12">
        <Breadcrumbs
          items={[
            { label: 'Home', href: '/' },
            { label: 'About', href: '/about' },
            { label: 'Our Inspirations' },
          ]}
          onNavigate={onNavigate}
        />
      </div>
      <InspirationsSection />
    </div>
  );
}
