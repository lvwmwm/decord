// Module ID: 16181
// Function ID: 16182
// Dependencies: [16182]

// Module 16181
import _mod16182 from "module_16182" /* 16182 */;


export default !_mod16182(() => {
  const obj = {
    get() {
      return 7;
    }
  };
  return 7 !== Object.defineProperty({}, 1, obj)[1];
});
