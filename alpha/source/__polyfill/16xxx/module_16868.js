// Module ID: 16868
// Function ID: 16869
// Dependencies: [16867]

// Module 16868
import _mod16867 from "module_16867" /* 16867 */;


export default (arg0, value) => {
  try {
    const obj = { value, configurable: true, writable: true };
    defineProperty(_mod16867, arg0, obj);
  } catch (err) {
    _mod16867[arg0] = value;
  }
  return value;
};
