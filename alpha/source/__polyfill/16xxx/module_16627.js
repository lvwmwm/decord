// Module ID: 16627
// Function ID: 16628
// Dependencies: [16590, 16588, 16606, 16628, 16629]

// Module 16627
import _mod16588 from "module_16588" /* 16588 */;
import _mod16590 from "module_16590" /* 16590 */;
import _mod16606 from "module_16606" /* 16606 */;
import _mod16628 from "module_16628" /* 16628 */;

let closure_2 = _mod16590([].push);

export default (arg0, arg1) => {
  let num;
  const tmp = _mod16588(arg0);
  const items = [];
  for (const key10010 in tmp) {
    let tmp12 = require;
    let tmp14 = _mod16606;
    let tmp14Result = tmp14(_mod16628, key10010);
    let tmp2 = !tmp14Result && tmp12(16606)(tmp, key10010);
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
    if (_mod16606(tmp, tmp7)) {
      let tmp5Result = tmp5(16629);
      if (!(~tmp5Result.indexOf(items, tmp7))) {
        let tmp10 = closure_2(items, tmp7);
      }
    }
  }
  return items;
};
