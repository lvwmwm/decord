// Module ID: 16025
// Function ID: 16026
// Dependencies: [16022]

// Module 16025
import _mod16022 from "module_16022" /* 16022 */;

let set;


export default (arg0, arg1) => {
  set = new _mod16022(arg0, arg1).set;
  return set.map((arr) => {
    const mapped = arr.map((value) => value.value);
    const str = mapped.join(" ");
    const str2 = str.trim();
    return str2.split(" ");
  });
};
