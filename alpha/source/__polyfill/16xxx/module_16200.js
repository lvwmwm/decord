// Module ID: 16200
// Function ID: 16201
// Dependencies: [16185]

// Module 16200
import _mod16185 from "module_16185" /* 16185 */;

let _window = 0;
let closure_1 = Math.random();
let closure_2 = _mod16185((1).toString);

export default (arg0) => {
  let _window;
  let str = "";
  if (undefined !== arg0) {
    str = arg0;
  }
  _window = _window + 1;
  return `Symbol(${str}` + ")_" + closure_2(_window + closure_1, 36);
};
