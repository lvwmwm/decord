// Module ID: 16179
// Function ID: 16180
// Dependencies: [16178]

// Module 16179
import _mod16178 from "module_16178" /* 16178 */;


export default (arg0, value) => {
  try {
    const obj = { value, configurable: true, writable: true };
    defineProperty(_mod16178, arg0, obj);
  } catch (err) {
    _mod16178[arg0] = value;
  }
  return value;
};
