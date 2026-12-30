// Module ID: 16849
// Function ID: 16850
// Dependencies: [16850]

// Module 16849
import _mod16850 from "module_16850" /* 16850 */;


export default !_mod16850(() => {
  const obj = {
    get() {
      return 7;
    }
  };
  return 7 !== Object.defineProperty({}, 1, obj)[1];
});
