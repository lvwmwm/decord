// Module ID: 16013
// Function ID: 16014
// Dependencies: [16014]

// Module 16013
import _mod16014 from "module_16014" /* 16014 */;


export default !_mod16014(() => {
  const obj = {
    get() {
      return 7;
    }
  };
  return 7 !== Object.defineProperty({}, 1, obj)[1];
});
