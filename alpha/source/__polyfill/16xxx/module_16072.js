// Module ID: 16072
// Function ID: 16073
// Dependencies: [16069]

// Module 16072
import _mod16069 from "module_16069" /* 16069 */;

let set;


export default (arg0, arg1) => {
  set = new _mod16069(arg0, arg1).set;
  return set.map((arr) => {
    const mapped = arr.map((value) => value.value);
    const str = mapped.join(" ");
    const str2 = str.trim();
    return str2.split(" ");
  });
};
