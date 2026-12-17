// Module ID: 8493
// Function ID: 8494
// Name: useSubscriptionParentalConsentEnabled
// Dependencies: [8494, 2]
// Exports: default

// Module 8493 (useSubscriptionParentalConsentEnabled)
import SubscriptionParentalConsentExperimentDefault from "SubscriptionParentalConsentExperiment" /* 8494 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/parent_tools/hooks/useSubscriptionParentalConsentEnabled.tsx");

export default function useSubscriptionParentalConsentEnabled() {
  const obj = SubscriptionParentalConsentExperimentDefault;
  return obj.useConfig({ location: "family_center_spending_limit" }).enabled;
};
