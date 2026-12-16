// Module ID: 16167
// Function ID: 16168
// Dependencies: [16164]

// Module 16167
import _mod16164 from "module_16164" /* 16164 */;

let set;


export default (arg0, arg1) => {
  set = new _mod16164(arg0, arg1).set;
  return set.map((arr) => {
    const mapped = arr.map((value) => value.value);
    const str = mapped.join(" ");
    const str2 = str.trim();
    return str2.split(" ");
  });
};
