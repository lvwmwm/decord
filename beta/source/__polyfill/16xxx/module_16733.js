// Module ID: 16733
// Function ID: 16734
// Dependencies: [16718]

// Module 16733
import _mod16718 from "module_16718" /* 16718 */;

let _window = 0;
let closure_1 = Math.random();
let closure_2 = _mod16718((1).toString);

export default (arg0) => {
  let _window;
  let str = "";
  if (undefined !== arg0) {
    str = arg0;
  }
  _window = _window + 1;
  return `Symbol(${str}` + ")_" + closure_2(_window + closure_1, 36);
};
