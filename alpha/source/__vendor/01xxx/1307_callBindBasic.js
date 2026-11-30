// Module ID: 1307
// Function ID: 1308
// Name: callBindBasic
// Dependencies: [1297, 1308, 1310, 1312]

// Module 1307 (callBindBasic)
import _mod1297 from "module_1297" /* 1297 */;
import _mod1308 from "module_1308" /* 1308 */;
import bind from "bind" /* 1310 */;
import _mod1312 from "module_1312" /* 1312 */;


export default function callBindBasic(items) {
  if (items.length >= 1) {
    if (typeof items[0] === "function") {
      const tmp4 = _mod1308;
      const tmp5 = bind;
      return tmp4(tmp5, _mod1312, items);
    }
  }
  const tmp = new _mod1297("a function is required");
  throw tmp;
};
