// Module ID: 16403
// Function ID: 16404
// Dependencies: [16404]

// Module 16403
import _mod16404 from "module_16404" /* 16404 */;


export default !_mod16404(() => {
  const obj = {
    get() {
      return 7;
    }
  };
  return 7 !== Object.defineProperty({}, 1, obj)[1];
});
