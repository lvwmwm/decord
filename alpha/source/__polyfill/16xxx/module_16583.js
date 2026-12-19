// Module ID: 16583
// Function ID: 16584
// Dependencies: [16584]

// Module 16583
import _mod16584 from "module_16584" /* 16584 */;


export default !_mod16584(() => {
  const obj = {
    get() {
      return 7;
    }
  };
  return 7 !== Object.defineProperty({}, 1, obj)[1];
});
