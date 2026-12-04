// Module ID: 11661
// Function ID: 11662
// Name: CheckoutError
// Dependencies: [11662, 2]

// Module 11661 (CheckoutError)
import RevenueError2 from "RevenueError" /* 11662 */;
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
