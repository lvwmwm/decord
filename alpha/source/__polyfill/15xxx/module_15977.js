// Module ID: 15977
// Function ID: 15978
// Dependencies: [15945, 15946, 15978]

// Module 15977
import _mod15946 from "module_15946" /* 15946 */;
import _mod15978 from "module_15978" /* 15978 */;
import getOwnPropertyDescriptor from "module_15945" /* 15945 */;

const f67322 = () => {
  const obj = {
    get() {
      return 7;
    }
  };
  return 7 !== Object.defineProperty(_mod15978("div"), "a", obj).a;
};
!getOwnPropertyDescriptor && !_mod15946(f67322);

export default !getOwnPropertyDescriptor && !_mod15946(f67322);
