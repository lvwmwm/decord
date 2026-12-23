// Module ID: 6202
// Function ID: 6203
// Name: OrderSigningErrors
// Dependencies: [6196, 6151, 6080, 6198, 2]
// Exports: getOrderSigningError

// Module 6202 (OrderSigningErrors)
import BillingErrorDefault from "BillingError" /* 6080 */;
import PaymentConstants from "PaymentConstants" /* 6151 */;
import OrderConstants from "OrderConstants" /* 6196 */;
import OrderConstraintUtils from "OrderConstraintUtils" /* 6198 */;
import size from "module_2" /* 2 */;

const ConstraintReasonCode = OrderConstants.ConstraintReasonCode;
const OrderClientErrorCode = PaymentConstants.OrderClientErrorCode;
const result = size.fileFinishedImporting("modules/payments/OrderSigningErrors.tsx");

export function getOrderSigningError(body2) {
  let constants;
  const prop = body2.unsatisfied_constraints;
  let found;
  if (prop != null) {
    found = prop.find((reason_code) => reason_code.reason_code === constants.PURCHASE_RESTRICTED);
  }
  if (null != found) {
    let str = found.message;
    const tmp6 = importDefault;
    const tmp8 = BillingErrorDefault;
    if (str == null) {
      str = "";
    }
    const obj = OrderConstraintUtils;
    let BILLING_PURCHASE_BLOCKED_BY_RESTRICTION = obj.getPurchaseRestrictionConsentErrorCode(found);
    if (BILLING_PURCHASE_BLOCKED_BY_RESTRICTION == null) {
      BILLING_PURCHASE_BLOCKED_BY_RESTRICTION = tmp6(6080).ErrorCodes.BILLING_PURCHASE_BLOCKED_BY_RESTRICTION;
    }
    const self3 = this;
    const self4 = this;
    const tmp82 = new tmp8(str, BILLING_PURCHASE_BLOCKED_BY_RESTRICTION);
    return tmp82;
  } else {
    const error = body2.error;
    let tmp2 = null;
    if (null != error) {
      tmp2 = null;
      if (error.code !== OrderClientErrorCode.UNKNOWN_ERROR_CODE) {
        const self = this;
        const self2 = this;
        tmp2 = new BillingErrorDefault(error.message, error.billing_error_code);
      }
    }
    return tmp2;
  }
}
