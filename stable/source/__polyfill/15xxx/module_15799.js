// Module ID: 15799
// Function ID: 15800
// Dependencies: [15798]

// Module 15799
import _mod15798 from "module_15798" /* 15798 */;


export default (arg0, value) => {
  try {
    const obj = { value, configurable: true, writable: true };
    defineProperty(_mod15798, arg0, obj);
  } catch (err) {
    _mod15798[arg0] = value;
  }
  return value;
};
