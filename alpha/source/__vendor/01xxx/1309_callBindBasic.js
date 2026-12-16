// Module ID: 1309
// Function ID: 1310
// Name: callBindBasic
// Dependencies: [1299, 1310, 1312, 1314]

// Module 1309 (callBindBasic)
import _mod1299 from "module_1299" /* 1299 */;
import _mod1310 from "module_1310" /* 1310 */;
import bind from "bind" /* 1312 */;
import _mod1314 from "module_1314" /* 1314 */;


export default function callBindBasic(items) {
  if (items.length >= 1) {
    if (typeof items[0] === "function") {
      const tmp4 = _mod1310;
      const tmp5 = bind;
      return tmp4(tmp5, _mod1314, items);
    }
  }
  const tmp = new _mod1299("a function is required");
  throw tmp;
};
