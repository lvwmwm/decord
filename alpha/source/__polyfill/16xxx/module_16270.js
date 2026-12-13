// Module ID: 16270
// Function ID: 16271
// Dependencies: [16271]

// Module 16270
import _mod16271 from "module_16271" /* 16271 */;


export default !_mod16271(() => {
  const obj = {
    get() {
      return 7;
    }
  };
  return 7 !== Object.defineProperty({}, 1, obj)[1];
});
