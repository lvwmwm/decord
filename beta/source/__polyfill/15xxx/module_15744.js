// Module ID: 15744
// Function ID: 15745
// Dependencies: [15745]

// Module 15744
import _mod15745 from "module_15745" /* 15745 */;


export default !_mod15745(() => {
  const obj = {
    get() {
      return 7;
    }
  };
  return 7 !== Object.defineProperty({}, 1, obj)[1];
});
