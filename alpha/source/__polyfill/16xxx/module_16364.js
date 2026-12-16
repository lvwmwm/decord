// Module ID: 16364
// Function ID: 16365
// Dependencies: [16365]

// Module 16364
import _mod16365 from "module_16365" /* 16365 */;


export default !_mod16365(() => {
  const obj = {
    get() {
      return 7;
    }
  };
  return 7 !== Object.defineProperty({}, 1, obj)[1];
});
