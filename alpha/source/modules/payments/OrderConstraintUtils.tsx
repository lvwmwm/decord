// Module ID: 6034
// Function ID: 6035
// Name: OrderConstraintUtils
// Dependencies: [6033, 5988, 1113, 3795, 2]
// Exports: getBlockingConstraint, getOrderConstraintMessage

// Module 6034 (OrderConstraintUtils)
import intl10 from "intl" /* 1113 */;
import _modDef3795 from "module_3795" /* 3795 */;
import PaymentConstants from "PaymentConstants" /* 5988 */;
import OrderConstants from "OrderConstants" /* 6033 */;
import size from "module_2" /* 2 */;

function isSpendingLimitReasonCode(reason_code) {
  return set.has(reason_code);
}
function isOrderDriftReasonCode(reason_code) {
  return reason_code === ConstraintReasonCode.ORDER_HYDRATION_DRIFT;
}
const ConstraintReasonCode = OrderConstants.ConstraintReasonCode;
const OrderStatus = PaymentConstants.OrderStatus;
const items = [, ];
({ SPENDING_LIMIT_REACHED: arr[0], SPENDING_LIMIT_WILL_EXCEED: arr[1] } = ConstraintReasonCode);
const set = new Set(items);
const items1 = [ConstraintReasonCode.INSUFFICIENT_ORB_BALANCE];
const set1 = new Set(items1);
const items2 = [, ];
({ DRAFT: arr3[0], SIGNING_FAILED: arr3[1] } = OrderStatus);
const set2 = new Set(items2);
const result = size.fileFinishedImporting("modules/payments/OrderConstraintUtils.tsx");

export { isSpendingLimitReasonCode };
export { isOrderDriftReasonCode };
export function getBlockingConstraint(arg0, arg1) {
  if (set2.has(arg0)) {
    let tmp2 = null;
    const iter = arg1[Symbol.iterator]();
    const nextResult = iter.next();
    while (iter !== undefined) {
      let reason_code = nextResult.reason_code;
      if (!nextResult.actionable) {
        if (!isOrderDriftReasonCode(reason_code)) {
          if (isSpendingLimitReasonCode(reason_code)) {
            iter.return();
            return tmp7;
          } else {
            let hasItem = null != tmp2;
            if (!hasItem) {
              hasItem = set1.has(reason_code);
            }
            if (!hasItem) {
              tmp2 = nextResult;
            }
          }
        }
      }
      continue;
    }
    return tmp2;
  } else {
    return null;
  }
}
export function getOrderConstraintMessage(blockingConstraint, fallbackMessage) {
  let intl4;
  let stringResult = fallbackMessage;
  if (fallbackMessage === undefined) {
    const intl = intl10.intl;
    stringResult = intl.string(intl10.t["5mlOCW"]);
  }
  let tmp4 = null;
  if (typeof blockingConstraint !== "number") {
    tmp4 = blockingConstraint;
  }
  let reason_code = blockingConstraint;
  if (typeof blockingConstraint !== "number") {
    reason_code = blockingConstraint.reason_code;
  }
  if (ConstraintReasonCode.SPENDING_LIMIT_REACHED !== reason_code) {
    if (ConstraintReasonCode.SPENDING_LIMIT_WILL_EXCEED !== reason_code) {
      if (ConstraintReasonCode.INSUFFICIENT_ORB_BALANCE === reason_code) {
        const intl8 = intl10.intl;
        return intl8.string(intl10.t.keFvXM);
      } else if (ConstraintReasonCode.SKU_ALREADY_OWNED === reason_code) {
        const intl7 = intl10.intl;
        return intl7.string(intl10.t.m371Mx);
      } else if (ConstraintReasonCode.BUNDLE_PARTIALLY_OWNED === reason_code) {
        const intl6 = intl10.intl;
        return intl6.string(intl10.t.v9oC0p);
      } else if (ConstraintReasonCode.FRACTIONAL_PREMIUM_ACTIVE_MOBILE_SUBSCRIPTION === reason_code) {
        const intl5 = intl10.intl;
        return intl5.string(intl10.t.NbveHD);
      } else if (ConstraintReasonCode.FRACTIONAL_PREMIUM_SUBSCRIPTION_GROUP_MEMBER === reason_code) {
        const intl3 = intl10.intl;
        const formatToPlainString = intl3.formatToPlainString;
        const obj = { premiumGroupProductName: intl4.string(_modDef3795.aFBQ3d) };
        const Mssjzg = _modDef3795.Mssjzg;
        intl4 = intl10.intl;
        return formatToPlainString(Mssjzg, obj);
      } else if (ConstraintReasonCode.EMAIL_VERIFICATION_REQUIRED === reason_code) {
        const intl2 = intl10.intl;
        return intl2.string(intl10.t["0LgOKH"]);
      } else {
        let message = stringResult;
        if (null != tmp4) {
          message = stringResult;
          if (null != tmp4.message) {
            message = tmp4.message;
          }
        }
        return message;
      }
    }
  }
  const intl9 = intl10.intl;
  return intl9.string(intl10.t["73Islf"]);
}
