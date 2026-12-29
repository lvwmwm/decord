// Module ID: 16786
// Function ID: 16787
// Dependencies: [16787]

// Module 16786
import _mod16787 from "module_16787" /* 16787 */;


export default !_mod16787(() => {
  const obj = {
    get() {
      return 7;
    }
  };
  return 7 !== Object.defineProperty({}, 1, obj)[1];
});
