// Module ID: 10277
// Function ID: 10278
// Name: openScheduledMessagesLimitUpsell
// Dependencies: [10226, 10229, 2]
// Exports: default

// Module 10277 (openScheduledMessagesLimitUpsell)
import openPremiumUpsellActionSheetDefault from "openPremiumUpsellActionSheet" /* 10226 */;
import EntitlementFeatureNames from "EntitlementFeatureNames" /* 10229 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/scheduled_messages/native/openScheduledMessagesLimitUpsell.tsx");

export default function openScheduledMessagesLimitUpsell(arg0) {
  const tmp = openPremiumUpsellActionSheetDefault;
  tmp(EntitlementFeatureNames.EntitlementFeatureNames.SCHEDULED_MESSAGES, arg0);
};
