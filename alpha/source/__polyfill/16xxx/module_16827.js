// Module ID: 16827
// Function ID: 16828
// Dependencies: [16790, 16788, 16806, 16828, 16829]

// Module 16827
import _mod16788 from "module_16788" /* 16788 */;
import _mod16790 from "module_16790" /* 16790 */;
import _mod16806 from "module_16806" /* 16806 */;
import _mod16828 from "module_16828" /* 16828 */;

let closure_2 = _mod16790([].push);

export default (arg0, arg1) => {
  let num;
  const tmp = _mod16788(arg0);
  const items = [];
  for (const key10010 in tmp) {
    let tmp12 = require;
    let tmp14 = _mod16806;
    let tmp14Result = tmp14(_mod16828, key10010);
    let tmp2 = !tmp14Result && tmp12(16806)(tmp, key10010);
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
    if (_mod16806(tmp, tmp7)) {
      let tmp5Result = tmp5(16829);
      if (!(~tmp5Result.indexOf(items, tmp7))) {
        let tmp10 = closure_2(items, tmp7);
      }
    }
  }
  return items;
};
