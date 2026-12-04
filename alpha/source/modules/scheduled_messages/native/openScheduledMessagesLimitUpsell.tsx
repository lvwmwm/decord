// Module ID: 10008
// Function ID: 10009
// Name: openScheduledMessagesLimitUpsell
// Dependencies: [9955, 9958, 2]
// Exports: default

// Module 10008 (openScheduledMessagesLimitUpsell)
import openPremiumUpsellActionSheetDefault from "openPremiumUpsellActionSheet" /* 9955 */;
import EntitlementFeatureNames from "EntitlementFeatureNames" /* 9958 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/scheduled_messages/native/openScheduledMessagesLimitUpsell.tsx");

export default function openScheduledMessagesLimitUpsell(arg0) {
  const tmp = openPremiumUpsellActionSheetDefault;
  tmp(EntitlementFeatureNames.EntitlementFeatureNames.SCHEDULED_MESSAGES, arg0);
};
