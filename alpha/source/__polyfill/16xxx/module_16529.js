// Module ID: 16529
// Function ID: 16530
// Dependencies: [16526]

// Module 16529
import _mod16526 from "module_16526" /* 16526 */;

let set;


export default (arg0, arg1) => {
  set = new _mod16526(arg0, arg1).set;
  return set.map((arr) => {
    const mapped = arr.map((value) => value.value);
    const str = mapped.join(" ");
    const str2 = str.trim();
    return str2.split(" ");
  });
};
