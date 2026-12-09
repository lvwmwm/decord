// Module ID: 16140
// Function ID: 16141
// Dependencies: [16139]

// Module 16140
import _mod16139 from "module_16139" /* 16139 */;


export default (arg0, value) => {
  try {
    const obj = { value, configurable: true, writable: true };
    defineProperty(_mod16139, arg0, obj);
  } catch (err) {
    _mod16139[arg0] = value;
  }
  return value;
};
