// Module ID: 15942
// Function ID: 15943
// Dependencies: [15939]

// Module 15942
import _mod15939 from "module_15939" /* 15939 */;

let set;


export default (arg0, arg1) => {
  set = new _mod15939(arg0, arg1).set;
  return set.map((arr) => {
    const mapped = arr.map((value) => value.value);
    const str = mapped.join(" ");
    const str2 = str.trim();
    return str2.split(" ");
  });
};
