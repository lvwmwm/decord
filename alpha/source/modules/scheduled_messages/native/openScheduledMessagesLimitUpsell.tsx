// Module ID: 10275
// Function ID: 10276
// Name: openScheduledMessagesLimitUpsell
// Dependencies: [10224, 10227, 2]
// Exports: default

// Module 10275 (openScheduledMessagesLimitUpsell)
import openPremiumUpsellActionSheetDefault from "openPremiumUpsellActionSheet" /* 10224 */;
import EntitlementFeatureNames from "EntitlementFeatureNames" /* 10227 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/scheduled_messages/native/openScheduledMessagesLimitUpsell.tsx");

export default function openScheduledMessagesLimitUpsell(arg0) {
  const tmp = openPremiumUpsellActionSheetDefault;
  tmp(EntitlementFeatureNames.EntitlementFeatureNames.SCHEDULED_MESSAGES, arg0);
};
