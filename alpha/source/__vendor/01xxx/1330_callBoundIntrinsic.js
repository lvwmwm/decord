// Module ID: 1330
// Function ID: 1331
// Name: callBoundIntrinsic
// Dependencies: [1307, 1296]

// Module 1330 (callBoundIntrinsic)
import GetIntrinsic from "GetIntrinsic" /* 1296 */;
import callBindBasic from "callBindBasic" /* 1307 */;

let items = [GetIntrinsic("%String.prototype.indexOf%")];
let closure_2 = callBindBasic(items);

export default function callBoundIntrinsic(arg0, arg1) {
  const tmp3 = GetIntrinsic(arg0, arg1);
  let tmp4 = tmp3;
  if (typeof tmp3 === "function") {
    tmp4 = tmp3;
    if (closure_2(arg0, ".prototype.") > -1) {
      const items = [tmp3];
      tmp4 = callBindBasic(items);
    }
  }
  return tmp4;
};
