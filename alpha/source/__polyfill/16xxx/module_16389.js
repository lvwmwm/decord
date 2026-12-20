// Module ID: 16389
// Function ID: 16390
// Dependencies: [16386]

// Module 16389
import _mod16386 from "module_16386" /* 16386 */;

let set;


export default (arg0, arg1) => {
  set = new _mod16386(arg0, arg1).set;
  return set.map((arr) => {
    const mapped = arr.map((value) => value.value);
    const str = mapped.join(" ");
    const str2 = str.trim();
    return str2.split(" ");
  });
};
