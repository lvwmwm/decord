// Module ID: 14847
// Function ID: 14848
// Name: OrbCheckoutModalContext
// Dependencies: [19, 6027, 21, 1271, 14848, 6034, 7759, 2]
// Exports: OrbCheckoutModalContextProvider, useOrbCheckoutModalContext, useOrbCheckoutModalContextProvider

// Module 14847 (OrbCheckoutModalContext)
import Fragment from "Fragment" /* 21 */;
import OrderConstraintUtils from "OrderConstraintUtils" /* 6034 */;
import OrbCheckoutUtils from "OrbCheckoutUtils" /* 7759 */;
import OrbCheckoutHooks from "OrbCheckoutHooks" /* 14848 */;
import react from "react" /* 19 */;
import OrderRecord from "OrderRecord" /* 6027 */;
import v1_mod from "v1" /* 1271 */;
import size from "module_2" /* 2 */;

let c2;
let c3;
let v1;
({ useContext: c2, useMemo: c3 } = react);
const createContext = react.createContext;
const jsx = Fragment.jsx;
let obj = {
  skuId: "123",
  skuProductLine: null,
  skuApplicationId: "isArray",
  loadId: v1.v4(),
  analyticsLocations: [],
  analyticsSourceLocation: null,
  isRedeeming: null,
  isCreatingOrder: null,
  orbRedemptionError: null,
  orbCheckoutErrorMessage: null,
  blockingConstraintReasonCode: "radiogroup",
  orbProductContext: null,
  orbChargeAmount: "handled",
  onRedeemVirtualCurrency() {

  }
};
v1 = v1_mod;
let closure_6 = createContext(obj);
const result = size.fileFinishedImporting("modules/virtual_currency/checkout/OrbCheckoutModalContext.tsx");

export function useOrbCheckoutModalContextProvider(arg0) {
  let loadId;
  let onCheckoutSuccess;
  let onSignFailure;
  let order;
  let skuApplicationId;
  let skuId;
  let skuProductLine;
  ({ skuId, loadId } = arg0);
  ({ onCheckoutSuccess, onSignFailure, order } = arg0);
  const obj = OrbCheckoutHooks;
  const orbProductContext = obj.useOrbProductContext({ skuId, shouldCaptureExceptions: true });
  ({ skuProductLine, skuApplicationId } = orbProductContext);
  const obj2 = OrbCheckoutHooks;
  const orbCheckoutRedemption = obj2.useOrbCheckoutRedemption({ skuId, loadId, onCheckoutSuccess, onSignFailure, order });
  return { skuId, skuProductLine, skuApplicationId, loadId, onRedeemVirtualCurrency: orbCheckoutRedemption.onRedeemVirtualCurrency, isRedeeming: orbCheckoutRedemption.isRedeeming, orbRedemptionError: orbCheckoutRedemption.orbRedemptionError };
}
export function OrbCheckoutModalContextProvider(skuId) {
  let isRedeeming;
  let onCheckoutSuccess;
  let onRedeemVirtualCurrency;
  let onSignFailure;
  let orbRedemptionError;
  let skuApplicationId;
  let skuProductLine;
  skuId = skuId.skuId;
  const loadId = skuId.loadId;
  const analyticsSourceLocation = skuId.analyticsSourceLocation;
  const analyticsLocations = skuId.analyticsLocations;
  const order = skuId.order;
  let flag = skuId.isCreatingOrder;
  ({ onCheckoutSuccess, onSignFailure } = skuId);
  if (flag === undefined) {
    flag = false;
  }
  let createOrderError = skuId.createOrderError;
  if (createOrderError === undefined) {
    createOrderError = null;
  }
  onRedeemVirtualCurrency = undefined;
  isRedeeming = undefined;
  orbRedemptionError = undefined;
  skuProductLine = undefined;
  skuApplicationId = undefined;
  let total;
  let blockingConstraintReasonCode;
  let orbCheckoutErrorMessage;
  const children = skuId.children;
  let obj = skuId(loadId[4]);
  let orbProductContext = obj.useOrbProductContext({ skuId, shouldCaptureExceptions: true });
  ({ skuProductLine, skuApplicationId } = orbProductContext);
  let obj2 = skuId(loadId[4]);
  const orbCheckoutRedemption = obj2.useOrbCheckoutRedemption({ skuId, loadId, onCheckoutSuccess, onSignFailure, order });
  ({ onRedeemVirtualCurrency, isRedeeming, orbRedemptionError } = orbCheckoutRedemption);
  let items = [order];
  const obj3 = analyticsLocations(() => {
    let fromServer = null;
    if (null != order) {
      fromServer = OrderRecord.createFromServer(tmp);
    }
    return fromServer;
  }, items);
  let invoicePreview = null;
  if (null != obj3) {
    invoicePreview = obj3.getInvoicePreview();
  }
  const items1 = [invoicePreview, skuId];
  const tmp4Result = analyticsLocations(() => {
    let orbPriceAmount = null;
    const obj = invoicePreview;
    if (null != invoicePreview) {
      orbPriceAmount = obj.getInvoicePreviewLineItemUnitPriceForSku(skuId);
    }
    return { orbPriceAmount };
  }, items1);
  orbProductContext = tmp4Result;
  total = null;
  if (null != invoicePreview) {
    total = invoicePreview.total;
  }
  const items2 = [obj3];
  const tmp4Result3 = analyticsLocations(() => {
    blockingConstraintReasonCode = null;
    const obj = obj3;
    if (null != obj3) {
      blockingConstraintReasonCode = obj.getBlockingConstraintReasonCode();
    }
    return blockingConstraintReasonCode;
  }, items2);
  blockingConstraintReasonCode = tmp4Result3;
  const items3 = [orbRedemptionError, createOrderError, tmp4Result3];
  const tmp4Result4 = analyticsLocations(() => {
    let tmp = createOrderError;
    if (createOrderError == null) {
      tmp = orbRedemptionError;
    }
    if (null == tmp) {
      let orbConstraintMessage;
      if (null != blockingConstraintReasonCode) {
        const obj2 = OrderConstraintUtils;
        orbConstraintMessage = obj2.getOrbConstraintMessage(tmp2);
      }
      return orbConstraintMessage;
    }
    const obj = OrbCheckoutUtils;
    orbConstraintMessage = obj.resolveOrbCheckoutErrorMessage(tmp, blockingConstraintReasonCode);
  }, items3);
  orbCheckoutErrorMessage = tmp4Result4;
  const items4 = [skuId, skuProductLine, skuApplicationId, loadId, analyticsLocations, analyticsSourceLocation, tmp4Result, total, onRedeemVirtualCurrency, isRedeeming, flag, orbRedemptionError, tmp4Result4, tmp4Result3];
  const obj4 = {
    value: analyticsLocations(() => {
      let items;
      const obj = { skuId, skuProductLine, skuApplicationId, loadId, analyticsLocations: items, analyticsSourceLocation, orbProductContext, orbChargeAmount: total, onRedeemVirtualCurrency, isRedeeming, isCreatingOrder: flag, orbRedemptionError, orbCheckoutErrorMessage, blockingConstraintReasonCode };
      items = analyticsLocations;
      if (analyticsLocations == null) {
        items = [];
      }
      return obj;
    }, items4),
    children
  };
  return flag(createOrderError.Provider, obj4);
}
export function useOrbCheckoutModalContext() {
  return React2(closure_6);
}
