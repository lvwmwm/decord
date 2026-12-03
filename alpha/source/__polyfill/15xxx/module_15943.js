// Module ID: 15943
// Function ID: 15944
// Dependencies: [15942]

// Module 15943
import _mod15942 from "module_15942" /* 15942 */;


export default (arg0, value) => {
  try {
    const obj = { value, configurable: true, writable: true };
    defineProperty(_mod15942, arg0, obj);
  } catch (err) {
    _mod15942[arg0] = value;
  }
  return value;
};
