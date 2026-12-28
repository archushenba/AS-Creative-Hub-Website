import { LegalPolicyLayout } from '../components/LegalPolicyLayout';
import { REFUND_AND_CANCELLATION_POLICY } from '../utils/legalPoliciesData';

interface RefundCancellationPolicyPageProps {
  onNavigate: (href: string) => void;
}

export function RefundCancellationPolicyPage({ onNavigate }: RefundCancellationPolicyPageProps) {
  return <LegalPolicyLayout policy={REFUND_AND_CANCELLATION_POLICY} onNavigate={onNavigate} />;
}
