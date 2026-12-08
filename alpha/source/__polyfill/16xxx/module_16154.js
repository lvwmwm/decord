// Module ID: 16154
// Function ID: 16155
// Dependencies: [16155]

// Module 16154
import _mod16155 from "module_16155" /* 16155 */;


export default !_mod16155(() => {
  const obj = {
    get() {
      return 7;
    }
  };
  return 7 !== Object.defineProperty({}, 1, obj)[1];
});
