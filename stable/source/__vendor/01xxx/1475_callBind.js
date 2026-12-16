// Module ID: 1475
// Function ID: 1476
// Name: callBind
// Dependencies: [1308, 1476, 1321, 1479]

// Module 1475 (callBind)
import callBindBasic from "callBindBasic" /* 1308 */;
import flag from "flag" /* 1321 */;
import setFunctionLength from "setFunctionLength" /* 1476 */;
import applyBind from "applyBind" /* 1479 */;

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
