// Module ID: 10009
// Function ID: 10010
// Name: openScheduledMessagesLimitUpsell
// Dependencies: [9956, 9959, 2]
// Exports: default

// Module 10009 (openScheduledMessagesLimitUpsell)
import openPremiumUpsellActionSheetDefault from "openPremiumUpsellActionSheet" /* 9956 */;
import EntitlementFeatureNames from "EntitlementFeatureNames" /* 9959 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/scheduled_messages/native/openScheduledMessagesLimitUpsell.tsx");

export default function openScheduledMessagesLimitUpsell(arg0) {
  const tmp = openPremiumUpsellActionSheetDefault;
  tmp(EntitlementFeatureNames.EntitlementFeatureNames.SCHEDULED_MESSAGES, arg0);
};
