// Module ID: 16264
// Function ID: 16265
// Dependencies: [16227, 16225, 16243, 16265, 16266]

// Module 16264
import _mod16225 from "module_16225" /* 16225 */;
import _mod16227 from "module_16227" /* 16227 */;
import _mod16243 from "module_16243" /* 16243 */;
import _mod16265 from "module_16265" /* 16265 */;

let closure_2 = _mod16227([].push);

export default (arg0, arg1) => {
  let num;
  const tmp = _mod16225(arg0);
  const items = [];
  for (const key10010 in tmp) {
    let tmp12 = require;
    let tmp14 = _mod16243;
    let tmp14Result = tmp14(_mod16265, key10010);
    let tmp2 = !tmp14Result && tmp12(16243)(tmp, key10010);
    if (!tmp2) {
      continue;
    } else {
      let tmp4 = closure_2(items, key10010);
      continue;
    }
    continue;
  }
  for (let num = 0; arg1.length > num; num = num + 1) {
    let tmp5 = require;
    let tmp7 = arg1[num];
    if (_mod16243(tmp, tmp7)) {
      let tmp5Result = tmp5(16266);
      if (!(~tmp5Result.indexOf(items, tmp7))) {
        let tmp10 = closure_2(items, tmp7);
      }
    }
  }
  return items;
};
