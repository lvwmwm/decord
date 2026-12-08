// Module ID: 10015
// Function ID: 10016
// Name: openScheduledMessagesLimitUpsell
// Dependencies: [9962, 9965, 2]
// Exports: default

// Module 10015 (openScheduledMessagesLimitUpsell)
import openPremiumUpsellActionSheetDefault from "openPremiumUpsellActionSheet" /* 9962 */;
import EntitlementFeatureNames from "EntitlementFeatureNames" /* 9965 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/scheduled_messages/native/openScheduledMessagesLimitUpsell.tsx");

export default function openScheduledMessagesLimitUpsell(arg0) {
  const tmp = openPremiumUpsellActionSheetDefault;
  tmp(EntitlementFeatureNames.EntitlementFeatureNames.SCHEDULED_MESSAGES, arg0);
};
