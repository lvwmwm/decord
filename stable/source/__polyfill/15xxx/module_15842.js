// Module ID: 15842
// Function ID: 15843
// Dependencies: [15805, 15803, 15821, 15843, 15844]

// Module 15842
import _mod15803 from "module_15803" /* 15803 */;
import _mod15805 from "module_15805" /* 15805 */;
import _mod15821 from "module_15821" /* 15821 */;
import _mod15843 from "module_15843" /* 15843 */;

let closure_2 = _mod15805([].push);

export default (arg0, arg1) => {
  let num;
  const tmp = _mod15803(arg0);
  const items = [];
  for (const key10010 in tmp) {
    let tmp12 = require;
    let tmp14 = _mod15821;
    let tmp14Result = tmp14(_mod15843, key10010);
    let tmp2 = !tmp14Result && tmp12(15821)(tmp, key10010);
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
    if (_mod15821(tmp, tmp7)) {
      let tmp5Result = tmp5(15844);
      if (!(~tmp5Result.indexOf(items, tmp7))) {
        let tmp10 = closure_2(items, tmp7);
      }
    }
  }
  return items;
};
