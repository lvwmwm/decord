// Module ID: 15545
// Function ID: 15546
// Dependencies: [15542]

// Module 15545
import _mod15542 from "module_15542" /* 15542 */;

let set;


export default (arg0, arg1) => {
  set = new _mod15542(arg0, arg1).set;
  return set.map((arr) => {
    const mapped = arr.map((value) => value.value);
    const str = mapped.join(" ");
    const str2 = str.trim();
    return str2.split(" ");
  });
};
