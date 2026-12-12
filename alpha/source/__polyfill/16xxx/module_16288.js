// Module ID: 16288
// Function ID: 16289
// Dependencies: [16273]

// Module 16288
import _mod16273 from "module_16273" /* 16273 */;

let _window = 0;
let closure_1 = Math.random();
let closure_2 = _mod16273((1).toString);

export default (arg0) => {
  let _window;
  let str = "";
  if (undefined !== arg0) {
    str = arg0;
  }
  _window = _window + 1;
  return `Symbol(${str}` + ")_" + closure_2(_window + closure_1, 36);
};
