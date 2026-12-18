// Module ID: 16329
// Function ID: 16330
// Dependencies: [16326]

// Module 16329
import _mod16326 from "module_16326" /* 16326 */;

let set;


export default (arg0, arg1) => {
  set = new _mod16326(arg0, arg1).set;
  return set.map((arr) => {
    const mapped = arr.map((value) => value.value);
    const str = mapped.join(" ");
    const str2 = str.trim();
    return str2.split(" ");
  });
};
