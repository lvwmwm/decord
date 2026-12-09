// Module ID: 15983
// Function ID: 15984
// Dependencies: [15980]

// Module 15983
import _mod15980 from "module_15980" /* 15980 */;

let set;


export default (arg0, arg1) => {
  set = new _mod15980(arg0, arg1).set;
  return set.map((arr) => {
    const mapped = arr.map((value) => value.value);
    const str = mapped.join(" ");
    const str2 = str.trim();
    return str2.split(" ");
  });
};
