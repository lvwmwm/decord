// Module ID: 10029
// Function ID: 10030
// Name: openScheduledMessagesLimitUpsell
// Dependencies: [9978, 9981, 2]
// Exports: default

// Module 10029 (openScheduledMessagesLimitUpsell)
import openPremiumUpsellActionSheetDefault from "openPremiumUpsellActionSheet" /* 9978 */;
import EntitlementFeatureNames from "EntitlementFeatureNames" /* 9981 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/scheduled_messages/native/openScheduledMessagesLimitUpsell.tsx");

export default function openScheduledMessagesLimitUpsell(arg0) {
  const tmp = openPremiumUpsellActionSheetDefault;
  tmp(EntitlementFeatureNames.EntitlementFeatureNames.SCHEDULED_MESSAGES, arg0);
};
