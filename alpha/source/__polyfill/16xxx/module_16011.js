// Module ID: 16011
// Function ID: 16012
// Dependencies: [16010]

// Module 16011
import _mod16010 from "module_16010" /* 16010 */;


export default (arg0, value) => {
  try {
    const obj = { value, configurable: true, writable: true };
    defineProperty(_mod16010, arg0, obj);
  } catch (err) {
    _mod16010[arg0] = value;
  }
  return value;
};
