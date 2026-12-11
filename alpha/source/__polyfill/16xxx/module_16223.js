// Module ID: 16223
// Function ID: 16224
// Dependencies: [16224]

// Module 16223
import _mod16224 from "module_16224" /* 16224 */;


export default !_mod16224(() => {
  const obj = {
    get() {
      return 7;
    }
  };
  return 7 !== Object.defineProperty({}, 1, obj)[1];
});
