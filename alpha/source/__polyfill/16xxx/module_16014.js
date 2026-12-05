// Module ID: 16014
// Function ID: 16015
// Dependencies: [16015]

// Module 16014
import _mod16015 from "module_16015" /* 16015 */;


export default !_mod16015(() => {
  const obj = {
    get() {
      return 7;
    }
  };
  return 7 !== Object.defineProperty({}, 1, obj)[1];
});
