// Module ID: 16267
// Function ID: 16268
// Dependencies: [16266]

// Module 16267
import _mod16266 from "module_16266" /* 16266 */;


export default (arg0, value) => {
  try {
    const obj = { value, configurable: true, writable: true };
    defineProperty(_mod16266, arg0, obj);
  } catch (err) {
    _mod16266[arg0] = value;
  }
  return value;
};
