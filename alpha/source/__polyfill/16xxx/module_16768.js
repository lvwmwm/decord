// Module ID: 16768
// Function ID: 16769
// Dependencies: [16731, 16729, 16747, 16769, 16770]

// Module 16768
import _mod16729 from "module_16729" /* 16729 */;
import _mod16731 from "module_16731" /* 16731 */;
import _mod16747 from "module_16747" /* 16747 */;
import _mod16769 from "module_16769" /* 16769 */;

let closure_2 = _mod16731([].push);

export default (arg0, arg1) => {
  let num;
  const tmp = _mod16729(arg0);
  const items = [];
  for (const key10010 in tmp) {
    let tmp12 = require;
    let tmp14 = _mod16747;
    let tmp14Result = tmp14(_mod16769, key10010);
    let tmp2 = !tmp14Result && tmp12(16747)(tmp, key10010);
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
    if (_mod16747(tmp, tmp7)) {
      let tmp5Result = tmp5(16770);
      if (!(~tmp5Result.indexOf(items, tmp7))) {
        let tmp10 = closure_2(items, tmp7);
      }
    }
  }
  return items;
};
