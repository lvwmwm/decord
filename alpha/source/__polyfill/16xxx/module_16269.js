// Module ID: 16269
// Function ID: 16270
// Dependencies: [16270]

// Module 16269
import _mod16270 from "module_16270" /* 16270 */;


export default !_mod16270(() => {
  const obj = {
    get() {
      return 7;
    }
  };
  return 7 !== Object.defineProperty({}, 1, obj)[1];
});
