// Module ID: 16033
// Function ID: 16034
// Dependencies: [16018]

// Module 16033
import _mod16018 from "module_16018" /* 16018 */;

let _window = 0;
let closure_1 = Math.random();
let closure_2 = _mod16018((1).toString);

export default (arg0) => {
  let _window;
  let str = "";
  if (undefined !== arg0) {
    str = arg0;
  }
  _window = _window + 1;
  return `Symbol(${str}` + ")_" + closure_2(_window + closure_1, 36);
};
