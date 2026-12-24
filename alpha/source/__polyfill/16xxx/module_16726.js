// Module ID: 16726
// Function ID: 16727
// Dependencies: [16727]

// Module 16726
import _mod16727 from "module_16727" /* 16727 */;


export default !_mod16727(() => {
  const obj = {
    get() {
      return 7;
    }
  };
  return 7 !== Object.defineProperty({}, 1, obj)[1];
});
