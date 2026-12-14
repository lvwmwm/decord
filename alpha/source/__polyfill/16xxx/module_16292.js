// Module ID: 16292
// Function ID: 16293
// Dependencies: [16277]

// Module 16292
import _mod16277 from "module_16277" /* 16277 */;

let _window = 0;
let closure_1 = Math.random();
let closure_2 = _mod16277((1).toString);

export default (arg0) => {
  let _window;
  let str = "";
  if (undefined !== arg0) {
    str = arg0;
  }
  _window = _window + 1;
  return `Symbol(${str}` + ")_" + closure_2(_window + closure_1, 36);
};
