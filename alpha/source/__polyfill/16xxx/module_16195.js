// Module ID: 16195
// Function ID: 16196
// Dependencies: [16158, 16156, 16174, 16196, 16197]

// Module 16195
import _mod16156 from "module_16156" /* 16156 */;
import _mod16158 from "module_16158" /* 16158 */;
import _mod16174 from "module_16174" /* 16174 */;
import _mod16196 from "module_16196" /* 16196 */;

let closure_2 = _mod16158([].push);

export default (arg0, arg1) => {
  let num;
  const tmp = _mod16156(arg0);
  const items = [];
  for (const key10010 in tmp) {
    let tmp12 = require;
    let tmp14 = _mod16174;
    let tmp14Result = tmp14(_mod16196, key10010);
    let tmp2 = !tmp14Result && tmp12(16174)(tmp, key10010);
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
    if (_mod16174(tmp, tmp7)) {
      let tmp5Result = tmp5(16197);
      if (!(~tmp5Result.indexOf(items, tmp7))) {
        let tmp10 = closure_2(items, tmp7);
      }
    }
  }
  return items;
};
