// Module ID: 1477
// Function ID: 1478
// Name: callBind
// Dependencies: [1310, 1478, 1323, 1481]

// Module 1477 (callBind)
import callBindBasic from "callBindBasic" /* 1310 */;
import flag from "flag" /* 1323 */;
import setFunctionLength from "setFunctionLength" /* 1478 */;
import applyBind from "applyBind" /* 1481 */;

if (flag) {
  const obj = { value: applyBind };
  const _module = flag;
  const _exports = module.exports;
  _module(_exports, "apply", obj);
} else {
  module.exports.apply = applyBind;
}

export default function callBind(arg0) {
  const diff = arg0.length - (arguments.length - 1);
  let num = 0;
  const tmp = callBindBasic(arguments);
  const tmp3 = setFunctionLength;
  if (0 < diff) {
    num = diff;
  }
  return tmp3(tmp, 1 + num, true);
};
