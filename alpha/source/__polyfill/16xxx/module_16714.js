// Module ID: 16714
// Function ID: 16715
// Dependencies: [16715]

// Module 16714
import _mod16715 from "module_16715" /* 16715 */;


export default !_mod16715(() => {
  const obj = {
    get() {
      return 7;
    }
  };
  return 7 !== Object.defineProperty({}, 1, obj)[1];
});
