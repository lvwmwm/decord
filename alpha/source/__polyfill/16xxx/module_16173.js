// Module ID: 16173
// Function ID: 16174
// Dependencies: [16158]

// Module 16173
import _mod16158 from "module_16158" /* 16158 */;

let _window = 0;
let closure_1 = Math.random();
let closure_2 = _mod16158((1).toString);

export default (arg0) => {
  let _window;
  let str = "";
  if (undefined !== arg0) {
    str = arg0;
  }
  _window = _window + 1;
  return `Symbol(${str}` + ")_" + closure_2(_window + closure_1, 36);
};
