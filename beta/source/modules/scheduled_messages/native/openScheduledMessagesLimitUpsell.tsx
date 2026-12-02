// Module ID: 9700
// Function ID: 9701
// Name: openScheduledMessagesLimitUpsell
// Dependencies: [9652, 9655, 2]
// Exports: default

// Module 9700 (openScheduledMessagesLimitUpsell)
import openPremiumUpsellActionSheetDefault from "openPremiumUpsellActionSheet" /* 9652 */;
import EntitlementFeatureNames from "EntitlementFeatureNames" /* 9655 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/scheduled_messages/native/openScheduledMessagesLimitUpsell.tsx");

export default function openScheduledMessagesLimitUpsell(arg0) {
  const tmp = openPremiumUpsellActionSheetDefault;
  tmp(EntitlementFeatureNames.EntitlementFeatureNames.SCHEDULED_MESSAGES, arg0);
};
