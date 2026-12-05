// Module ID: 15816
// Function ID: 15817
// Dependencies: [15813]

// Module 15816
import _mod15813 from "module_15813" /* 15813 */;

let set;


export default (arg0, arg1) => {
  set = new _mod15813(arg0, arg1).set;
  return set.map((arr) => {
    const mapped = arr.map((value) => value.value);
    const str = mapped.join(" ");
    const str2 = str.trim();
    return str2.split(" ");
  });
};
