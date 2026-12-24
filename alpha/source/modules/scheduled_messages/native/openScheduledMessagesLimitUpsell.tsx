// Module ID: 10280
// Function ID: 10281
// Name: openScheduledMessagesLimitUpsell
// Dependencies: [10229, 10232, 2]
// Exports: default

// Module 10280 (openScheduledMessagesLimitUpsell)
import openPremiumUpsellActionSheetDefault from "openPremiumUpsellActionSheet" /* 10229 */;
import EntitlementFeatureNames from "EntitlementFeatureNames" /* 10232 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/scheduled_messages/native/openScheduledMessagesLimitUpsell.tsx");

export default function openScheduledMessagesLimitUpsell(arg0) {
  const tmp = openPremiumUpsellActionSheetDefault;
  tmp(EntitlementFeatureNames.EntitlementFeatureNames.SCHEDULED_MESSAGES, arg0);
};
