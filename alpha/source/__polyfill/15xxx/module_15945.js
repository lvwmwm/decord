// Module ID: 15945
// Function ID: 15946
// Dependencies: [15946]

// Module 15945
import _mod15946 from "module_15946" /* 15946 */;


export default !_mod15946(() => {
  const obj = {
    get() {
      return 7;
    }
  };
  return 7 !== Object.defineProperty({}, 1, obj)[1];
});
