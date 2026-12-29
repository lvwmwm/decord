// Module ID: 16784
// Function ID: 16785
// Dependencies: [16783]

// Module 16784
import _mod16783 from "module_16783" /* 16783 */;


export default (arg0, value) => {
  try {
    const obj = { value, configurable: true, writable: true };
    defineProperty(_mod16783, arg0, obj);
  } catch (err) {
    _mod16783[arg0] = value;
  }
  return value;
};
