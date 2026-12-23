// Module ID: 16714
// Function ID: 16715
// Dependencies: [16713]

// Module 16714
import _mod16713 from "module_16713" /* 16713 */;


export default (arg0, value) => {
  try {
    const obj = { value, configurable: true, writable: true };
    defineProperty(_mod16713, arg0, obj);
  } catch (err) {
    _mod16713[arg0] = value;
  }
  return value;
};
