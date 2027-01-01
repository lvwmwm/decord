// Module ID: 16884
// Function ID: 16885
// Dependencies: [16885]

// Module 16884
import _mod16885 from "module_16885" /* 16885 */;


export default !_mod16885(() => {
  const obj = {
    get() {
      return 7;
    }
  };
  return 7 !== Object.defineProperty({}, 1, obj)[1];
});
