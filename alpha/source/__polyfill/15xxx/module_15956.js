// Module ID: 15956
// Function ID: 15957
// Dependencies: [15953]

// Module 15956
import _mod15953 from "module_15953" /* 15953 */;

let set;


export default (arg0, arg1) => {
  set = new _mod15953(arg0, arg1).set;
  return set.map((arr) => {
    const mapped = arr.map((value) => value.value);
    const str = mapped.join(" ");
    const str2 = str.trim();
    return str2.split(" ");
  });
};
