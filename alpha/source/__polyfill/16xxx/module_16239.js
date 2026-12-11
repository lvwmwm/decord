// Module ID: 16239
// Function ID: 16240
// Dependencies: [16238]

// Module 16239
import _mod16238 from "module_16238" /* 16238 */;


export default (arg0, value) => {
  try {
    const obj = { value, configurable: true, writable: true };
    defineProperty(_mod16238, arg0, obj);
  } catch (err) {
    _mod16238[arg0] = value;
  }
  return value;
};
