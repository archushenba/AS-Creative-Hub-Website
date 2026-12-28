import { LegalPolicyLayout } from '../components/LegalPolicyLayout';
import { TERMS_AND_CONDITIONS } from '../utils/legalPoliciesData';

interface TermsConditionsPageProps {
  onNavigate: (href: string) => void;
}

export function TermsConditionsPage({ onNavigate }: TermsConditionsPageProps) {
  return <LegalPolicyLayout policy={TERMS_AND_CONDITIONS} onNavigate={onNavigate} />;
}
