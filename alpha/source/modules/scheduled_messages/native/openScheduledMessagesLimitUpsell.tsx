// Module ID: 10161
// Function ID: 10162
// Name: openScheduledMessagesLimitUpsell
// Dependencies: [10110, 10113, 2]
// Exports: default

// Module 10161 (openScheduledMessagesLimitUpsell)
import openPremiumUpsellActionSheetDefault from "openPremiumUpsellActionSheet" /* 10110 */;
import EntitlementFeatureNames from "EntitlementFeatureNames" /* 10113 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/scheduled_messages/native/openScheduledMessagesLimitUpsell.tsx");

export default function openScheduledMessagesLimitUpsell(arg0) {
  const tmp = openPremiumUpsellActionSheetDefault;
  tmp(EntitlementFeatureNames.EntitlementFeatureNames.SCHEDULED_MESSAGES, arg0);
};
