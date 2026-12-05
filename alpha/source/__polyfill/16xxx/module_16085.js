// Module ID: 16085
// Function ID: 16086
// Dependencies: [16086]

// Module 16085
import _mod16086 from "module_16086" /* 16086 */;


export default !_mod16086(() => {
  const obj = {
    get() {
      return 7;
    }
  };
  return 7 !== Object.defineProperty({}, 1, obj)[1];
});
