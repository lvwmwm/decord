// Module ID: 16138
// Function ID: 16139
// Dependencies: [16137]

// Module 16138
import _mod16137 from "module_16137" /* 16137 */;


export default (arg0, value) => {
  try {
    const obj = { value, configurable: true, writable: true };
    defineProperty(_mod16137, arg0, obj);
  } catch (err) {
    _mod16137[arg0] = value;
  }
  return value;
};
