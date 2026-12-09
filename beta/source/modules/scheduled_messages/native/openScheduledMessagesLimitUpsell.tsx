// Module ID: 10007
// Function ID: 10008
// Name: openScheduledMessagesLimitUpsell
// Dependencies: [9954, 9957, 2]
// Exports: default

// Module 10007 (openScheduledMessagesLimitUpsell)
import openPremiumUpsellActionSheetDefault from "openPremiumUpsellActionSheet" /* 9954 */;
import EntitlementFeatureNames from "EntitlementFeatureNames" /* 9957 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/scheduled_messages/native/openScheduledMessagesLimitUpsell.tsx");

export default function openScheduledMessagesLimitUpsell(arg0) {
  const tmp = openPremiumUpsellActionSheetDefault;
  tmp(EntitlementFeatureNames.EntitlementFeatureNames.SCHEDULED_MESSAGES, arg0);
};
