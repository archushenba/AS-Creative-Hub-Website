import { ChevronDown } from 'lucide-react';
import { useState } from 'react';
import { FaqDoc } from '../lib/firestoreApi';

export const DEFAULT_FAQS: FaqDoc[] = [
  {
    id: 'faq-1',
    category: 'Services',
    question: 'How do I start a creative project with AS Creative Hub?',
    answer:
      'Submit the project inquiry form with your preferred service, brief, and optional deadline. Your request is saved directly to our system with a confirmation ID, and we follow up with scope and next steps.',
  },
  {
    id: 'faq-2',
    category: 'Services',
    question: 'Are editable source files included with design deliverables?',
    answer:
      'Yes, deliverables can include print-ready exports, web assets, and organized source files depending on the confirmed project scope.',
  },
  {
    id: 'faq-3',
    category: 'Academy',
    question: 'How do I register for an AS Creative Hub Academy course?',
    answer:
      'Open any of the 15 courses in the Academy section, click Register / Enroll, and sign in through the Student Portal (or submit an inquiry). Our team confirms schedules, fees, and batch onboarding.',
  },
  {
    id: 'faq-4',
    category: 'Academy',
    question: 'How are course certificates verified?',
    answer:
      'Issued certificates receive a unique Certificate ID stored in our verification registry. Anyone can enter that exact ID in the Verify Certificate section to confirm authenticity.',
  },
  {
    id: 'faq-5',
    category: 'Pricing',
    question: 'How are service pricing and course fees decided?',
    answer:
      'Service quotes reflect actual deliverables, complexity, and turnaround. Course fees and schedules are published once confirmed by the academy team—no hidden charges or artificial countdown discounts.',
  },
];

interface FaqSectionProps {
  faqOverrides?: FaqDoc[];
}

export function FaqSection({ faqOverrides = [] }: FaqSectionProps) {
  const items = faqOverrides.length > 0 ? faqOverrides : DEFAULT_FAQS;
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);

  return (
    <section id="faq" className="border-b border-hairline bg-obsidian py-20 md:py-24">
      <div className="mx-auto max-w-4xl px-5 md:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-coral">Frequently Asked Questions</p>
          <h2
            className="font-display mt-2 text-balance font-bold tracking-[-0.025em] text-ivory"
            style={{ fontSize: 'clamp(1.85rem, 3.2vw, 2.5rem)' }}
          >
            Clear answers before you begin
          </h2>
        </div>

        <div className="mt-10 space-y-3">
          {items.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                className="overflow-hidden rounded-xl border border-hairline bg-charcoal"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  className="flex min-h-[54px] w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-surface focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-gold"
                >
                  <span className="font-display text-base font-semibold text-ivory">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-gold transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <div className="border-t border-hairline px-5 py-4 text-sm leading-relaxed text-muted">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
