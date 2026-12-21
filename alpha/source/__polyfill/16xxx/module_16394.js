// Module ID: 16394
// Function ID: 16395
// Dependencies: [16391]

// Module 16394
import _mod16391 from "module_16391" /* 16391 */;

let set;


export default (arg0, arg1) => {
  set = new _mod16391(arg0, arg1).set;
  return set.map((arr) => {
    const mapped = arr.map((value) => value.value);
    const str = mapped.join(" ");
    const str2 = str.trim();
    return str2.split(" ");
  });
};
