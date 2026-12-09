// Module ID: 15820
// Function ID: 15821
// Dependencies: [15805]

// Module 15820
import _mod15805 from "module_15805" /* 15805 */;

let _window = 0;
let closure_1 = Math.random();
let closure_2 = _mod15805((1).toString);

export default (arg0) => {
  let _window;
  let str = "";
  if (undefined !== arg0) {
    str = arg0;
  }
  _window = _window + 1;
  return `Symbol(${str}` + ")_" + closure_2(_window + closure_1, 36);
};
