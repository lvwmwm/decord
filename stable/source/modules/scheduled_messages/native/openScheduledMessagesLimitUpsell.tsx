// Module ID: 9701
// Function ID: 9702
// Name: openScheduledMessagesLimitUpsell
// Dependencies: [9653, 9656, 2]
// Exports: default

// Module 9701 (openScheduledMessagesLimitUpsell)
import openPremiumUpsellActionSheetDefault from "openPremiumUpsellActionSheet" /* 9653 */;
import EntitlementFeatureNames from "EntitlementFeatureNames" /* 9656 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/scheduled_messages/native/openScheduledMessagesLimitUpsell.tsx");

export default function openScheduledMessagesLimitUpsell(arg0) {
  const tmp = openPremiumUpsellActionSheetDefault;
  tmp(EntitlementFeatureNames.EntitlementFeatureNames.SCHEDULED_MESSAGES, arg0);
};
