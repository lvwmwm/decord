// Module ID: 16524
// Function ID: 16525
// Dependencies: [16523]

// Module 16524
import _mod16523 from "module_16523" /* 16523 */;


export default (arg0, value) => {
  try {
    const obj = { value, configurable: true, writable: true };
    defineProperty(_mod16523, arg0, obj);
  } catch (err) {
    _mod16523[arg0] = value;
  }
  return value;
};
