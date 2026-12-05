// Module ID: 10006
// Function ID: 10007
// Name: openScheduledMessagesLimitUpsell
// Dependencies: [9953, 9956, 2]
// Exports: default

// Module 10006 (openScheduledMessagesLimitUpsell)
import openPremiumUpsellActionSheetDefault from "openPremiumUpsellActionSheet" /* 9953 */;
import EntitlementFeatureNames from "EntitlementFeatureNames" /* 9956 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/scheduled_messages/native/openScheduledMessagesLimitUpsell.tsx");

export default function openScheduledMessagesLimitUpsell(arg0) {
  const tmp = openPremiumUpsellActionSheetDefault;
  tmp(EntitlementFeatureNames.EntitlementFeatureNames.SCHEDULED_MESSAGES, arg0);
};
