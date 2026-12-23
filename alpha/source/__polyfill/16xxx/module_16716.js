// Module ID: 16716
// Function ID: 16717
// Dependencies: [16717]

// Module 16716
import _mod16717 from "module_16717" /* 16717 */;


export default !_mod16717(() => {
  const obj = {
    get() {
      return 7;
    }
  };
  return 7 !== Object.defineProperty({}, 1, obj)[1];
});
