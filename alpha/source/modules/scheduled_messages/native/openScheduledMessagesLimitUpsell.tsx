// Module ID: 10075
// Function ID: 10076
// Name: openScheduledMessagesLimitUpsell
// Dependencies: [10024, 10027, 2]
// Exports: default

// Module 10075 (openScheduledMessagesLimitUpsell)
import openPremiumUpsellActionSheetDefault from "openPremiumUpsellActionSheet" /* 10024 */;
import EntitlementFeatureNames from "EntitlementFeatureNames" /* 10027 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/scheduled_messages/native/openScheduledMessagesLimitUpsell.tsx");

export default function openScheduledMessagesLimitUpsell(arg0) {
  const tmp = openPremiumUpsellActionSheetDefault;
  tmp(EntitlementFeatureNames.EntitlementFeatureNames.SCHEDULED_MESSAGES, arg0);
};
