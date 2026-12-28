import { LegalPolicyLayout } from '../components/LegalPolicyLayout';
import { PRIVACY_POLICY } from '../utils/legalPoliciesData';

interface PrivacyPolicyPageProps {
  onNavigate: (href: string) => void;
}

export function PrivacyPolicyPage({ onNavigate }: PrivacyPolicyPageProps) {
  return <LegalPolicyLayout policy={PRIVACY_POLICY} onNavigate={onNavigate} />;
}
