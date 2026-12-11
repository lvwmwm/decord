// Module ID: 14153
// Function ID: 14154
// Name: DuplicatePremiumSubscriptionsUtils
// Dependencies: [1071, 2]
// Exports: getAppleSubscriptionForManagement, getAppleSubscriptionsWithDuplicates

// Module 14153 (DuplicatePremiumSubscriptionsUtils)
import Constants from "Constants" /* 1071 */;
import size from "module_2" /* 2 */;

let PaymentGateways;
let SubscriptionStatusTypes;
function isViewablePremiumSubscription(status) {
  return set.has(status.status);
}
function hasOriginalTransactionId(paymentGatewaySubscriptionId) {
  return null != paymentGatewaySubscriptionId.paymentGatewaySubscriptionId && "" !== paymentGatewaySubscriptionId.paymentGatewaySubscriptionId;
}
({ PaymentGateways, SubscriptionStatusTypes } = Constants);
let items = [, , , , ];
({ ACTIVE: arr[0], PAST_DUE: arr[1], CANCELED: arr[2], PAUSE_PENDING: arr[3], PAUSED: arr[4] } = SubscriptionStatusTypes);
const set = new Set(items);
const items1 = [, , ];
({ APPLE: arr2[0], APPLE_PARTNER: arr2[1], APPLE_ADVANCED_COMMERCE: arr2[2] } = PaymentGateways);
new Set(items1);
const result = size.fileFinishedImporting("modules/premium/DuplicatePremiumSubscriptionsUtils.tsx");

export { isViewablePremiumSubscription };
export function getAppleSubscriptionsWithDuplicates(arr) {
  let items;
  const found = arr.filter(isViewablePremiumSubscription);
  if (found.length < 2) {
    items = [];
  } else {
    items = found.filter((paymentGateway) => set.has(paymentGateway.paymentGateway));
  }
  return items;
}
export function getAppleSubscriptionForManagement(memo, arg1) {
  let closure_0 = arg1;
  const found = memo.filter(hasOriginalTransactionId);
  let found1 = found.find((paymentGatewaySubscriptionId) => closure_0(paymentGatewaySubscriptionId.paymentGatewaySubscriptionId));
  if (found1 == null) {
    found1 = found[0];
  }
  if (found1 == null) {
    found1 = memo[0];
  }
  if (found1 == null) {
    found1 = null;
  }
  return found1;
}
