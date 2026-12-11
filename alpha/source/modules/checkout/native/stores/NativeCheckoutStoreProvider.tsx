// Module ID: 10555
// Function ID: 10556
// Name: NativeCheckoutStoreProvider
// Dependencies: [5, 32, 19, 17, 6026, 1071, 5988, 1082, 21, 5242, 6718, 10125, 572, 6036, 6039, 6701, 1271, 1244, 5771, 10300, 1258, 10556, 2]
// Exports: default

// Module 10555 (NativeCheckoutStoreProvider)
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;
import Constants from "Constants" /* 1071 */;
import Constants2 from "Constants" /* 1082 */;
import SentryUtilsDefault from "SentryUtils" /* 1244 */;
import AnalyticsUtilsDefault from "AnalyticsUtils" /* 1258 */;
import v1 from "v1" /* 1271 */;
import PaymentConstants from "PaymentConstants" /* 5988 */;
import PaymentFlowStartedTriggerPoint from "PaymentFlowStartedTriggerPoint" /* 10300 */;
import OrderUtils from "OrderUtils" /* 10556 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import NativeCheckoutStore from "NativeCheckoutStore" /* 6026 */;
import createStyles from "createStyles" /* 5242 */;
import size from "module_2" /* 2 */;

let c4, c5, redux;

let c9;
let metroImportAll;
let metroImportDefault;
function NativeCheckoutStoreProvider(children) {
  let analyticsFields;
  let checkoutInitParameters;
  let closure_7;
  let initialSubscriptionFacet;
  let initial_step;
  let onOrderRetryCancellation;
  let order;
  let orderRequired;
  ({ checkoutInitParameters: require, order } = children);
  ({ paymentGateway: dependencyMap, orderRequired: _asyncToGenerator, onOrderRetryCancellation: _slicedToArray, initialSubscriptionFacet: react, checkoutAnalyticsFields: View, analyticsInitialStep: closure_7 } = children);
  children = children.children;
  const contextMetadata = order(6718)(() => {
    let id;
    if (order != null) {
      id = order.id;
    }
    if (id == null) {
      const obj = v1;
      id = obj.v4();
    }
    const obj2 = SentryUtilsDefault;
    const obj3 = { message: "Checkout session ID: " + id };
    obj2.addBreadcrumb(obj3);
    const obj4 = { loadId: id, startTime: Date.now() };
    return obj4;
  });
  redux = order(6718)(() => {
    const obj = { load_id: contextMetadata.loadId, payment_gateway };
    const merged = Object.assign(View);
    return obj;
  });
  const value = _slicedToArray(react.useState(() => {
    const obj = { order, checkoutInitParameters: require, contextMetadata, analyticsFields, paymentGateway, orderRequired: _asyncToGenerator, onOrderRetryCancellation: _slicedToArray, initialSubscriptionFacet: react };
    return metroImportDefault(obj);
  }), 1)[0];
  const tmp2 = order(5771)(() => {
    if (null != View) {
      let obj = PaymentFlowStartedTriggerPoint;
      const result = obj.trackPaymentFlowStartedAnalyticsAndCTP(analyticsFields);
      const obj2 = { initial_step };
      const track = AnalyticsUtilsDefault.track;
      const PAYMENT_FLOW_LOADED = AnalyticEvents.PAYMENT_FLOW_LOADED;
      AnalyticsUtilsDefault;
      const merged = Object.assign(analyticsFields);
      track(PAYMENT_FLOW_LOADED, obj2);
      return () => {
        let checkoutSucceeded;
        let purchaseInFlight;
        state = state.getState();
        ({ checkoutSucceeded, purchaseInFlight } = state);
        if (!checkoutSucceeded) {
          checkoutSucceeded = state.checkoutFailed;
        }
        if (!checkoutSucceeded) {
          checkoutSucceeded = purchaseInFlight;
        }
        if (!checkoutSucceeded) {
          const obj = order(dependencyMap[20]);
          obj.track(first.PAYMENT_FLOW_CANCELED, analyticsFields);
        }
      };
    }
  });
  const ref = react.useRef(null != order);
  const items = [order, value];
  const effect = react.useEffect(() => {
    let current = ref.current;
    const tmp = ref;
    if (!current) {
      current = null == order;
    }
    if (!current) {
      const state = first.getState();
      state.setOrder(order);
      tmp.current = true;
    }
  }, items);
  const items1 = [value];
  const effect1 = react.useEffect(() => () => {
    let obj5;
    state = state.getState();
    const orderRecord = state.orderRecord;
    if (null != orderRecord) {
      const obj2 = { checkoutSucceeded: tmp2, order: obj5 };
      obj5 = { id: null, status: null };
      ({ id: obj3.id, status: obj3.status } = orderRecord);
      const obj = OrderUtils;
      obj.discardDraftOrder(obj2);
    }
  }, items1);
  return <contextMetadata value={value}><redux.Provider value={value}>{children}</redux.Provider></contextMetadata>;
}
const View = react_native.View;
({ createNativeStore: metroImportDefault, NativeCheckoutStoreContext: metroImportAll, NativeCheckoutStoreContextOrNull: c9 } = NativeCheckoutStore);
const AnalyticEvents = Constants.AnalyticEvents;
const ItemPurchaseType = PaymentConstants.ItemPurchaseType;
const PaymentGateways = Constants2.PaymentGateways;
const jsx = Fragment.jsx;
let closure_14 = createStyles.createStyles({ loadingSpinnerContainer: { display: "flex", alignItems: "center", justifyContent: "center", height: "100%" } });
let result = size.fileFinishedImporting("modules/checkout/native/stores/NativeCheckoutStoreProvider.tsx");

