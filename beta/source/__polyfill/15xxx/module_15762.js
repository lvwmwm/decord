// Module ID: 15762
// Function ID: 15763
// Dependencies: [15747]

// Module 15762
import _mod15747 from "module_15747" /* 15747 */;

let _window = 0;
let closure_1 = Math.random();
let closure_2 = _mod15747((1).toString);

export default (arg0) => {
  let _window;
  let str = "";
  if (undefined !== arg0) {
    str = arg0;
  }
  _window = _window + 1;
  return `Symbol(${str}` + ")_" + closure_2(_window + closure_1, 36);
};
