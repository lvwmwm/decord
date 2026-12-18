// Module ID: 10189
// Function ID: 10190
// Name: openScheduledMessagesLimitUpsell
// Dependencies: [10138, 10141, 2]
// Exports: default

// Module 10189 (openScheduledMessagesLimitUpsell)
import openPremiumUpsellActionSheetDefault from "openPremiumUpsellActionSheet" /* 10138 */;
import EntitlementFeatureNames from "EntitlementFeatureNames" /* 10141 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/scheduled_messages/native/openScheduledMessagesLimitUpsell.tsx");

export default function openScheduledMessagesLimitUpsell(arg0) {
  const tmp = openPremiumUpsellActionSheetDefault;
  tmp(EntitlementFeatureNames.EntitlementFeatureNames.SCHEDULED_MESSAGES, arg0);
};
