// Module ID: 16868
// Function ID: 16869
// Dependencies: [16853]

// Module 16868
import _mod16853 from "module_16853" /* 16853 */;

let _window = 0;
let closure_1 = Math.random();
let closure_2 = _mod16853((1).toString);

export default (arg0) => {
  let _window;
  let str = "";
  if (undefined !== arg0) {
    str = arg0;
  }
  _window = _window + 1;
  return `Symbol(${str}` + ")_" + closure_2(_window + closure_1, 36);
};
