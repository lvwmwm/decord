// Module ID: 15763
// Function ID: 15764
// Dependencies: [15748]

// Module 15763
import _mod15748 from "module_15748" /* 15748 */;

let _window = 0;
let closure_1 = Math.random();
let closure_2 = _mod15748((1).toString);

export default (arg0) => {
  let _window;
  let str = "";
  if (undefined !== arg0) {
    str = arg0;
  }
  _window = _window + 1;
  return `Symbol(${str}` + ")_" + closure_2(_window + closure_1, 36);
};
