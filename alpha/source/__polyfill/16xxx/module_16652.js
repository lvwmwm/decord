// Module ID: 16652
// Function ID: 16653
// Dependencies: [16649]

// Module 16652
import _mod16649 from "module_16649" /* 16649 */;

let set;


export default (arg0, arg1) => {
  set = new _mod16649(arg0, arg1).set;
  return set.map((arr) => {
    const mapped = arr.map((value) => value.value);
    const str = mapped.join(" ");
    const str2 = str.trim();
    return str2.split(" ");
  });
};
