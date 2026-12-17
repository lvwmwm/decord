// Module ID: 16401
// Function ID: 16402
// Dependencies: [16400]

// Module 16401
import _mod16400 from "module_16400" /* 16400 */;


export default (arg0, value) => {
  try {
    const obj = { value, configurable: true, writable: true };
    defineProperty(_mod16400, arg0, obj);
  } catch (err) {
    _mod16400[arg0] = value;
  }
  return value;
};
