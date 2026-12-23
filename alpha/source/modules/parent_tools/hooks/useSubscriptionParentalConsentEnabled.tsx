// Module ID: 8578
// Function ID: 8579
// Name: useSubscriptionParentalConsentEnabled
// Dependencies: [8579, 2]
// Exports: default

// Module 8578 (useSubscriptionParentalConsentEnabled)
import SubscriptionParentalConsentExperimentDefault from "SubscriptionParentalConsentExperiment" /* 8579 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/parent_tools/hooks/useSubscriptionParentalConsentEnabled.tsx");

export default function useSubscriptionParentalConsentEnabled() {
  const obj = SubscriptionParentalConsentExperimentDefault;
  return obj.useConfig({ location: "family_center_spending_limit" }).enabled;
};
