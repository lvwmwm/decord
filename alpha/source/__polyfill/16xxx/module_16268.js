// Module ID: 16268
// Function ID: 16269
// Dependencies: [16267]

// Module 16268
import _mod16267 from "module_16267" /* 16267 */;


export default (arg0, value) => {
  try {
    const obj = { value, configurable: true, writable: true };
    defineProperty(_mod16267, arg0, obj);
  } catch (err) {
    _mod16267[arg0] = value;
  }
  return value;
};
