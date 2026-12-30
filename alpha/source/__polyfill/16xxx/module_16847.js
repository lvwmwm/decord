// Module ID: 16847
// Function ID: 16848
// Dependencies: [16846]

// Module 16847
import _mod16846 from "module_16846" /* 16846 */;


export default (arg0, value) => {
  try {
    const obj = { value, configurable: true, writable: true };
    defineProperty(_mod16846, arg0, obj);
  } catch (err) {
    _mod16846[arg0] = value;
  }
  return value;
};
