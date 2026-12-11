// Module ID: 16260
// Function ID: 16261
// Dependencies: [16245]

// Module 16260
import _mod16245 from "module_16245" /* 16245 */;

let _window = 0;
let closure_1 = Math.random();
let closure_2 = _mod16245((1).toString);

export default (arg0) => {
  let _window;
  let str = "";
  if (undefined !== arg0) {
    str = arg0;
  }
  _window = _window + 1;
  return `Symbol(${str}` + ")_" + closure_2(_window + closure_1, 36);
};
