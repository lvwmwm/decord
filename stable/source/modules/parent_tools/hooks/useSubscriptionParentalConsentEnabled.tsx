// Module ID: 16990
// Function ID: 16991
// Name: useSubscriptionParentalConsentEnabled
// Dependencies: [16991, 2]
// Exports: default

// Module 16990 (useSubscriptionParentalConsentEnabled)
import SubscriptionParentalConsentExperimentDefault from "SubscriptionParentalConsentExperiment" /* 16991 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/parent_tools/hooks/useSubscriptionParentalConsentEnabled.tsx");

export default function useSubscriptionParentalConsentEnabled() {
  const obj = SubscriptionParentalConsentExperimentDefault;
  return obj.useConfig({ location: "family_center_spending_limit" }).enabled;
};
