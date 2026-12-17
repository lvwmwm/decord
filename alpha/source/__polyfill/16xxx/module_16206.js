// Module ID: 16206
// Function ID: 16207
// Dependencies: [16203]

// Module 16206
import _mod16203 from "module_16203" /* 16203 */;

let set;


export default (arg0, arg1) => {
  set = new _mod16203(arg0, arg1).set;
  return set.map((arr) => {
    const mapped = arr.map((value) => value.value);
    const str = mapped.join(" ");
    const str2 = str.trim();
    return str2.split(" ");
  });
};
