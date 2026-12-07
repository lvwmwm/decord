// Module ID: 16160
// Function ID: 16161
// Dependencies: [16145]

// Module 16160
import _mod16145 from "module_16145" /* 16145 */;

let _window = 0;
let closure_1 = Math.random();
let closure_2 = _mod16145((1).toString);

export default (arg0) => {
  let _window;
  let str = "";
  if (undefined !== arg0) {
    str = arg0;
  }
  _window = _window + 1;
  return `Symbol(${str}` + ")_" + closure_2(_window + closure_1, 36);
};
