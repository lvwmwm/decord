// Module ID: 16581
// Function ID: 16582
// Dependencies: [16580]

// Module 16581
import _mod16580 from "module_16580" /* 16580 */;


export default (arg0, value) => {
  try {
    const obj = { value, configurable: true, writable: true };
    defineProperty(_mod16580, arg0, obj);
  } catch (err) {
    _mod16580[arg0] = value;
  }
  return value;
};
