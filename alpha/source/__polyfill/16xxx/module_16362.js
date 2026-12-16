// Module ID: 16362
// Function ID: 16363
// Dependencies: [16363]

// Module 16362
import _mod16363 from "module_16363" /* 16363 */;


export default !_mod16363(() => {
  const obj = {
    get() {
      return 7;
    }
  };
  return 7 !== Object.defineProperty({}, 1, obj)[1];
});
