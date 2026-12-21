// Module ID: 12165
// Function ID: 12166
// Name: CheckoutError
// Dependencies: [12166, 2]

// Module 12165 (CheckoutError)
import RevenueError2 from "RevenueError" /* 12166 */;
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
