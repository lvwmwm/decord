// Module ID: 16012
// Function ID: 16013
// Dependencies: [16011]

// Module 16012
import _mod16011 from "module_16011" /* 16011 */;


export default (arg0, value) => {
  try {
    const obj = { value, configurable: true, writable: true };
    defineProperty(_mod16011, arg0, obj);
  } catch (err) {
    _mod16011[arg0] = value;
  }
  return value;
};
