// Module ID: 16126
// Function ID: 16127
// Dependencies: [16089, 16087, 16105, 16127, 16128]

// Module 16126
import _mod16087 from "module_16087" /* 16087 */;
import _mod16089 from "module_16089" /* 16089 */;
import _mod16105 from "module_16105" /* 16105 */;
import _mod16127 from "module_16127" /* 16127 */;

let closure_2 = _mod16089([].push);

export default (arg0, arg1) => {
  let num;
  const tmp = _mod16087(arg0);
  const items = [];
  for (const key10010 in tmp) {
    let tmp12 = require;
    let tmp14 = _mod16105;
    let tmp14Result = tmp14(_mod16127, key10010);
    let tmp2 = !tmp14Result && tmp12(16105)(tmp, key10010);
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
    if (_mod16105(tmp, tmp7)) {
      let tmp5Result = tmp5(16128);
      if (!(~tmp5Result.indexOf(items, tmp7))) {
        let tmp10 = closure_2(items, tmp7);
      }
    }
  }
  return items;
};
