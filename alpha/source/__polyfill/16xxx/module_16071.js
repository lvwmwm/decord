// Module ID: 16071
// Function ID: 16072
// Dependencies: [16068]

// Module 16071
import _mod16068 from "module_16068" /* 16068 */;

let set;


export default (arg0, arg1) => {
  set = new _mod16068(arg0, arg1).set;
  return set.map((arr) => {
    const mapped = arr.map((value) => value.value);
    const str = mapped.join(" ");
    const str2 = str.trim();
    return str2.split(" ");
  });
};
