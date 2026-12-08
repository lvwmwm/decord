// Module ID: 11760
// Function ID: 11761
// Name: CheckoutError
// Dependencies: [11761, 2]

// Module 11760 (CheckoutError)
import RevenueError2 from "RevenueError" /* 11761 */;
import size from "module_2" /* 2 */;

const RevenueError = RevenueError2.RevenueError;
class CheckoutError extends RevenueError {
  constructor(arg0) {
    const tmp2 = new tmp(arg0, new.target);
    tmp2.name = "FatalCheckoutError";
    return tmp2;
  }
}
const result = size.fileFinishedImporting("modules/checkout/CheckoutError.tsx");

export { CheckoutError };
