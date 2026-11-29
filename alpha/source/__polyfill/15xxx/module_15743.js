// Module ID: 15743
// Function ID: 15744
// Dependencies: [15744]

// Module 15743
import _mod15744 from "module_15744" /* 15744 */;


export default !_mod15744(() => {
  const obj = {
    get() {
      return 7;
    }
  };
  return 7 !== Object.defineProperty({}, 1, obj)[1];
});
