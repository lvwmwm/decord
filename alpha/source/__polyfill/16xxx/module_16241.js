// Module ID: 16241
// Function ID: 16242
// Dependencies: [16242]

// Module 16241
import _mod16242 from "module_16242" /* 16242 */;


export default !_mod16242(() => {
  const obj = {
    get() {
      return 7;
    }
  };
  return 7 !== Object.defineProperty({}, 1, obj)[1];
});
