// Module ID: 15964
// Function ID: 15965
// Dependencies: [15949]

// Module 15964
import _mod15949 from "module_15949" /* 15949 */;

let _window = 0;
let closure_1 = Math.random();
let closure_2 = _mod15949((1).toString);

export default (arg0) => {
  let _window;
  let str = "";
  if (undefined !== arg0) {
    str = arg0;
  }
  _window = _window + 1;
  return `Symbol(${str}` + ")_" + closure_2(_window + closure_1, 36);
};
