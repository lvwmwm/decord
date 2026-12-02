// Module ID: 15602
// Function ID: 15603
// Dependencies: [15599]

// Module 15602
import _mod15599 from "module_15599" /* 15599 */;

let set;


export default (arg0, arg1) => {
  set = new _mod15599(arg0, arg1).set;
  return set.map((arr) => {
    const mapped = arr.map((value) => value.value);
    const str = mapped.join(" ");
    const str2 = str.trim();
    return str2.split(" ");
  });
};
