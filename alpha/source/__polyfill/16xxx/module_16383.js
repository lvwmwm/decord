// Module ID: 16383
// Function ID: 16384
// Dependencies: [16368]

// Module 16383
import _mod16368 from "module_16368" /* 16368 */;

let _window = 0;
let closure_1 = Math.random();
let closure_2 = _mod16368((1).toString);

export default (arg0) => {
  let _window;
  let str = "";
  if (undefined !== arg0) {
    str = arg0;
  }
  _window = _window + 1;
  return `Symbol(${str}` + ")_" + closure_2(_window + closure_1, 36);
};
