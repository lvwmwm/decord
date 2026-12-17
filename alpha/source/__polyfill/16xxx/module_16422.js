// Module ID: 16422
// Function ID: 16423
// Dependencies: [16407]

// Module 16422
import _mod16407 from "module_16407" /* 16407 */;

let _window = 0;
let closure_1 = Math.random();
let closure_2 = _mod16407((1).toString);

export default (arg0) => {
  let _window;
  let str = "";
  if (undefined !== arg0) {
    str = arg0;
  }
  _window = _window + 1;
  return `Symbol(${str}` + ")_" + closure_2(_window + closure_1, 36);
};
