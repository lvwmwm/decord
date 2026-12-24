// Module ID: 16724
// Function ID: 16725
// Dependencies: [16723]

// Module 16724
import _mod16723 from "module_16723" /* 16723 */;


export default (arg0, value) => {
  try {
    const obj = { value, configurable: true, writable: true };
    defineProperty(_mod16723, arg0, obj);
  } catch (err) {
    _mod16723[arg0] = value;
  }
  return value;
};
