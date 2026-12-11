// Module ID: 16282
// Function ID: 16283
// Dependencies: [16245, 16243, 16261, 16283, 16284]

// Module 16282
import _mod16243 from "module_16243" /* 16243 */;
import _mod16245 from "module_16245" /* 16245 */;
import _mod16261 from "module_16261" /* 16261 */;
import _mod16283 from "module_16283" /* 16283 */;

let closure_2 = _mod16245([].push);

export default (arg0, arg1) => {
  let num;
  const tmp = _mod16243(arg0);
  const items = [];
  for (const key10010 in tmp) {
    let tmp12 = require;
    let tmp14 = _mod16261;
    let tmp14Result = tmp14(_mod16283, key10010);
    let tmp2 = !tmp14Result && tmp12(16261)(tmp, key10010);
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
    if (_mod16261(tmp, tmp7)) {
      let tmp5Result = tmp5(16284);
      if (!(~tmp5Result.indexOf(items, tmp7))) {
        let tmp10 = closure_2(items, tmp7);
      }
    }
  }
  return items;
};
