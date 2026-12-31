// Module ID: 16870
// Function ID: 16871
// Dependencies: [16871]

// Module 16870
import _mod16871 from "module_16871" /* 16871 */;


export default !_mod16871(() => {
  const obj = {
    get() {
      return 7;
    }
  };
  return 7 !== Object.defineProperty({}, 1, obj)[1];
});
