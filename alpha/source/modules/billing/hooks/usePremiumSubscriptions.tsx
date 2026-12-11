// Module ID: 14152
// Function ID: 14153
// Name: usePremiumSubscriptions
// Dependencies: [19, 502, 2185, 1082, 504, 2]
// Exports: default

// Module 14152 (usePremiumSubscriptions)
import Constants from "Constants" /* 1082 */;
import react from "react" /* 19 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;
import SubscriptionStore from "SubscriptionStore" /* 2185 */;
import size from "module_2" /* 2 */;

const SubscriptionTypes = Constants.SubscriptionTypes;
const result = size.fileFinishedImporting("modules/billing/hooks/usePremiumSubscriptions.tsx");

export default function usePremiumSubscriptions(subscriptionFilter) {
  let constants;
  let id;
  let subscriptions;
  subscriptionFilter = subscriptionFilter.subscriptionFilter;
  let stateFromStores;
  let items = [SubscriptionStore];
  const obj = subscriptionFilter(stateFromStores[4]);
  stateFromStores = obj.useStateFromStores(items, () => subscriptions.getSubscriptions(true));
  const items1 = [stateFromStores, subscriptionFilter];
  const memo = react.useMemo(() => {
    let items;
    let tmp;
    if (null == stateFromStores) {
      items = [];
    } else {
      const _Object = Object;
      const values = Object.values(tmp);
      items = values.filter((type) => {
        let tmp = type.type === constants.PREMIUM && type.userId === id.getId();
        if (tmp) {
          tmp = !(null != subscriptionFilter && !tmp3(type));
          const tmp5 = null != subscriptionFilter && !tmp3(type);
        }
        return tmp;
      });
    }
    return items;
  }, items1);
  const sorted = memo.sort((paymentGateway, paymentGateway2) => {
    let num = paymentGateway.paymentGateway;
    if (num == null) {
      num = 0;
    }
    let num2 = paymentGateway2.paymentGateway;
    if (num2 == null) {
      num2 = 0;
    }
    let num3 = -1;
    if (num >= num2) {
      let num4 = 0;
      if (num > num2) {
        num4 = 1;
      }
      num3 = num4;
    }
    return num3;
  });
  return memo;
};
