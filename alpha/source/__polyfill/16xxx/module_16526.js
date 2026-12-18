// Module ID: 16526
// Function ID: 16527
// Dependencies: [16527]

// Module 16526
import _mod16527 from "module_16527" /* 16527 */;


export default !_mod16527(() => {
  const obj = {
    get() {
      return 7;
    }
  };
  return 7 !== Object.defineProperty({}, 1, obj)[1];
});
