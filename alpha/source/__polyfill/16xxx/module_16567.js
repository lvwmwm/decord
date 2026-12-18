// Module ID: 16567
// Function ID: 16568
// Dependencies: [16530, 16528, 16546, 16568, 16569]

// Module 16567
import _mod16528 from "module_16528" /* 16528 */;
import _mod16530 from "module_16530" /* 16530 */;
import _mod16546 from "module_16546" /* 16546 */;
import _mod16568 from "module_16568" /* 16568 */;

let closure_2 = _mod16530([].push);

export default (arg0, arg1) => {
  let num;
  const tmp = _mod16528(arg0);
  const items = [];
  for (const key10010 in tmp) {
    let tmp12 = require;
    let tmp14 = _mod16546;
    let tmp14Result = tmp14(_mod16568, key10010);
    let tmp2 = !tmp14Result && tmp12(16546)(tmp, key10010);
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
    if (_mod16546(tmp, tmp7)) {
      let tmp5Result = tmp5(16569);
      if (!(~tmp5Result.indexOf(items, tmp7))) {
        let tmp10 = closure_2(items, tmp7);
      }
    }
  }
  return items;
};
