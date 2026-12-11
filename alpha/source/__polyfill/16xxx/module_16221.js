// Module ID: 16221
// Function ID: 16222
// Dependencies: [16220]

// Module 16221
import _mod16220 from "module_16220" /* 16220 */;


export default (arg0, value) => {
  try {
    const obj = { value, configurable: true, writable: true };
    defineProperty(_mod16220, arg0, obj);
  } catch (err) {
    _mod16220[arg0] = value;
  }
  return value;
};
