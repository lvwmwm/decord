// Module ID: 16733
// Function ID: 16734
// Dependencies: [16732]

// Module 16733
import _mod16732 from "module_16732" /* 16732 */;


export default (arg0, value) => {
  try {
    const obj = { value, configurable: true, writable: true };
    defineProperty(_mod16732, arg0, obj);
  } catch (err) {
    _mod16732[arg0] = value;
  }
  return value;
};
