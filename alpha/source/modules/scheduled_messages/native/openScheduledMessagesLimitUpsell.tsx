// Module ID: 9945
// Function ID: 9946
// Name: openScheduledMessagesLimitUpsell
// Dependencies: [9892, 9895, 2]
// Exports: default

// Module 9945 (openScheduledMessagesLimitUpsell)
import openPremiumUpsellActionSheetDefault from "openPremiumUpsellActionSheet" /* 9892 */;
import EntitlementFeatureNames from "EntitlementFeatureNames" /* 9895 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/scheduled_messages/native/openScheduledMessagesLimitUpsell.tsx");

export default function openScheduledMessagesLimitUpsell(arg0) {
  const tmp = openPremiumUpsellActionSheetDefault;
  tmp(EntitlementFeatureNames.EntitlementFeatureNames.SCHEDULED_MESSAGES, arg0);
};
