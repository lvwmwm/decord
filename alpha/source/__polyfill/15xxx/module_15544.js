// Module ID: 15544
// Function ID: 15545
// Dependencies: [15541]

// Module 15544
import _mod15541 from "module_15541" /* 15541 */;

let set;


export default (arg0, arg1) => {
  set = new _mod15541(arg0, arg1).set;
  return set.map((arr) => {
    const mapped = arr.map((value) => value.value);
    const str = mapped.join(" ");
    const str2 = str.trim();
    return str2.split(" ");
  });
};
