// Module ID: 16360
// Function ID: 16361
// Dependencies: [16359]

// Module 16360
import _mod16359 from "module_16359" /* 16359 */;


export default (arg0, value) => {
  try {
    const obj = { value, configurable: true, writable: true };
    defineProperty(_mod16359, arg0, obj);
  } catch (err) {
    _mod16359[arg0] = value;
  }
  return value;
};
