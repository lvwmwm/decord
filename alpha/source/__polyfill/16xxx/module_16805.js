// Module ID: 16805
// Function ID: 16806
// Dependencies: [16790]

// Module 16805
import _mod16790 from "module_16790" /* 16790 */;

let _window = 0;
let closure_1 = Math.random();
let closure_2 = _mod16790((1).toString);

export default (arg0) => {
  let _window;
  let str = "";
  if (undefined !== arg0) {
    str = arg0;
  }
  _window = _window + 1;
  return `Symbol(${str}` + ")_" + closure_2(_window + closure_1, 36);
};
