// Module ID: 16591
// Function ID: 16592
// Dependencies: [16592]

// Module 16591
import _mod16592 from "module_16592" /* 16592 */;


export default !_mod16592(() => {
  const obj = {
    get() {
      return 7;
    }
  };
  return 7 !== Object.defineProperty({}, 1, obj)[1];
});
