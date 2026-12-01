// Module ID: 15742
// Function ID: 15743
// Dependencies: [15741]

// Module 15742
import _mod15741 from "module_15741" /* 15741 */;


export default (arg0, value) => {
  try {
    const obj = { value, configurable: true, writable: true };
    defineProperty(_mod15741, arg0, obj);
  } catch (err) {
    _mod15741[arg0] = value;
  }
  return value;
};
