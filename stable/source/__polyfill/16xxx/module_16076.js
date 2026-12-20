// Module ID: 16076
// Function ID: 16077
// Dependencies: [16073]

// Module 16076
import _mod16073 from "module_16073" /* 16073 */;

let set;


export default (arg0, arg1) => {
  set = new _mod16073(arg0, arg1).set;
  return set.map((arr) => {
    const mapped = arr.map((value) => value.value);
    const str = mapped.join(" ");
    const str2 = str.trim();
    return str2.split(" ");
  });
};
