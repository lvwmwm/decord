// Module ID: 16104
// Function ID: 16105
// Dependencies: [16089]

// Module 16104
import _mod16089 from "module_16089" /* 16089 */;

let _window = 0;
let closure_1 = Math.random();
let closure_2 = _mod16089((1).toString);

export default (arg0) => {
  let _window;
  let str = "";
  if (undefined !== arg0) {
    str = arg0;
  }
  _window = _window + 1;
  return `Symbol(${str}` + ")_" + closure_2(_window + closure_1, 36);
};
