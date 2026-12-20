// Module ID: 16586
// Function ID: 16587
// Dependencies: [16587]

// Module 16586
import _mod16587 from "module_16587" /* 16587 */;


export default !_mod16587(() => {
  const obj = {
    get() {
      return 7;
    }
  };
  return 7 !== Object.defineProperty({}, 1, obj)[1];
});
