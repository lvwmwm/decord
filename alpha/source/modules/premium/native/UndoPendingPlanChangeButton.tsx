// Module ID: 10343
// Function ID: 10344
// Name: UndoPendingPlanChangeButton
// Dependencies: [32, 5, 19, 17, 1071, 21, 5242, 575, 10253, 1271, 10251, 5670, 1113, 5993, 5054, 10338, 5776, 2]
// Exports: default

// Module 10343 (UndoPendingPlanChangeButton)
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;
import nativeDefault from "native" /* 575 */;
import Constants from "Constants" /* 1071 */;
import v1 from "v1" /* 1271 */;
import BillingActionCreators from "BillingActionCreators" /* 10253 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import react from "react" /* 19 */;
import createStyles from "createStyles" /* 5242 */;
import size from "module_2" /* 2 */;

let c5, c6, closure_3;

let obj2;
let obj = function _undoPendingPlanChange() {
  obj = _asyncToGenerator(async (arg0, value) => {
    let intl;
    let intl2;
    let items;
    let obj13;
    let obj7;
    let closure_0 = arg0;
    if (c6 === 2) {
      c6 = 3;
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
      let c4;
      try {
        c6 = 2;
        if (0 === c5) {
          if (arg0 === 1) {
            c6 = 3;
            throw value;
          } else if (arg0 === 2) {
            c6 = 3;
            const obj4 = { value, done: true };
            return obj4;
          } else {
            let closure_2 = tmp;
            let closure_1 = tmp4;
            c4 = 1;
            const obj6 = { requestIdentifier: obj13.v4(), subscriptionId: null, items: items.map((planId) => ({ planId: planId.planId, quantity: planId.quantity })) };
            const modifyGenericSubscription = BillingActionCreators.modifyGenericSubscription;
            obj13 = v1;
            ({ id: obj12.subscriptionId, items } = closure_0);
            c5 = 3;
            c6 = 1;
            const obj8 = { value: modifyGenericSubscription(obj6), done: false };
            return obj8;
          }
        } else {
          if (1 === c5) {
            c4 = 0;
          } else {
            if (2 === c5) {
              c4 = 0;
              closure_0 = closure_3;
              const obj9 = { tags: { source: "acomUndoPendingPlanChangeFetchSubscriptions" } };
              const obj5 = closure_130_0(closure_130_2[14]);
              const result = obj5.captureBillingException(closure_0, obj9);
            } else if (3 === c5) {
              if (arg0 === 1) {
                c6 = 3;
                throw value;
              } else if (arg0 === 2) {
                c4 = 0;
                c6 = 3;
                const obj10 = { value, done: true };
                return obj10;
              } else {
                let isPaymentsBlocked = value.failureReason !== closure_130_0(closure_130_2[8]).SubscriptionPurchaseFailureReason.CANNOT_MAKE_REQUEST;
                if (!isPaymentsBlocked) {
                  const obj2 = closure_130_0(closure_130_2[10]);
                  isPaymentsBlocked = obj2.getIsPaymentsBlocked();
                }
                if (!isPaymentsBlocked) {
                  const obj11 = { title: intl.string(closure_130_0(closure_130_2[12]).t.zrhHH3), body: intl2.string(closure_130_0(closure_130_2[12]).t.PjfUXe), isDismissable: true };
                  const show = closure_130_1(closure_130_2[11]).show;
                  const tmp12 = closure_130_1(closure_130_2[11]);
                  intl = closure_130_0(closure_130_2[12]).intl;
                  intl2 = closure_130_0(closure_130_2[12]).intl;
                  show(obj11);
                }
                c4 = 0;
              }
            } else if (arg0 === 1) {
              c6 = 3;
              throw value;
            } else if (arg0 === 2) {
              c4 = 0;
              c6 = 3;
              obj = { value, done: true };
              return obj;
            } else {
              c4 = 0;
            }
            c6 = 3;
            return { value: "IconComponent", done: "IconComponent" };
          }
          c4 = 2;
          c5 = 4;
          c6 = 1;
          const obj21 = { value: obj7.fetchSubscriptions(), done: false };
          obj7 = closure_130_0(closure_130_2[13]);
          return obj21;
        }
      } catch (tmp33) {
        closure_3 = tmp33;
        if (0 === c4) {
          c6 = 3;
          throw tmp33;
        } else if (1 === tmp35) {
          c5 = 1;
        } else {
          c5 = 2;
        }
      }
    }
  });
  return obj(...arguments);
};
const View = react_native.View;
const SubscriptionStatusTypes = Constants.SubscriptionStatusTypes;
const jsx = Fragment.jsx;
obj = { container: obj2 };
obj2 = { alignSelf: "flex-start", marginTop: nativeDefault.space.PX_8 };
let closure_9 = createStyles.createStyles(obj);
let result = size.fileFinishedImporting("modules/premium/native/UndoPendingPlanChangeButton.tsx");

export default function UndoPendingPlanChangeButton(subscription) {
  let _undefined;
  let c1;
  let intl;
  let tmp3;
  subscription = subscription.subscription;
  c1 = undefined;
  obj = function _handleUndo() {
    obj = _asyncToGenerator(async (arg0, value) => {
      function undoPendingPlanChange() {
        return closure_1_10(...arguments);
      }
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
              let closure_0 = tmp;
              _undefined(true);
              c3 = 1;
              c1 = 2;
              c4 = 1;
              const obj4 = { value: undoPendingPlanChange(subscription), done: false };
              return obj4;
            }
          } else if (1 === tmp4) {
            c3 = 0;
            closure_128_1(false);
            throw closure_2;
          } else if (arg0 === 1) {
            c4 = 3;
            throw value;
          } else if (arg0 === 2) {
            c3 = 0;
            closure_128_1(false);
            c4 = 3;
            obj = { value, done: true };
            return obj;
          } else {
            c3 = 0;
            closure_128_1(false);
            c4 = 3;
            return { value: "IconComponent", done: "IconComponent" };
          }
        } catch (tmp19) {
          closure_2 = tmp19;
          if (0 === c3) {
            c4 = 3;
            throw tmp19;
          } else {
            c1 = 1;
          }
        }
      }
    });
    return obj(...arguments);
  };
  const tmp = closure_9();
  [tmp3, c1] = _slicedToArray(react.useState(false), 2);
  const tmp4 = subscription;
  const tmp2 = _slicedToArray(react.useState(false), 2);
  obj = subscription(obj[15]);
  const appleSubscriptionOwnership = obj.useAppleSubscriptionOwnership(subscription);
  if (subscription.isACOM) {
    if (null != subscription.renewalMutations) {
      if (subscription.isOnPlatformMatchingExternalPaymentGateway) {
        if (subscription.status !== SubscriptionStatusTypes.BILLING_RETRY) {
          if (!tmp7) {
            let obj3 = {
              onPress: function handleUndo() {
                          return obj(...arguments);
                        },
              variant: "secondary",
              text: intl.string(tmp4(tmp5[12]).t.KyUKhT),
              size: "sm",
              disabled: tmp3,
              loading: tmp3
            };
            const Button = tmp4(tmp5[16]).Button;
            intl = tmp4(tmp5[12]).intl;
            return <View style={tmp.container}>{null}</View>;
          }
        }
      }
    }
  }
  return null;
};
