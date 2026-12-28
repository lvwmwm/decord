// Module ID: 16735
// Function ID: 16736
// Dependencies: [16736]

// Module 16735
import _mod16736 from "module_16736" /* 16736 */;


export default !_mod16736(() => {
  const obj = {
    get() {
      return 7;
    }
  };
  return 7 !== Object.defineProperty({}, 1, obj)[1];
});
