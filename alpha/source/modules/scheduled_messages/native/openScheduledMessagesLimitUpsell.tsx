// Module ID: 10279
// Function ID: 10280
// Name: openScheduledMessagesLimitUpsell
// Dependencies: [10228, 10231, 2]
// Exports: default

// Module 10279 (openScheduledMessagesLimitUpsell)
import openPremiumUpsellActionSheetDefault from "openPremiumUpsellActionSheet" /* 10228 */;
import EntitlementFeatureNames from "EntitlementFeatureNames" /* 10231 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/scheduled_messages/native/openScheduledMessagesLimitUpsell.tsx");

export default function openScheduledMessagesLimitUpsell(arg0) {
  const tmp = openPremiumUpsellActionSheetDefault;
  tmp(EntitlementFeatureNames.EntitlementFeatureNames.SCHEDULED_MESSAGES, arg0);
};
