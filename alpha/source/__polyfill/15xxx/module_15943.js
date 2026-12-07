// Module ID: 15943
// Function ID: 15944
// Dependencies: [15940]

// Module 15943
import _mod15940 from "module_15940" /* 15940 */;

let set;


export default (arg0, arg1) => {
  set = new _mod15940(arg0, arg1).set;
  return set.map((arr) => {
    const mapped = arr.map((value) => value.value);
    const str = mapped.join(" ");
    const str2 = str.trim();
    return str2.split(" ");
  });
};
