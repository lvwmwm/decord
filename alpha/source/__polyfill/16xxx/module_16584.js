// Module ID: 16584
// Function ID: 16585
// Dependencies: [16583]

// Module 16584
import _mod16583 from "module_16583" /* 16583 */;


export default (arg0, value) => {
  try {
    const obj = { value, configurable: true, writable: true };
    defineProperty(_mod16583, arg0, obj);
  } catch (err) {
    _mod16583[arg0] = value;
  }
  return value;
};
