// Module ID: 16289
// Function ID: 16290
// Dependencies: [16274]

// Module 16289
import _mod16274 from "module_16274" /* 16274 */;

let _window = 0;
let closure_1 = Math.random();
let closure_2 = _mod16274((1).toString);

export default (arg0) => {
  let _window;
  let str = "";
  if (undefined !== arg0) {
    str = arg0;
  }
  _window = _window + 1;
  return `Symbol(${str}` + ")_" + closure_2(_window + closure_1, 36);
};
