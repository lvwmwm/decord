// Module ID: 16152
// Function ID: 16153
// Dependencies: [16151]

// Module 16152
import _mod16151 from "module_16151" /* 16151 */;


export default (arg0, value) => {
  try {
    const obj = { value, configurable: true, writable: true };
    defineProperty(_mod16151, arg0, obj);
  } catch (err) {
    _mod16151[arg0] = value;
  }
  return value;
};
