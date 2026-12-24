// Module ID: 16712
// Function ID: 16713
// Dependencies: [16711]

// Module 16712
import _mod16711 from "module_16711" /* 16711 */;


export default (arg0, value) => {
  try {
    const obj = { value, configurable: true, writable: true };
    defineProperty(_mod16711, arg0, obj);
  } catch (err) {
    _mod16711[arg0] = value;
  }
  return value;
};
