// Module ID: 16673
// Function ID: 16674
// Dependencies: [16670]

// Module 16673
import _mod16670 from "module_16670" /* 16670 */;

let set;


export default (arg0, arg1) => {
  set = new _mod16670(arg0, arg1).set;
  return set.map((arr) => {
    const mapped = arr.map((value) => value.value);
    const str = mapped.join(" ");
    const str2 = str.trim();
    return str2.split(" ");
  });
};
