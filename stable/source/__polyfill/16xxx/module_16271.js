// Module ID: 16271
// Function ID: 16272
// Dependencies: [16270]

// Module 16271
import _mod16270 from "module_16270" /* 16270 */;


export default (arg0, value) => {
  try {
    const obj = { value, configurable: true, writable: true };
    defineProperty(_mod16270, arg0, obj);
  } catch (err) {
    _mod16270[arg0] = value;
  }
  return value;
};
