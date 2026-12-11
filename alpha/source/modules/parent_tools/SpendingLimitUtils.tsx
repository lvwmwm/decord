// Module ID: 16858
// Function ID: 16859
// Name: SpendingLimitUtils
// Dependencies: [2]
// Exports: getCurrencySymbol, getNextRenewalDateLabel, getPendingCapAmount, sanitizeAmountInput, spendingLimitEqual

// Module 16858 (SpendingLimitUtils)
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/parent_tools/SpendingLimitUtils.tsx");

export function spendingLimitEqual(amount, amount2) {
  let tmp = null == amount && null == amount2;
  if (!tmp) {
    let tmp2 = null != amount && null != amount2;
    if (tmp2) {
      tmp2 = amount.amount === amount2.amount && amount.currency === amount2.currency;
    }
    tmp = tmp2;
  }
  return tmp;
}
export function getNextRenewalDateLabel() {
  const date = new Date();
  const uTCFullYear = date.getUTCFullYear();
  const date1 = new Date(UTC(uTCFullYear, date.getUTCMonth() + 1, 1));
  const dateTimeFormat = new Intl.DateTimeFormat(undefined, { dateStyle: "short", timeZone: "UTC" });
  return dateTimeFormat.format(date1);
}
export function getCurrencySymbol(formatted) {
  try {
    const _Intl = Intl;
    const self = this;
    formatted = undefined;
    const self2 = this;
    const obj = { style: "currency", currency: formatted.toUpperCase() };
    const numberFormat = new NumberFormat(undefined, obj);
    const formatToPartsResult = numberFormat.formatToParts(0);
    const iter = formatToPartsResult.find((type) => "currency" === type.type);
    if (iter != null) {
      formatted = iter.value;
    }
    if (formatted == null) {
      formatted = formatted.toUpperCase();
    }
    return formatted;
  } catch (err) {
    return formatted.toUpperCase();
  }
}
export function sanitizeAmountInput(str) {
  return str.replace(/[^0-9]/g, "");
}
export function getPendingCapAmount(arg0, amount, arg2) {
  if (null == arg0) {
    return amount;
  } else {
    const _parseFloat = parseFloat;
    const parsed = parseFloat(arg0);
    const _Number = Number;
    let rounded = null;
    if (!Number.isNaN(parsed)) {
      const _Math = Math;
      rounded = Math.round(parsed * 10 ** arg2);
    }
    return rounded;
  }
}
