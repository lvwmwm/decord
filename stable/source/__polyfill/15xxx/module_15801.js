// Module ID: 15801
// Function ID: 15802
// Dependencies: [15802]

// Module 15801
import _mod15802 from "module_15802" /* 15802 */;


export default !_mod15802(() => {
  const obj = {
    get() {
      return 7;
    }
  };
  return 7 !== Object.defineProperty({}, 1, obj)[1];
});
