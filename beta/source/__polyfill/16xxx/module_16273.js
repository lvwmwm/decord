// Module ID: 16273
// Function ID: 16274
// Dependencies: [16274]

// Module 16273
import _mod16274 from "module_16274" /* 16274 */;


export default !_mod16274(() => {
  const obj = {
    get() {
      return 7;
    }
  };
  return 7 !== Object.defineProperty({}, 1, obj)[1];
});
