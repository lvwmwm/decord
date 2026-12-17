// Module ID: 10171
// Function ID: 10172
// Name: openScheduledMessagesLimitUpsell
// Dependencies: [10120, 10123, 2]
// Exports: default

// Module 10171 (openScheduledMessagesLimitUpsell)
import openPremiumUpsellActionSheetDefault from "openPremiumUpsellActionSheet" /* 10120 */;
import EntitlementFeatureNames from "EntitlementFeatureNames" /* 10123 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/scheduled_messages/native/openScheduledMessagesLimitUpsell.tsx");

export default function openScheduledMessagesLimitUpsell(arg0) {
  const tmp = openPremiumUpsellActionSheetDefault;
  tmp(EntitlementFeatureNames.EntitlementFeatureNames.SCHEDULED_MESSAGES, arg0);
};
