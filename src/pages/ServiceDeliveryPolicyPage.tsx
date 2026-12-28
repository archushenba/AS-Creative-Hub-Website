import { LegalPolicyLayout } from '../components/LegalPolicyLayout';
import { SERVICE_DELIVERY_POLICY } from '../utils/legalPoliciesData';

interface ServiceDeliveryPolicyPageProps {
  onNavigate: (href: string) => void;
}

export function ServiceDeliveryPolicyPage({ onNavigate }: ServiceDeliveryPolicyPageProps) {
  return <LegalPolicyLayout policy={SERVICE_DELIVERY_POLICY} onNavigate={onNavigate} />;
}
