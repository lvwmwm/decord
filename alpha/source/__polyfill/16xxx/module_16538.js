// Module ID: 16538
// Function ID: 16539
// Dependencies: [16535]

// Module 16538
import _mod16535 from "module_16535" /* 16535 */;

let set;


export default (arg0, arg1) => {
  set = new _mod16535(arg0, arg1).set;
  return set.map((arr) => {
    const mapped = arr.map((value) => value.value);
    const str = mapped.join(" ");
    const str2 = str.trim();
    return str2.split(" ");
  });
};
