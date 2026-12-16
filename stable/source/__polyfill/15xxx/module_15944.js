// Module ID: 15944
// Function ID: 15945
// Dependencies: [15941]

// Module 15944
import _mod15941 from "module_15941" /* 15941 */;

let set;


export default (arg0, arg1) => {
  set = new _mod15941(arg0, arg1).set;
  return set.map((arr) => {
    const mapped = arr.map((value) => value.value);
    const str = mapped.join(" ");
    const str2 = str.trim();
    return str2.split(" ");
  });
};
