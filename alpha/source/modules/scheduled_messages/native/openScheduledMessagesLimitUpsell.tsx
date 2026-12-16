// Module ID: 10159
// Function ID: 10160
// Name: openScheduledMessagesLimitUpsell
// Dependencies: [10108, 10111, 2]
// Exports: default

// Module 10159 (openScheduledMessagesLimitUpsell)
import openPremiumUpsellActionSheetDefault from "openPremiumUpsellActionSheet" /* 10108 */;
import EntitlementFeatureNames from "EntitlementFeatureNames" /* 10111 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/scheduled_messages/native/openScheduledMessagesLimitUpsell.tsx");

export default function openScheduledMessagesLimitUpsell(arg0) {
  const tmp = openPremiumUpsellActionSheetDefault;
  tmp(EntitlementFeatureNames.EntitlementFeatureNames.SCHEDULED_MESSAGES, arg0);
};
