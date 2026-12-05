// Module ID: 16083
// Function ID: 16084
// Dependencies: [16082]

// Module 16083
import _mod16082 from "module_16082" /* 16082 */;


export default (arg0, value) => {
  try {
    const obj = { value, configurable: true, writable: true };
    defineProperty(_mod16082, arg0, obj);
  } catch (err) {
    _mod16082[arg0] = value;
  }
  return value;
};
