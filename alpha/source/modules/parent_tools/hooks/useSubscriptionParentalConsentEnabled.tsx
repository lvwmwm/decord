// Module ID: 8583
// Function ID: 8584
// Name: useSubscriptionParentalConsentEnabled
// Dependencies: [8584, 2]
// Exports: default

// Module 8583 (useSubscriptionParentalConsentEnabled)
import SubscriptionParentalConsentExperimentDefault from "SubscriptionParentalConsentExperiment" /* 8584 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/parent_tools/hooks/useSubscriptionParentalConsentEnabled.tsx");

export default function useSubscriptionParentalConsentEnabled() {
  const obj = SubscriptionParentalConsentExperimentDefault;
  return obj.useConfig({ location: "family_center_spending_limit" }).enabled;
};
