// Module ID: 16745
// Function ID: 16746
// Dependencies: [16730]

// Module 16745
import _mod16730 from "module_16730" /* 16730 */;

let _window = 0;
let closure_1 = Math.random();
let closure_2 = _mod16730((1).toString);

export default (arg0) => {
  let _window;
  let str = "";
  if (undefined !== arg0) {
    str = arg0;
  }
  _window = _window + 1;
  return `Symbol(${str}` + ")_" + closure_2(_window + closure_1, 36);
};
