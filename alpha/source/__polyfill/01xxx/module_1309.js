// Module ID: 1309
// Function ID: 1310
// Dependencies: [1301, 1310]

// Module 1309
import _mod1301 from "module_1301" /* 1301 */;
import callBindBasic from "callBindBasic" /* 1310 */;

let getDunder;
let tmp;
try {
  let tmp2 = globalThis;
  const _Array = Array;
  tmp = [].__proto__ === Array.prototype;
} catch (tmp3) {
  throw tmp3;
}
let tmp4 = tmp && _mod1301;
if (tmp4) {
  const _Object = Object;
  tmp4 = _mod1301(Object.prototype, "__proto__");
}
if (tmp4) {
  if (typeof tmp4.get === "function") {
    const items = [tmp4.get];
    getDunder = callBindBasic(items);
  }
  module.exports = getDunder;
}
getDunder = typeof getPrototypeOf === "function";
if (typeof getPrototypeOf === "function") {
  getDunder = function getDunder(arg0) {
    let tmp2 = arg0;
    const tmp = getPrototypeOf;
    if (null != arg0) {
      tmp2 = Object(arg0);
    }
    return tmp(tmp2);
  };
}
