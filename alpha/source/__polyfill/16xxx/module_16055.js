// Module ID: 16055
// Function ID: 16056
// Dependencies: [16018, 16016, 16034, 16056, 16057]

// Module 16055
import _mod16016 from "module_16016" /* 16016 */;
import _mod16018 from "module_16018" /* 16018 */;
import _mod16034 from "module_16034" /* 16034 */;
import _mod16056 from "module_16056" /* 16056 */;

let closure_2 = _mod16018([].push);

export default (arg0, arg1) => {
  let num;
  const tmp = _mod16016(arg0);
  const items = [];
  for (const key10010 in tmp) {
    let tmp12 = require;
    let tmp14 = _mod16034;
    let tmp14Result = tmp14(_mod16056, key10010);
    let tmp2 = !tmp14Result && tmp12(16034)(tmp, key10010);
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
    if (_mod16034(tmp, tmp7)) {
      let tmp5Result = tmp5(16057);
      if (!(~tmp5Result.indexOf(items, tmp7))) {
        let tmp10 = closure_2(items, tmp7);
      }
    }
  }
  return items;
};
