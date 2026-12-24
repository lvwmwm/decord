// Module ID: 8582
// Function ID: 8583
// Name: useSubscriptionParentalConsentEnabled
// Dependencies: [8583, 2]
// Exports: default

// Module 8582 (useSubscriptionParentalConsentEnabled)
import SubscriptionParentalConsentExperimentDefault from "SubscriptionParentalConsentExperiment" /* 8583 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/parent_tools/hooks/useSubscriptionParentalConsentEnabled.tsx");

export default function useSubscriptionParentalConsentEnabled() {
  const obj = SubscriptionParentalConsentExperimentDefault;
  return obj.useConfig({ location: "family_center_spending_limit" }).enabled;
};
