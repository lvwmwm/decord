// Module ID: 10281
// Function ID: 10282
// Name: openScheduledMessagesLimitUpsell
// Dependencies: [10230, 10233, 2]
// Exports: default

// Module 10281 (openScheduledMessagesLimitUpsell)
import openPremiumUpsellActionSheetDefault from "openPremiumUpsellActionSheet" /* 10230 */;
import EntitlementFeatureNames from "EntitlementFeatureNames" /* 10233 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/scheduled_messages/native/openScheduledMessagesLimitUpsell.tsx");

export default function openScheduledMessagesLimitUpsell(arg0) {
  const tmp = openPremiumUpsellActionSheetDefault;
  tmp(EntitlementFeatureNames.EntitlementFeatureNames.SCHEDULED_MESSAGES, arg0);
};
