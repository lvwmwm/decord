// Module ID: 16311
// Function ID: 16312
// Dependencies: [16274, 16272, 16290, 16312, 16313]

// Module 16311
import _mod16272 from "module_16272" /* 16272 */;
import _mod16274 from "module_16274" /* 16274 */;
import _mod16290 from "module_16290" /* 16290 */;
import _mod16312 from "module_16312" /* 16312 */;

let closure_2 = _mod16274([].push);

export default (arg0, arg1) => {
  let num;
  const tmp = _mod16272(arg0);
  const items = [];
  for (const key10010 in tmp) {
    let tmp12 = require;
    let tmp14 = _mod16290;
    let tmp14Result = tmp14(_mod16312, key10010);
    let tmp2 = !tmp14Result && tmp12(16290)(tmp, key10010);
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
    if (_mod16290(tmp, tmp7)) {
      let tmp5Result = tmp5(16313);
      if (!(~tmp5Result.indexOf(items, tmp7))) {
        let tmp10 = closure_2(items, tmp7);
      }
    }
  }
  return items;
};
