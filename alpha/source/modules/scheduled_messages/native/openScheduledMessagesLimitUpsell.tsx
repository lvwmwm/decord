// Module ID: 10082
// Function ID: 10083
// Name: openScheduledMessagesLimitUpsell
// Dependencies: [10031, 10034, 2]
// Exports: default

// Module 10082 (openScheduledMessagesLimitUpsell)
import openPremiumUpsellActionSheetDefault from "openPremiumUpsellActionSheet" /* 10031 */;
import EntitlementFeatureNames from "EntitlementFeatureNames" /* 10034 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/scheduled_messages/native/openScheduledMessagesLimitUpsell.tsx");

export default function openScheduledMessagesLimitUpsell(arg0) {
  const tmp = openPremiumUpsellActionSheetDefault;
  tmp(EntitlementFeatureNames.EntitlementFeatureNames.SCHEDULED_MESSAGES, arg0);
};
