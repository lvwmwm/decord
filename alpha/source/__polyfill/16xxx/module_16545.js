// Module ID: 16545
// Function ID: 16546
// Dependencies: [16530]

// Module 16545
import _mod16530 from "module_16530" /* 16530 */;

let _window = 0;
let closure_1 = Math.random();
let closure_2 = _mod16530((1).toString);

export default (arg0) => {
  let _window;
  let str = "";
  if (undefined !== arg0) {
    str = arg0;
  }
  _window = _window + 1;
  return `Symbol(${str}` + ")_" + closure_2(_window + closure_1, 36);
};
