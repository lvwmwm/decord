// Module ID: 14852
// Function ID: 14853
// Name: useOrbCheckoutOrder
// Dependencies: [5, 32, 19, 5988, 1082, 6036, 10556, 5054, 5917, 2]
// Exports: useOrbCheckoutOrder

// Module 14852 (useOrbCheckoutOrder)
import Constants from "Constants" /* 1082 */;
import PaymentConstants from "PaymentConstants" /* 5988 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import _slicedToArray_mod from "_slicedToArray" /* 32 */;
import react_mod from "react" /* 19 */;
import size from "module_2" /* 2 */;

let c4, c5;

let _slicedToArray = _slicedToArray_mod;
let react = react_mod;
const ItemPurchaseType = PaymentConstants.ItemPurchaseType;
const PaymentGateways = Constants.PaymentGateways;
let result = size.fileFinishedImporting("modules/virtual_currency/checkout/native/useOrbCheckoutOrder.tsx");

export function useOrbCheckoutOrder(skuId) {
  let c2;
  let closure_1;
  let closure_3;
  let closure_5;
  let createOrderError;
  let order;
  let ref;
  let tmp4;
  skuId = skuId.skuId;
  closure_1 = undefined;
  c2 = undefined;
  closure_3 = undefined;
  _slicedToArray = undefined;
  react = undefined;
  [order, closure_1] = react.useState(null);
  const tmp3 = _slicedToArray(react.useState(true), 2);
  [tmp4, c2] = tmp3;
  [createOrderError, closure_3] = react.useState(null);
  _slicedToArray = react.useRef(false);
  react = react.useRef(null);
  let closure_6 = react.useRef(false);
  let closure_7 = react.useRef(false);
  const onSignFailure = react.useCallback((current) => {
    closure_5.current = current;
    closure_1(current);
  }, []);
  let items = [skuId, onSignFailure];
  const markCheckoutSucceeded = react.useCallback(() => {
    closure_6.current = true;
  }, []);
  const effect = react.useEffect(() => {
    function createOrbOrder() {
      return obj(...arguments);
    }
    let obj = function _createOrbOrder() {
      let constants;
      let constants2;
      obj = _asyncToGenerator(async function(arg0, value) {
        let closure_0;
        let closure_2;
        let items;
        let obj11;
        let obj9;
        if (c5 === 2) {
          c5 = 3;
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
            let order;
            c5 = 2;
            if (0 === c4) {
              if (arg0 === 1) {
                c5 = 3;
                throw value;
              } else if (arg0 === 2) {
                c5 = 3;
                const obj3 = { value, done: true };
                return obj3;
              } else {
                closure_1 = tmp;
                order = undefined;
                c3 = 2;
                const obj4 = { orderLineItems: items, paymentGateway: constants2.VIRTUAL_CURRENCY, isGift: false };
                const obj6 = { sku_id: order, quantity: 1, purchase_type: constants.ONE_TIME };
                items = [obj6];
                c4 = 3;
                c5 = 1;
                const obj7 = { value: obj11.createOrder(obj4), done: false };
                obj11 = closure_2_0(closure_2_2[5]);
                return obj7;
              }
            } else if (1 === c4) {
              c3 = 0;
              tmp59(false);
              throw tmp59;
            } else {
              if (2 === c4) {
                let tmp49;
                c3 = 1;
                closure_1 = tmp59;
                const obj5 = closure_2_0(closure_2_2[7]);
                if (!obj5.isExpectedHttpClientError(closure_1)) {
                  let error;
                  const _Error = Error;
                  const captureBillingException = closure_2_0(closure_2_2[7]).captureBillingException;
                  const tmp29 = closure_2_0(closure_2_2[7]);
                  if (closure_1 instanceof Error) {
                    error = closure_1;
                  } else {
                    const _Error2 = Error;
                    const _String = String;
                    const self = this;
                    const self2 = this;
                    error = new Error(String(closure_1));
                  }
                  const obj8 = { tags: { source: "create_order" }, extra: obj9 };
                  obj9 = { skuId: order, paymentGateway: String(constants2.VIRTUAL_CURRENCY) };
                  const _String2 = String;
                  const result = captureBillingException(error, obj8);
                }
                const tmp40 = c3;
                if (closure_1 instanceof closure_2_1(closure_2_2[8])) {
                  tmp49 = closure_1;
                } else {
                  const self3 = this;
                  const self4 = this;
                  tmp49 = new closure_2_1(closure_2_2[8])(closure_1);
                }
                tmp40(tmp49);
              } else if (arg0 === 1) {
                c5 = 3;
                throw value;
              } else if (arg0 === 2) {
                c3 = 0;
                tmp59(false);
                c5 = 3;
                const obj10 = { value, done: true };
                return obj10;
              } else {
                order = value;
                if (ref.current) {
                  const obj12 = { checkoutSucceeded: false, order };
                  obj = closure_2_0(closure_2_2[6]);
                  obj.discardDraftOrder(obj12);
                  c3 = 0;
                  tmp59(false);
                  c5 = 3;
                  const obj13 = { value: undefined, done: true };
                  return obj13;
                } else {
                  closure_1_8(order);
                  c3 = 1;
                }
              }
              c3 = 0;
              tmp59(false);
              c5 = 3;
              return { value: "IconComponent", done: "IconComponent" };
            }
          } catch (tmp59) {
            if (0 === c3) {
              c5 = 3;
              throw tmp59;
            } else if (1 === tmp61) {
              c4 = 1;
            } else {
              c4 = 2;
            }
          }
        }
      });
      return obj(...arguments);
    };
    if (!ref.current) {
      tmp.current = true;
      createOrbOrder();
    }
  }, items);
  const effect1 = react.useEffect(() => {
    let ref2;
    closure_7.current = false;
    return () => {
      closure_1_7.current = true;
      const obj = skuId(c2[6]);
      const obj2 = { checkoutSucceeded: ref2.current, order: ref.current };
      obj.discardDraftOrder(obj2);
    };
  }, []);
  return { order, isCreatingOrder, createOrderError, onSignFailure, markCheckoutSucceeded };
}
