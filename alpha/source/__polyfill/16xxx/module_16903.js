// Module ID: 16903
// Function ID: 16904
// Dependencies: [16888]

// Module 16903
import _mod16888 from "module_16888" /* 16888 */;

let _window = 0;
let closure_1 = Math.random();
let closure_2 = _mod16888((1).toString);

export default (arg0) => {
  let _window;
  let str = "";
  if (undefined !== arg0) {
    str = arg0;
  }
  _window = _window + 1;
  return `Symbol(${str}` + ")_" + closure_2(_window + closure_1, 36);
};
