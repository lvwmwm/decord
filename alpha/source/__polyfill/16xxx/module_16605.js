// Module ID: 16605
// Function ID: 16606
// Dependencies: [16590]

// Module 16605
import _mod16590 from "module_16590" /* 16590 */;

let _window = 0;
let closure_1 = Math.random();
let closure_2 = _mod16590((1).toString);

export default (arg0) => {
  let _window;
  let str = "";
  if (undefined !== arg0) {
    str = arg0;
  }
  _window = _window + 1;
  return `Symbol(${str}` + ")_" + closure_2(_window + closure_1, 36);
};
