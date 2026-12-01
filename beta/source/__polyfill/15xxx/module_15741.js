// Module ID: 15741
// Function ID: 15742
// Dependencies: [15740]

// Module 15741
import _mod15740 from "module_15740" /* 15740 */;


export default (arg0, value) => {
  try {
    const obj = { value, configurable: true, writable: true };
    defineProperty(_mod15740, arg0, obj);
  } catch (err) {
    _mod15740[arg0] = value;
  }
  return value;
};
