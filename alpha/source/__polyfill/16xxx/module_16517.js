// Module ID: 16517
// Function ID: 16518
// Dependencies: [16514]

// Module 16517
import _mod16514 from "module_16514" /* 16514 */;

let set;


export default (arg0, arg1) => {
  set = new _mod16514(arg0, arg1).set;
  return set.map((arr) => {
    const mapped = arr.map((value) => value.value);
    const str = mapped.join(" ");
    const str2 = str.trim();
    return str2.split(" ");
  });
};
