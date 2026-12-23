// Module ID: 16735
// Function ID: 16736
// Dependencies: [16720]

// Module 16735
import _mod16720 from "module_16720" /* 16720 */;

let _window = 0;
let closure_1 = Math.random();
let closure_2 = _mod16720((1).toString);

export default (arg0) => {
  let _window;
  let str = "";
  if (undefined !== arg0) {
    str = arg0;
  }
  _window = _window + 1;
  return `Symbol(${str}` + ")_" + closure_2(_window + closure_1, 36);
};
