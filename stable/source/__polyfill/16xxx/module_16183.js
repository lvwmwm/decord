// Module ID: 16183
// Function ID: 16184
// Dependencies: [16146, 16144, 16162, 16184, 16185]

// Module 16183
import _mod16144 from "module_16144" /* 16144 */;
import _mod16146 from "module_16146" /* 16146 */;
import _mod16162 from "module_16162" /* 16162 */;
import _mod16184 from "module_16184" /* 16184 */;

let closure_2 = _mod16146([].push);

export default (arg0, arg1) => {
  let num;
  const tmp = _mod16144(arg0);
  const items = [];
  for (const key10010 in tmp) {
    let tmp12 = require;
    let tmp14 = _mod16162;
    let tmp14Result = tmp14(_mod16184, key10010);
    let tmp2 = !tmp14Result && tmp12(16162)(tmp, key10010);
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
    if (_mod16162(tmp, tmp7)) {
      let tmp5Result = tmp5(16185);
      if (!(~tmp5Result.indexOf(items, tmp7))) {
        let tmp10 = closure_2(items, tmp7);
      }
    }
  }
  return items;
};
