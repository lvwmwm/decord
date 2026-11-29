// Module ID: 15784
// Function ID: 15785
// Dependencies: [15747, 15745, 15763, 15785, 15786]

// Module 15784
import _mod15745 from "module_15745" /* 15745 */;
import _mod15747 from "module_15747" /* 15747 */;
import _mod15763 from "module_15763" /* 15763 */;
import _mod15785 from "module_15785" /* 15785 */;

let closure_2 = _mod15747([].push);

export default (arg0, arg1) => {
  let num;
  const tmp = _mod15745(arg0);
  const items = [];
  for (const key10010 in tmp) {
    let tmp12 = require;
    let tmp14 = _mod15763;
    let tmp14Result = tmp14(_mod15785, key10010);
    let tmp2 = !tmp14Result && tmp12(15763)(tmp, key10010);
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
    if (_mod15763(tmp, tmp7)) {
      let tmp5Result = tmp5(15786);
      if (!(~tmp5Result.indexOf(items, tmp7))) {
        let tmp10 = closure_2(items, tmp7);
      }
    }
  }
  return items;
};
