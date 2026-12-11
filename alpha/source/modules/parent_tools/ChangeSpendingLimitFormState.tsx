// Module ID: 16952
// Function ID: 16953
// Name: ChangeSpendingLimitFormState
// Dependencies: [5, 32, 19, 8341, 16856, 504, 6031, 16858, 16953, 8343, 2]
// Exports: useChangeSpendingLimitFormState

// Module 16952 (ChangeSpendingLimitFormState)
import SpendingLimitUtils from "SpendingLimitUtils" /* 16858 */;
import _asyncToGenerator_mod from "_asyncToGenerator" /* 5 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react_mod from "react" /* 19 */;
import FamilyCenterStore from "FamilyCenterStore" /* 8341 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, c1, c4, closure_6, importDefault;

let _asyncToGenerator = _asyncToGenerator_mod;
let react = react_mod;
let result = size.fileFinishedImporting("modules/parent_tools/ChangeSpendingLimitFormState.tsx");

export function useChangeSpendingLimitFormState(teenId, closeChangeSpendingLimitModal) {
  let callback1;
  let closure_3;
  let closure_5;
  let formatted;
  let tmp14;
  let tmp31;
  _require = teenId;
  importDefault = closeChangeSpendingLimitModal;
  const tmp = _require;
  let ParentalControlledSpendingLimit = require("ParentalControlledUserSettings").ParentalControlledSpendingLimit;
  const controlledSetting = ParentalControlledSpendingLimit.useControlledSetting(teenId);
  let obj = require("get initialized");
  const items = [closure_6];
  const stateFromStores = obj.useStateFromStores(items, () => closure_6.getSpendingLimit());
  let obj2 = require("get initialized");
  const items1 = [closure_6];
  const stateFromStores1 = obj2.useStateFromStores(items1, () => {
    const monthlyPurchases = closure_6.getMonthlyPurchases();
    let total_amount;
    if (monthlyPurchases != null) {
      total_amount = monthlyPurchases.total_amount;
    }
    if (total_amount == null) {
      total_amount = null;
    }
    return total_amount;
  });
  let str;
  if (controlledSetting != null) {
    str = controlledSetting.currency;
  }
  if (str == null) {
    let currency;
    if (stateFromStores != null) {
      currency = stateFromStores.currency;
    }
    str = currency;
  }
  if (str == null) {
    str = "usd";
  }
  formatted = str.toLowerCase();
  let num = tmp(tmp2[6]).CurrencyExponents[formatted];
  if (num == null) {
    num = 2;
  }
  let obj3 = react;
  const items2 = [formatted];
  const memo = react.useMemo(() => {
    const obj = SpendingLimitUtils;
    return obj.getCurrencySymbol(formatted);
  }, items2);
  const memo1 = react.useMemo(tmp(tmp2[7]).getNextRenewalDateLabel, []);
  _asyncToGenerator = react.useRef(false);
  const tmp10 = require("useLoadTeenSettings")(teenId, () => {
    closure_3.current = true;
    closeChangeSpendingLimitModal();
  });
  const effect = react.useEffect(() => {
    let ref;
    return () => {
      if (ref.current) {
        const obj = closeChangeSpendingLimitModal(formatted[9]);
        const result = obj.showTeenSettingsLoadErrorToast();
      }
    };
  }, []);
  let tmp12 = _slicedToArray;
  const tmp13 = _slicedToArray(react.useState(null), 2);
  [tmp14, _slicedToArray] = tmp13;
  let tmp15 = tmp14;
  if (tmp14 == null) {
    let str2 = "";
    if (null != controlledSetting) {
      const _String = String;
      const _Math = Math;
      str2 = String(Math.trunc(controlledSetting.amount / 10 ** num));
    }
    tmp15 = str2;
  }
  let tmp19 = "" === tmp15;
  const callback = obj3.useCallback((arg0) => {
    const obj = SpendingLimitUtils;
    return _slicedToArray(obj.sanitizeAmountInput(arg0));
  }, []);
  if (tmp19) {
    tmp19 = null != controlledSetting;
  }
  react = tmp19;
  const parsed = parseFloat(tmp15);
  let tmp22 = !Number.isNaN(parsed);
  Number.isNaN(parsed);
  if (tmp22) {
    tmp22 = parsed >= 0;
  }
  let tmp23 = tmp10;
  if (tmp23) {
    const tmp24 = tmp19 || tmp22;
    tmp23 = tmp24;
  }
  closure_6 = tmp23;
  let amount;
  const getPendingCapAmount = tmp(tmp2[7]).getPendingCapAmount;
  tmp(formatted[7]);
  if (controlledSetting != null) {
    amount = controlledSetting.amount;
  }
  if (amount == null) {
    amount = null;
  }
  const pendingCapAmount = getPendingCapAmount(tmp14, amount, num);
  const tmp12Result = tmp12(obj3.useState(false), 2);
  let closure_8 = tmp12Result[1];
  const first = tmp12Result[0];
  const items3 = [tmp23, tmp19, pendingCapAmount, teenId, formatted];
  let obj4 = { isLoaded: tmp10, amountInput: tmp15, handleAmountChange: callback, currency: formatted, currencySymbol: memo, isClearingCap: tmp19, isOverspending: tmp31, canSave: tmp23, isSubmitting: first, renewalDate: memo1, monthlySpend: stateFromStores1, save: callback1 };
  tmp31 = null != stateFromStores1;
  callback1 = obj3.useCallback(_asyncToGenerator(async (arg0, value) => {
    let closure_0;
    let closure_2;
    if (c4 === 2) {
      c4 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp3 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj2 = { value, done: true };
        return obj2;
      } else {
        return { value: "IconComponent", done: "IconComponent" };
      }
    } else {
      let c3;
      try {
        c4 = 2;
        if (0 === c1) {
          if (arg0 === 1) {
            c4 = 3;
            throw value;
          } else if (arg0 === 2) {
            c4 = 3;
            const obj3 = { value, done: true };
            return obj3;
          } else {
            const tmp37 = closure_6;
            if (tmp37) {
              closure_8(true);
              c3 = 1;
              const tmp12 = closure_5;
              if (tmp12) {
                const ParentalControlledSpendingLimit2 = tmp(formatted[4]).ParentalControlledSpendingLimit;
                c1 = 2;
                c4 = 1;
                const obj4 = { value: ParentalControlledSpendingLimit2.updateControlledSetting(tmp, null), done: false };
                return obj4;
              } else if (null != pendingCapAmount) {
                const ParentalControlledSpendingLimit = tmp(formatted[4]).ParentalControlledSpendingLimit;
                const obj5 = { amount: tmp13, currency: formatted };
                c1 = 3;
                c4 = 1;
                const obj6 = { value: ParentalControlledSpendingLimit.updateControlledSetting(tmp, obj5), done: false };
                return obj6;
              }
            }
            c4 = 3;
            return { value: "IconComponent", done: "IconComponent" };
          }
        } else if (1 === c1) {
          c3 = 0;
          closure_128_8(false);
          throw formatted;
        } else if (2 === c1) {
          if (arg0 === 1) {
            c4 = 3;
            throw value;
          } else if (arg0 === 2) {
            c3 = 0;
            closure_128_8(false);
            c4 = 3;
            const obj7 = { value, done: true };
            return obj7;
          }
        } else if (arg0 === 1) {
          c4 = 3;
          throw value;
        } else if (arg0 === 2) {
          c3 = 0;
          closure_128_8(false);
          c4 = 3;
          const obj = { value, done: true };
          return obj;
        }
        c3 = 0;
        closure_128_8(false);
      } catch (tmp24) {
        formatted = tmp24;
        if (0 === c3) {
          c4 = 3;
          throw tmp24;
        } else {
          c1 = 1;
        }
      }
    }
  }), items3);
  if (tmp31) {
    tmp31 = stateFromStores1 > 0;
  }
  if (tmp31) {
    tmp31 = null != pendingCapAmount;
  }
  if (tmp31) {
    tmp31 = pendingCapAmount <= stateFromStores1;
  }
  return obj4;
}
