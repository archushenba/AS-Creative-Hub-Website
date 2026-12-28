import { LegalPolicyLayout } from '../components/LegalPolicyLayout';
import { PAYMENT_POLICY } from '../utils/legalPoliciesData';

interface PaymentPolicyPageProps {
  onNavigate: (href: string) => void;
}

export function PaymentPolicyPage({ onNavigate }: PaymentPolicyPageProps) {
  return <LegalPolicyLayout policy={PAYMENT_POLICY} onNavigate={onNavigate} />;
}
