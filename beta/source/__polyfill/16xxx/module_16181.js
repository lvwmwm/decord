// Module ID: 16181
// Function ID: 16182
// Dependencies: [16144, 16142, 16160, 16182, 16183]

// Module 16181
import _mod16142 from "module_16142" /* 16142 */;
import _mod16144 from "module_16144" /* 16144 */;
import _mod16160 from "module_16160" /* 16160 */;
import _mod16182 from "module_16182" /* 16182 */;

let closure_2 = _mod16144([].push);

export default (arg0, arg1) => {
  let num;
  const tmp = _mod16142(arg0);
  const items = [];
  for (const key10010 in tmp) {
    let tmp12 = require;
    let tmp14 = _mod16160;
    let tmp14Result = tmp14(_mod16182, key10010);
    let tmp2 = !tmp14Result && tmp12(16160)(tmp, key10010);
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
    if (_mod16160(tmp, tmp7)) {
      let tmp5Result = tmp5(16183);
      if (!(~tmp5Result.indexOf(items, tmp7))) {
        let tmp10 = closure_2(items, tmp7);
      }
    }
  }
  return items;
};
