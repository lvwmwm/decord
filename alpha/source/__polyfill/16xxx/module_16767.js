// Module ID: 16767
// Function ID: 16768
// Dependencies: [16730, 16728, 16746, 16768, 16769]

// Module 16767
import _mod16728 from "module_16728" /* 16728 */;
import _mod16730 from "module_16730" /* 16730 */;
import _mod16746 from "module_16746" /* 16746 */;
import _mod16768 from "module_16768" /* 16768 */;

let closure_2 = _mod16730([].push);

export default (arg0, arg1) => {
  let num;
  const tmp = _mod16728(arg0);
  const items = [];
  for (const key10010 in tmp) {
    let tmp12 = require;
    let tmp14 = _mod16746;
    let tmp14Result = tmp14(_mod16768, key10010);
    let tmp2 = !tmp14Result && tmp12(16746)(tmp, key10010);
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
    if (_mod16746(tmp, tmp7)) {
      let tmp5Result = tmp5(16769);
      if (!(~tmp5Result.indexOf(items, tmp7))) {
        let tmp10 = closure_2(items, tmp7);
      }
    }
  }
  return items;
};
