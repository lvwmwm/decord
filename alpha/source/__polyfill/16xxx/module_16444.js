// Module ID: 16444
// Function ID: 16445
// Dependencies: [16407, 16405, 16423, 16445, 16446]

// Module 16444
import _mod16405 from "module_16405" /* 16405 */;
import _mod16407 from "module_16407" /* 16407 */;
import _mod16423 from "module_16423" /* 16423 */;
import _mod16445 from "module_16445" /* 16445 */;

let closure_2 = _mod16407([].push);

export default (arg0, arg1) => {
  let num;
  const tmp = _mod16405(arg0);
  const items = [];
  for (const key10010 in tmp) {
    let tmp12 = require;
    let tmp14 = _mod16423;
    let tmp14Result = tmp14(_mod16445, key10010);
    let tmp2 = !tmp14Result && tmp12(16423)(tmp, key10010);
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
    if (_mod16423(tmp, tmp7)) {
      let tmp5Result = tmp5(16446);
      if (!(~tmp5Result.indexOf(items, tmp7))) {
        let tmp10 = closure_2(items, tmp7);
      }
    }
  }
  return items;
};
