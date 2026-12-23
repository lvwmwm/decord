// Module ID: 16519
// Function ID: 16520
// Dependencies: [16516]

// Module 16519
import _mod16516 from "module_16516" /* 16516 */;

let set;


export default (arg0, arg1) => {
  set = new _mod16516(arg0, arg1).set;
  return set.map((arr) => {
    const mapped = arr.map((value) => value.value);
    const str = mapped.join(" ");
    const str2 = str.trim();
    return str2.split(" ");
  });
};
