// Module ID: 9556
// Function ID: 9557
// Name: useRedeemVirtualCurrency
// Dependencies: [5, 32, 19, 9557, 6037, 9554, 1113, 2]
// Exports: useRedeemVirtualCurrency

// Module 9556 (useRedeemVirtualCurrency)
import intl3 from "intl" /* 1113 */;
import _asyncToGenerator_mod from "_asyncToGenerator" /* 5 */;
import _slicedToArray_mod from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, closure_2, closure_3, sku, v0, v3;

let closure_4;
let hasOwnProperty;
let metroRequire;
let _asyncToGenerator = _asyncToGenerator_mod;
let _slicedToArray = _slicedToArray_mod;
({ useState: closure_4, useEffect: hasOwnProperty, useCallback: metroRequire } = react);
let result = size.fileFinishedImporting("modules/virtual_currency/hooks/useRedeemVirtualCurrency.tsx");

export function useRedeemVirtualCurrency(arg0) {
  let c0;
  let entitlements;
  let isSubmitting;
  let tmp2;
  let obj = arg0;
  if (arg0 === undefined) {
    obj = {};
  }
  _require = undefined;
  entitlements = undefined;
  _asyncToGenerator = undefined;
  _slicedToArray = undefined;
  let error;
  let signOrder;
  let _reportError;
  let onSetIsSubmitting;
  let closure_8;
  const tmp = _slicedToArray(error(""), 2);
  [tmp2, c0] = tmp;
  [entitlements, _asyncToGenerator] = error([]);
  [isSubmitting, _slicedToArray] = error(false);
  let order = obj.order;
  if (order == null) {
    order = null;
  }
  const onSignFailure = obj.onSignFailure;
  let obj2 = require("useOrderSigning");
  const orderSigning = obj2.useOrderSigning({ order, errorSource: "orb_redeem_orders_api", onSignFailure });
  error = orderSigning.error;
  signOrder = orderSigning.signOrder;
  _reportError = orderSigning.reportError;
  onSetIsSubmitting = obj.onSetIsSubmitting;
  const items = [onSetIsSubmitting];
  const tmp9 = _reportError((arg0) => {
    closure_3(arg0);
    if (null != onSetIsSubmitting) {
      onSetIsSubmitting(arg0);
    }
  }, items);
  closure_8 = tmp9;
  const _undefined = _asyncToGenerator(async (skuId, loadId, arg2) => {
    let closure_5;
    closure_2 = arg2;
    let c7 = 0;
    let c8 = 0;
    let c6 = 0;
    return (async function(arg0, value, arg2) {
      let obj5;
      let obj6;
      if (v3 === 2) {
        v3 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp3 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          return { value, done: true };
        } else {
          return { value: "IconComponent", done: "IconComponent" };
        }
      } else {
        try {
          v3 = 2;
          if (0 === c7) {
            if (arg0 === 1) {
              v3 = 3;
              throw value;
            } else if (arg0 === 2) {
              v3 = 3;
              return { value, done: true };
            } else {
              closure_3 = undefined;
              entitlements = undefined;
              v3(true);
              const obj4 = { loadId, errorExtra: obj6 };
              c7 = 1;
              v3 = 1;
              obj6 = { skuId, loadId };
              const obj7 = { value: tmp52(obj4), done: false };
              return obj7;
            }
          } else {
            if (1 === c7) {
              if (arg0 === 1) {
                v3 = 3;
                throw value;
              } else if (arg0 === 2) {
                v3 = 3;
                return { value, done: true };
              } else {
                closure_3 = value;
                if ("signed" === closure_3.type) {
                  v0 = 2;
                  c7 = 4;
                  v3 = 1;
                  const obj9 = { value: obj5.fetchOrderEntitlementsWithRetry(closure_3.order.id), done: false };
                  obj5 = skuId(closure_2_1[4]);
                  return obj9;
                } else {
                  v3(false);
                }
              }
            } else if (2 === c7) {
              v0 = 0;
              v3(false);
              throw tmp52;
            } else {
              if (3 === c7) {
                v0 = 1;
                const obj10 = { skuId, loadId, orderId: closure_3.order.id };
                v0(tmp52, obj10);
              } else if (arg0 === 1) {
                v3 = 3;
                throw value;
              } else if (arg0 === 2) {
                v0 = 0;
                v3(false);
                v3 = 3;
                return { value, done: true };
              } else {
                entitlements = value;
                if (0 === entitlements.length) {
                  const self = this;
                  const self2 = this;
                  const orderProcessingPendingError = new skuId(closure_2_1[4]).OrderProcessingPendingError();
                  throw orderProcessingPendingError;
                } else {
                  closure_2(entitlements);
                  const obj12 = { skuId, entitlements };
                  const obj = skuId(closure_2_1[5]);
                  const result = obj.dispatchVirtualCurrencyRedeemSuccess(obj12);
                  if (closure_2 != null) {
                    tmp15(entitlements);
                  }
                  v0 = 1;
                }
              }
              v0 = 0;
              v3(false);
            }
            v3 = 3;
            return { value: "IconComponent", done: "IconComponent" };
          }
        } catch (tmp52) {
          if (0 === v0) {
            v3 = 3;
            throw tmp52;
          } else if (1 === tmp54) {
            c7 = 2;
          } else {
            c7 = 3;
          }
        }
      }
    })();
  });
  const items1 = [signOrder, _reportError, tmp9];
  const items2 = [entitlements, error];
  const redeemVirtualCurrency = _reportError(function() {
    return closure_0(...arguments);
  }, items1);
  signOrder(() => {
    let mapped1;
    if (null == error) {
      if (null != entitlements) {
        if (entitlements.length > 0) {
          const mapped = arr.map((sku) => {
            sku = sku.sku;
            let name;
            if (sku != null) {
              name = sku.name;
            }
            return name;
          });
          const intl2 = intl3.intl;
          const format = intl2.format;
          let str2 = "SKUs";
          const JxNFav = intl3.t.JxNFav;
          if (1 === mapped.length) {
            str2 = "SKU";
          }
          const joined = mapped.join(", ");
          let str4 = "IDs";
          if (1 === entitlements.length) {
            str4 = "ID";
          }
          const obj2 = { amountDescription: "1 orb", redeemedItemDescription: "" + str2 + ": " + joined + ". Entitlement " + str4 + ": " + mapped1.join(", ") };
          mapped1 = arr.map((id) => id.id);
          const _HermesInternal = HermesInternal;
          _undefined(format(JxNFav, obj2));
        }
      }
      _undefined("");
    } else {
      const intl = intl3.intl;
      const obj = { amount: "1 orb", errorMessage: tmp.message };
      _undefined(intl.format(intl3.t["7gHWrd"], obj));
    }
  }, items2);
  return { entitlements, error, isSubmitting, responseMessage, redeemVirtualCurrency };
}
