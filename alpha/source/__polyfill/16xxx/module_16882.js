// Module ID: 16882
// Function ID: 16883
// Dependencies: [16881]

// Module 16882
import _mod16881 from "module_16881" /* 16881 */;


export default (arg0, value) => {
  try {
    const obj = { value, configurable: true, writable: true };
    defineProperty(_mod16881, arg0, obj);
  } catch (err) {
    _mod16881[arg0] = value;
  }
  return value;
};
