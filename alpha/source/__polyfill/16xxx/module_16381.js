// Module ID: 16381
// Function ID: 16382
// Dependencies: [16366]

// Module 16381
import _mod16366 from "module_16366" /* 16366 */;

let _window = 0;
let closure_1 = Math.random();
let closure_2 = _mod16366((1).toString);

export default (arg0) => {
  let _window;
  let str = "";
  if (undefined !== arg0) {
    str = arg0;
  }
  _window = _window + 1;
  return `Symbol(${str}` + ")_" + closure_2(_window + closure_1, 36);
};
