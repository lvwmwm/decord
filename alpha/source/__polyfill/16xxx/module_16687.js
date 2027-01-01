// Module ID: 16687
// Function ID: 16688
// Dependencies: [16684]

// Module 16687
import _mod16684 from "module_16684" /* 16684 */;

let set;


export default (arg0, arg1) => {
  set = new _mod16684(arg0, arg1).set;
  return set.map((arr) => {
    const mapped = arr.map((value) => value.value);
    const str = mapped.join(" ");
    const str2 = str.trim();
    return str2.split(" ");
  });
};
