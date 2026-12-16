// Module ID: 16165
// Function ID: 16166
// Dependencies: [16162]

// Module 16165
import _mod16162 from "module_16162" /* 16162 */;

let set;


export default (arg0, arg1) => {
  set = new _mod16162(arg0, arg1).set;
  return set.map((arr) => {
    const mapped = arr.map((value) => value.value);
    const str = mapped.join(" ");
    const str2 = str.trim();
    return str2.split(" ");
  });
};
