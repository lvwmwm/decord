// Module ID: 17083
// Function ID: 17084
// Name: SpendingLimitDisplay
// Dependencies: [8419, 1392, 504, 16985, 6099, 6100, 1114, 2889, 2]
// Exports: useSpendingLimitDisplayState, useTeenSpendingLimit

// Module 17083 (SpendingLimitDisplay)
import get_initialized from "get initialized" /* 504 */;
import PremiumConstants from "PremiumConstants" /* 1392 */;
import _modDef2889 from "module_2889" /* 2889 */;
import PriceUtils from "PriceUtils" /* 6099 */;
import utils_PriceUtils from "utils/PriceUtils" /* 6100 */;
import SpendingLimitUtils from "SpendingLimitUtils" /* 16985 */;
import FamilyCenterStore from "FamilyCenterStore" /* 8419 */;
import size from "module_2" /* 2 */;

let spendingLimit;

function getSpendingLimitDisplayState(currency, arg1) {
  let formatToPlainString;
  let obj6;
  let prop;
  if (null == currency) {
    return { kind: "off" };
  } else {
    currency = currency.currency;
    let num = utils_PriceUtils.CurrencyExponents[currency.currency];
    if (num == null) {
      num = 2;
    }
    const amount = currency.amount;
    const formatRate = PriceUtils.formatRate;
    PriceUtils;
    let obj;
    const formatPrice = PriceUtils.formatPrice;
    PriceUtils;
    if (amount % 10 ** num === 0) {
      obj = { maximumFractionDigits: 0 };
    }
    const formatRateResult = formatRate(formatPrice(amount, currency, obj), SubscriptionIntervalTypes.MONTH, 1);
    if (0 === currency.amount) {
      return { kind: "blocked", monthlyText: formatRateResult };
    } else if (arg1 >= currency.amount) {
      return { kind: "spent", monthlyText: formatRateResult };
    } else {
      let obj7;
      const diff = currency.amount - arg1;
      if (diff <= 10 * 10 ** num) {
        const obj4 = { kind: "close-to-limit", monthlyText: formatRateResult, remainingText: formatToPlainString(prop, obj6) };
        const intl = tmp11(1114).intl;
        formatToPlainString = intl.formatToPlainString;
        prop = _modDef2889["+Q+bU1"];
        let obj5;
        const formatPrice2 = PriceUtils.formatPrice;
        PriceUtils;
        if (diff % 10 ** num === 0) {
          obj5 = { maximumFractionDigits: 0 };
        }
        obj7 = obj4;
        obj6 = { amount: formatPrice2(diff, currency, obj5) };
      } else {
        obj7 = { kind: "on", monthlyText: formatRateResult };
      }
      return obj7;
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
