// Module ID: 11753
// Function ID: 11754
// Name: CheckoutError
// Dependencies: [11754, 2]

// Module 11753 (CheckoutError)
import RevenueError2 from "RevenueError" /* 11754 */;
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
