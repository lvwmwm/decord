// Module ID: 1308
// Function ID: 1309
// Name: callBindBasic
// Dependencies: [1298, 1309, 1311, 1313]

// Module 1308 (callBindBasic)
import _mod1298 from "module_1298" /* 1298 */;
import _mod1309 from "module_1309" /* 1309 */;
import bind from "bind" /* 1311 */;
import _mod1313 from "module_1313" /* 1313 */;


export default function callBindBasic(items) {
  if (items.length >= 1) {
    if (typeof items[0] === "function") {
      const tmp4 = _mod1309;
      const tmp5 = bind;
      return tmp4(tmp5, _mod1313, items);
    }
  }
  const tmp = new _mod1298("a function is required");
  throw tmp;
};
