// Module ID: 16141
// Function ID: 16142
// Dependencies: [16142]

// Module 16141
import _mod16142 from "module_16142" /* 16142 */;


export default !_mod16142(() => {
  const obj = {
    get() {
      return 7;
    }
  };
  return 7 !== Object.defineProperty({}, 1, obj)[1];
});
