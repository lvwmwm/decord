// Module ID: 9554
// Function ID: 9555
// Name: VirtualCurrencyActionCreators
// Dependencies: [5, 1071, 572, 1287, 5915, 2]
// Exports: dispatchVirtualCurrencyRedeemSuccess, fetchVirtualCurrencyBalance, fetchVirtualCurrencyTotalRedeemed, setBalancePillOverlay

// Module 9554 (VirtualCurrencyActionCreators)
import DispatcherDefault from "Dispatcher" /* 572 */;
import Constants from "Constants" /* 1071 */;
import HTTPUtils from "HTTPUtils" /* 1287 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import size from "module_2" /* 2 */;

let obj = function _fetchVirtualCurrencyBalance() {
  let constants;
  obj = _asyncToGenerator(async function() {
    let billingError;
    let c3;
    let c4;
    let c5;
    let closure_1;
    let closure_0 = tmp4;
    const obj10 = DispatcherDefault;
    obj10.dispatch({ type: "VIRTUAL_CURRENCY_BALANCE_FETCH" });
    const HTTP = HTTPUtils.HTTP;
    const obj4 = { url: constants.VIRTUAL_CURRENCY_USER_BALANCE, rejectWithError: false };
    await HTTP.get(obj4);
    let closure_3 = closure_2;
    if (closure_3 instanceof closure_129_0(closure_129_2[4]).BillingError) {
      billingError = closure_3;
    } else {
      const self = this;
      const self2 = this;
      billingError = new closure_129_0(closure_129_2[4]).BillingError(closure_3);
    }
    const obj7 = { type: "VIRTUAL_CURRENCY_BALANCE_FETCH_FAIL", error: billingError };
    const obj5 = closure_129_1(closure_129_2[2]);
    obj5.dispatch(obj7);
    closure_0 = await "IconComponent";
    const balance = closure_0.body.balance;
    const obj9 = { type: "VIRTUAL_CURRENCY_BALANCE_FETCH_SUCCESS", balance };
    obj = closure_129_1(closure_129_2[2]);
    obj.dispatch(obj9);
    return closure_0.body;
  });
  return obj(...arguments);
};
obj = function _fetchVirtualCurrencyTotalRedeemed() {
  let constants;
  obj = _asyncToGenerator(async function() {
    let billingError;
    let c3;
    let c4;
    let c5;
    let closure_1;
    let closure_0 = tmp4;
    const obj10 = DispatcherDefault;
    obj10.dispatch({ type: "VIRTUAL_CURRENCY_TOTAL_REDEEMED_FETCH" });
    const HTTP = HTTPUtils.HTTP;
    const obj4 = { url: constants.VIRTUAL_CURRENCY_USER_TOTAL_REDEEMED, rejectWithError: false };
    await HTTP.get(obj4);
    let closure_3 = closure_2;
    if (closure_3 instanceof closure_129_0(closure_129_2[4]).BillingError) {
      billingError = closure_3;
    } else {
      const self = this;
      const self2 = this;
      billingError = new closure_129_0(closure_129_2[4]).BillingError(closure_3);
    }
    const obj7 = { type: "VIRTUAL_CURRENCY_TOTAL_REDEEMED_FETCH_FAIL", error: billingError };
    const obj5 = closure_129_1(closure_129_2[2]);
    obj5.dispatch(obj7);
    closure_0 = await "IconComponent";
    const total_redeemed = closure_0.body.total_redeemed;
    const obj9 = { type: "VIRTUAL_CURRENCY_TOTAL_REDEEMED_FETCH_SUCCESS", totalRedeemed: total_redeemed };
    obj = closure_129_1(closure_129_2[2]);
    obj.dispatch(obj9);
    return closure_0.body;
  });
  return obj(...arguments);
};
const Endpoints = Constants.Endpoints;
const result = size.fileFinishedImporting("modules/virtual_currency/VirtualCurrencyActionCreators.tsx");

export function fetchVirtualCurrencyBalance() {
  return obj(...arguments);
}
export function fetchVirtualCurrencyTotalRedeemed() {
  return obj(...arguments);
}
export function dispatchVirtualCurrencyRedeemSuccess(arg0) {
  let entitlements;
  let skuId;
  ({ skuId, entitlements } = arg0);
  obj = DispatcherDefault;
  obj.dispatch({ type: "VIRTUAL_CURRENCY_REDEEM_SUCCESS", skuId, entitlements });
}
export function setBalancePillOverlay(balancePillOverlay) {
  obj = DispatcherDefault;
  const obj2 = { type: "VIRTUAL_CURRENCY_SET_BALANCE_PILL_OVERLAY", balancePillOverlay };
  return obj.dispatch(obj2);
}
