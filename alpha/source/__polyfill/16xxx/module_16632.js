// Module ID: 16632
// Function ID: 16633
// Dependencies: [16595, 16593, 16611, 16633, 16634]

// Module 16632
import _mod16593 from "module_16593" /* 16593 */;
import _mod16595 from "module_16595" /* 16595 */;
import _mod16611 from "module_16611" /* 16611 */;
import _mod16633 from "module_16633" /* 16633 */;

let closure_2 = _mod16595([].push);

export default (arg0, arg1) => {
  let num;
  const tmp = _mod16593(arg0);
  const items = [];
  for (const key10010 in tmp) {
    let tmp12 = require;
    let tmp14 = _mod16611;
    let tmp14Result = tmp14(_mod16633, key10010);
    let tmp2 = !tmp14Result && tmp12(16611)(tmp, key10010);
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
    if (_mod16611(tmp, tmp7)) {
      let tmp5Result = tmp5(16634);
      if (!(~tmp5Result.indexOf(items, tmp7))) {
        let tmp10 = closure_2(items, tmp7);
      }
    }
  }
  return items;
};
