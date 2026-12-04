// Module ID: 15815
// Function ID: 15816
// Dependencies: [15812]

// Module 15815
import _mod15812 from "module_15812" /* 15812 */;

let set;


export default (arg0, arg1) => {
  set = new _mod15812(arg0, arg1).set;
  return set.map((arr) => {
    const mapped = arr.map((value) => value.value);
    const str = mapped.join(" ");
    const str2 = str.trim();
    return str2.split(" ");
  });
};
