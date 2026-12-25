// Module ID: 16530
// Function ID: 16531
// Dependencies: [16527]

// Module 16530
import _mod16527 from "module_16527" /* 16527 */;

let set;


export default (arg0, arg1) => {
  set = new _mod16527(arg0, arg1).set;
  return set.map((arr) => {
    const mapped = arr.map((value) => value.value);
    const str = mapped.join(" ");
    const str2 = str.trim();
    return str2.split(" ");
  });
};
