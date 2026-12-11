// Module ID: 16954
// Function ID: 16955
// Name: SpendingLimitDisplay
// Dependencies: [8341, 1391, 504, 16858, 6030, 6031, 1113, 2881, 2]
// Exports: useSpendingLimitDisplayState, useTeenSpendingLimit

// Module 16954 (SpendingLimitDisplay)
import get_initialized from "get initialized" /* 504 */;
import PremiumConstants from "PremiumConstants" /* 1391 */;
import _modDef2881 from "module_2881" /* 2881 */;
import PriceUtils from "PriceUtils" /* 6030 */;
import SpendingLimitUtils from "SpendingLimitUtils" /* 16858 */;
import FamilyCenterStore from "FamilyCenterStore" /* 8341 */;
import size from "module_2" /* 2 */;

let spendingLimit;

function getSpendingLimitDisplayState(amount, arg1) {
  let formatToPlainString;
  let obj4;
  let prop;
  let tmp6Result;
  if (null == amount) {
    return { kind: "off" };
  } else if (0 === amount.amount) {
    return { kind: "blocked" };
  } else {
    const currency = amount.currency;
    const formatRate = PriceUtils.formatRate;
    PriceUtils;
    const obj6 = PriceUtils;
    const formatRateResult = formatRate(obj6.formatPrice(amount.amount, currency), SubscriptionIntervalTypes.MONTH, 1);
    if (arg1 >= amount.amount) {
      return { kind: "spent", monthlyText: formatRateResult };
    } else {
      let obj;
      let num = tmp6(6031).CurrencyExponents[amount.currency];
      if (num == null) {
        num = 2;
      }
      const diff = amount.amount - arg1;
      if (diff <= 10 * 10 ** num) {
        const obj3 = { kind: "close-to-limit", monthlyText: formatRateResult, remainingText: formatToPlainString(prop, obj4) };
        const intl = tmp6(1113).intl;
        formatToPlainString = intl.formatToPlainString;
        obj4 = { amount: tmp6Result.formatPrice(diff, currency) };
        prop = _modDef2881["+Q+bU1"];
        obj = obj3;
        tmp6Result = PriceUtils;
      } else {
        obj = { kind: "on", monthlyText: formatRateResult };
      }
      return obj;
    }
  }
}
const SubscriptionIntervalTypes = PremiumConstants.SubscriptionIntervalTypes;
const result = size.fileFinishedImporting("modules/parent_tools/SpendingLimitDisplay.tsx");

export function useTeenSpendingLimit() {
  let obj = get_initialized;
  const items = [FamilyCenterStore];
  return obj.useStateFromStores(items, () => {
    spendingLimit = spendingLimit.getSpendingLimit();
    let amount;
    if (spendingLimit != null) {
      amount = spendingLimit.amount;
    }
    let tmp3 = null;
    if (null != amount) {
      const obj = { amount: null, currency: null };
      ({ amount: obj.amount, currency: obj.currency } = spendingLimit);
      tmp3 = obj;
    }
    return tmp3;
  }, undefined, SpendingLimitUtils.spendingLimitEqual);
}
export const CLOSE_TO_LIMIT_THRESHOLD_MAJOR_UNITS = 10;
export { getSpendingLimitDisplayState };
export function useSpendingLimitDisplayState(cap) {
  let monthlyPurchases;
  const items = [FamilyCenterStore];
  const obj = get_initialized;
  const stateFromStores = obj.useStateFromStores(items, () => monthlyPurchases.getMonthlyPurchases());
  let num;
  const tmp2 = getSpendingLimitDisplayState;
  if (stateFromStores != null) {
    num = stateFromStores.total_amount;
  }
  if (num == null) {
    num = 0;
  }
  return tmp2(cap, num);
}
