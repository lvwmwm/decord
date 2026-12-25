// Module ID: 16725
// Function ID: 16726
// Dependencies: [16724]

// Module 16725
import _mod16724 from "module_16724" /* 16724 */;


export default (arg0, value) => {
  try {
    const obj = { value, configurable: true, writable: true };
    defineProperty(_mod16724, arg0, obj);
  } catch (err) {
    _mod16724[arg0] = value;
  }
  return value;
};
