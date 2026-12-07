// Module ID: 16139
// Function ID: 16140
// Dependencies: [16138]

// Module 16139
import _mod16138 from "module_16138" /* 16138 */;


export default (arg0, value) => {
  try {
    const obj = { value, configurable: true, writable: true };
    defineProperty(_mod16138, arg0, obj);
  } catch (err) {
    _mod16138[arg0] = value;
  }
  return value;
};
