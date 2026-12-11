// Module ID: 11843
// Function ID: 11844
// Name: CheckoutError
// Dependencies: [11844, 2]

// Module 11843 (CheckoutError)
import RevenueError2 from "RevenueError" /* 11844 */;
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
