// Module ID: 16589
// Function ID: 16590
// Dependencies: [16588]

// Module 16589
import _mod16588 from "module_16588" /* 16588 */;


export default (arg0, value) => {
  try {
    const obj = { value, configurable: true, writable: true };
    defineProperty(_mod16588, arg0, obj);
  } catch (err) {
    _mod16588[arg0] = value;
  }
  return value;
};
