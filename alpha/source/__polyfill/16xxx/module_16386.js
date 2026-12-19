// Module ID: 16386
// Function ID: 16387
// Dependencies: [16383]

// Module 16386
import _mod16383 from "module_16383" /* 16383 */;

let set;


export default (arg0, arg1) => {
  set = new _mod16383(arg0, arg1).set;
  return set.map((arr) => {
    const mapped = arr.map((value) => value.value);
    const str = mapped.join(" ");
    const str2 = str.trim();
    return str2.split(" ");
  });
};
