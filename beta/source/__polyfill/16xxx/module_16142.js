// Module ID: 16142
// Function ID: 16143
// Dependencies: [16143]

// Module 16142
import _mod16143 from "module_16143" /* 16143 */;


export default !_mod16143(() => {
  const obj = {
    get() {
      return 7;
    }
  };
  return 7 !== Object.defineProperty({}, 1, obj)[1];
});
