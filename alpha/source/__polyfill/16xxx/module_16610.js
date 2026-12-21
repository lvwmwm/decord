// Module ID: 16610
// Function ID: 16611
// Dependencies: [16595]

// Module 16610
import _mod16595 from "module_16595" /* 16595 */;

let _window = 0;
let closure_1 = Math.random();
let closure_2 = _mod16595((1).toString);

export default (arg0) => {
  let _window;
  let str = "";
  if (undefined !== arg0) {
    str = arg0;
  }
  _window = _window + 1;
  return `Symbol(${str}` + ")_" + closure_2(_window + closure_1, 36);
};
