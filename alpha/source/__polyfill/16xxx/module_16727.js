// Module ID: 16727
// Function ID: 16728
// Dependencies: [16728]

// Module 16727
import _mod16728 from "module_16728" /* 16728 */;


export default !_mod16728(() => {
  const obj = {
    get() {
      return 7;
    }
  };
  return 7 !== Object.defineProperty({}, 1, obj)[1];
});
