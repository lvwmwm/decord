// Module ID: 16911
// Function ID: 16912
// Dependencies: [16874, 16872, 16890, 16912, 16913]

// Module 16911
import _mod16872 from "module_16872" /* 16872 */;
import _mod16874 from "module_16874" /* 16874 */;
import _mod16890 from "module_16890" /* 16890 */;
import _mod16912 from "module_16912" /* 16912 */;

let closure_2 = _mod16874([].push);

export default (arg0, arg1) => {
  let num;
  const tmp = _mod16872(arg0);
  const items = [];
  for (const key10010 in tmp) {
    let tmp12 = require;
    let tmp14 = _mod16890;
    let tmp14Result = tmp14(_mod16912, key10010);
    let tmp2 = !tmp14Result && tmp12(16890)(tmp, key10010);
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
    if (_mod16890(tmp, tmp7)) {
      let tmp5Result = tmp5(16913);
      if (!(~tmp5Result.indexOf(items, tmp7))) {
        let tmp10 = closure_2(items, tmp7);
      }
    }
  }
  return items;
};
