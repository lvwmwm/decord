// Module ID: 12513
// Function ID: 12514
// Name: CheckoutError
// Dependencies: [12514, 2]

// Module 12513 (CheckoutError)
import RevenueError2 from "RevenueError" /* 12514 */;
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
