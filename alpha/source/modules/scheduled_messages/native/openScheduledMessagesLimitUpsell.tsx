// Module ID: 10064
// Function ID: 10065
// Name: openScheduledMessagesLimitUpsell
// Dependencies: [10013, 10016, 2]
// Exports: default

// Module 10064 (openScheduledMessagesLimitUpsell)
import openPremiumUpsellActionSheetDefault from "openPremiumUpsellActionSheet" /* 10013 */;
import EntitlementFeatureNames from "EntitlementFeatureNames" /* 10016 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/scheduled_messages/native/openScheduledMessagesLimitUpsell.tsx");

export default function openScheduledMessagesLimitUpsell(arg0) {
  const tmp = openPremiumUpsellActionSheetDefault;
  tmp(EntitlementFeatureNames.EntitlementFeatureNames.SCHEDULED_MESSAGES, arg0);
};
