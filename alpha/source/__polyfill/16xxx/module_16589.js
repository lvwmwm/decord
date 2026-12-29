// Module ID: 16589
// Function ID: 16590
// Dependencies: [16586]

// Module 16589
import _mod16586 from "module_16586" /* 16586 */;

let set;


export default (arg0, arg1) => {
  set = new _mod16586(arg0, arg1).set;
  return set.map((arr) => {
    const mapped = arr.map((value) => value.value);
    const str = mapped.join(" ");
    const str2 = str.trim();
    return str2.split(" ");
  });
};