export default function NativeCheckoutStoreProviderWrapper(isGift) {
  let analyticsInitialStep;
  let c9;
  let checkoutAnalyticsFields;
  let children;
  let initialExternalGatewayFacet;
  let obj4;
  let orderRequired;
  let paymentGateway;
  let skuIds;
  let tmp20;
  let tmp7;
  ({ skuIds, paymentGateway } = isGift);
  isGift = isGift.isGift;
  const onOrderCreated = isGift.onOrderCreated;
  const activeSubscription = isGift.activeSubscription;
  const defaultPlans = isGift.defaultPlans;
  const onOrderRetryCancellation = isGift.onOrderRetryCancellation;
  const initialSubscriptionFacet = isGift.initialSubscriptionFacet;
  let flag = isGift.headless;
  ({ orderRequired, children, initialExternalGatewayFacet } = isGift);
  if (flag === undefined) {
    flag = false;
  }
  c9 = undefined;
  let sku_id;
  let mobileStoreFront;
  let callback;
  let callback2;
  const tmp2 = onOrderCreated;
  ({ checkoutAnalyticsFields, analyticsInitialStep } = isGift);
  let tmp = isGift;
  const tmp3 = isGift(onOrderCreated[10])(orderRequired);
  let closure_7 = tmp3;
  const tmp4 = isGift(onOrderCreated[10])(initialExternalGatewayFacet);
  let closure_8 = tmp4;
  let obj = onOrderRetryCancellation;
  const tmp5 = callback();
  [tmp7, c9] = defaultPlans(onOrderRetryCancellation.useState(null), 2);
  const tmp6 = defaultPlans(onOrderRetryCancellation.useState(null), 2);
  const tmp8 = defaultPlans(onOrderRetryCancellation.useState(tmp3), 2);
  let closure_10 = tmp8[1];
  const first = tmp8[0];
  const ref = onOrderRetryCancellation.useRef(false);
  let first1 = null;
  let tmp10 = isGift(onOrderCreated[10]);
  if (skuIds.length > 0) {
    first1 = skuIds[0];
  }
  const tmp10Result = tmp10(first1);
  sku_id = tmp10Result;
  if (null == tmp10Result) {
    if (null == defaultPlans) {
      if (tmp3) {
        const _Error = Error;
        throw Error("SkuIDs needs to a specified!");
      }
    }
  }
  const tmpResult = tmp(tmp2[11]);
  mobileStoreFront = tmpResult.useMobileStoreFront();
  const effect = obj.useEffect(() => {
    let obj = isGift(onOrderCreated[12]);
    obj.dispatch({ type: "IAP_CHECKOUT_START" });
    return () => {
      const obj = isGift(onOrderCreated[12]);
      obj.dispatch({ type: "IAP_CHECKOUT_END" });
    };
  }, []);
  const useCallback = obj.useCallback;
  activeSubscription(function*(arg0, value) {
    let c0;
    let c1;
    let closure_1;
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
      try {
        let orderLineItems;
        let tmp;
        let closure_2;
        c4 = 2;
        if (0 === c3) {
          if (arg0 === 1) {
            c4 = 3;
            throw value;
          } else if (arg0 === 2) {
            c4 = 3;
            const obj3 = { value, done: true };
            return obj3;
          } else {
            orderLineItems = undefined;
            tmp = undefined;
            ({ orderLineItems: c0, subscriptionFacet: c1 } = paymentGateway);
            closure_2 = undefined;
            c3 = 1;
            c4 = 1;
            return { value: "format", done: null };
          }
        } else if (1 === c3) {
          if (arg0 === 1) {
            c4 = 3;
            throw value;
          } else if (arg0 === 2) {
            c4 = 3;
            const obj4 = { value, done: true };
            return obj4;
          } else {
            let country;
            const obj5 = { orderLineItems, paymentGateway, isGift: tmp, subscriptionFacet: tmp, externalGatewayFacet, countryCode: country };
            const createOrder = paymentGateway(onOrderCreated[13]).createOrder;
            const tmp30 = paymentGateway(onOrderCreated[13]);
            if (country != null) {
              country = country.country;
            }
            c3 = 2;
            c4 = 1;
            const obj6 = { value: createOrder(obj5), done: false };
            return obj6;
          }
        } else if (arg0 === 1) {
          c4 = 3;
          throw value;
        } else if (arg0 === 2) {
          c4 = 3;
          const obj = { value, done: true };
          return obj;
        } else {
          closure_2 = value;
          closure_1_9(closure_2);
          if (null != closure_2) {
            closure_2(closure_2);
          }
          closure_1_10(false);
          c4 = 3;
          return { value: "IconComponent", done: "IconComponent" };
        }
      } catch (tmp22) {
        c4 = 3;
        throw tmp22;
      }
    }
  });
  let items = [paymentGateway, onOrderCreated, isGift, mobileStoreFront, tmp4];
  callback = useCallback(function() {
    return closure_0(...arguments);
  }, items);
  const useCallback2 = obj.useCallback;
  let closure_0 = activeSubscription(function*(arg0, value) {
    closure_0 = arg0;
    if (c5 === 2) {
      c5 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp3 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj3 = { value, done: true };
        return obj3;
      } else {
        return { value: "IconComponent", done: "IconComponent" };
      }
    } else {
      let c3;
      try {
        c5 = 2;
        if (0 === c4) {
          if (arg0 === 1) {
            c5 = 3;
            throw value;
          } else if (arg0 === 2) {
            c5 = 3;
            const obj4 = { value, done: true };
            return obj4;
          } else {
            let closure_2 = tmp;
            let closure_1 = tmp4;
            c3 = 1;
            c4 = 2;
            c5 = 1;
            const obj5 = { value: callback(closure_0), done: false };
            return obj5;
          }
        } else {
          if (1 === c4) {
            c3 = 0;
            const obj2 = closure_0(onOrderCreated[14]);
            const result = obj2.showCheckoutOrderErrorModal(() => closure_2_14(closure_1_0), () => {
              closure_1_10(false);
              closure_1_5();
            });
          } else if (arg0 === 1) {
            c5 = 3;
            throw value;
          } else if (arg0 === 2) {
            c3 = 0;
            c5 = 3;
            const obj = { value, done: true };
            return obj;
          } else {
            c3 = 0;
          }
          c5 = 3;
          return { value: "IconComponent", done: "IconComponent" };
        }
      } catch (tmp12) {
        if (0 === c3) {
          c5 = 3;
          throw tmp12;
        } else {
          c4 = 1;
        }
      }
    }
  });
  let items1 = [callback, onOrderRetryCancellation];
  callback2 = useCallback2(function() {
    return closure_0(...arguments);
  }, items1);
  const items2 = [tmp10Result, tmp3, callback2, defaultPlans, mobileStoreFront, paymentGateway, activeSubscription, initialSubscriptionFacet];
  const effect1 = obj.useEffect(() => {
    let constants;
    let obj3;
    if (!ref.current) {
      if (null != mobileStoreFront) {
        const tmp7 = closure_7;
        if (tmp7) {
          if (null != sku_id) {
            let tmp10;
            const items = [];
            const arr2 = defaultPlans;
            if (null != defaultPlans) {
              if (null != mobileStoreFront) {
                const push = items.push;
                const items1 = [];
                HermesBuiltin.arraySpread(items1, arr2.map((skuId) => ({ sku_id: skuId.skuId, subscription_plan_id: skuId.subscriptionPlanId, quantity: skuId.quantity, purchase_type: constants.SUBSCRIPTION })), 0);
                HermesBuiltin.apply(push, items1, items);
                const obj2 = { subscription_preview: obj3 };
                obj3 = { currency: null, country_code: null };
                ({ currency: obj4.currency, country: obj4.country_code } = mobileStoreFront);
                if (null != activeSubscription) {
                  obj2.subscription_id = activeSubscription.id;
                }
                tmp10 = obj2;
                const tmp14 = null != initialSubscriptionFacet && null != initialSubscriptionFacet.subscription_preview.subscription_trial_id;
                if (tmp14) {
                  obj2.subscription_preview.subscription_trial_id = initialSubscriptionFacet.subscription_preview.subscription_trial_id;
                  tmp10 = obj2;
                }
              }
            } else if (null != sku_id) {
              const obj = { sku_id, quantity: 1, purchase_type: ItemPurchaseType.ONE_TIME };
              items.push(obj);
            }
            tmp2.current = true;
            const obj7 = { orderLineItems: items, subscriptionFacet: tmp10 };
            callback2(obj7);
          }
        }
      }
    }
  }, items2);
  if (first) {
    let tmp21 = null;
    if (!flag) {
      const tmp22 = mobileStoreFront;
      let obj2 = { style: tmp5.loadingSpinnerContainer, children: mobileStoreFront(paymentGateway(tmp2[15]).ActivityIndicator, { animating: true, size: "large" }) };
      tmp21 = mobileStoreFront(initialSubscriptionFacet, obj2);
    }
    tmp20 = tmp21;
  } else {
    let obj3 = { checkoutInitParameters: obj4, order: tmp7, paymentGateway, onOrderRetryCancellation, orderRequired: tmp3, initialSubscriptionFacet, checkoutAnalyticsFields, analyticsInitialStep, children };
    obj4 = { skuIds, isGift, activeSubscription, referralTrialOfferId: null };
    tmp20 = mobileStoreFront(callback2, obj3);
  }
  return tmp20;
};
