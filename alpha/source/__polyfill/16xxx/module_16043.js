// Module ID: 16043
// Function ID: 16044
// Dependencies: [16040]

// Module 16043
import _mod16040 from "module_16040" /* 16040 */;

let set;


export default (arg0, arg1) => {
  set = new _mod16040(arg0, arg1).set;
  return set.map((arr) => {
    const mapped = arr.map((value) => value.value);
    const str = mapped.join(" ");
    const str2 = str.trim();
    return str2.split(" ");
  });
};
