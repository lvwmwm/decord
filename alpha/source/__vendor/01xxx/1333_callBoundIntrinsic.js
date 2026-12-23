// Module ID: 1333
// Function ID: 1334
// Name: callBoundIntrinsic
// Dependencies: [1310, 1299]

// Module 1333 (callBoundIntrinsic)
import GetIntrinsic from "GetIntrinsic" /* 1299 */;
import callBindBasic from "callBindBasic" /* 1310 */;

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
