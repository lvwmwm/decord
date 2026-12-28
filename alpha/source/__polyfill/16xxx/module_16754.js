// Module ID: 16754
// Function ID: 16755
// Dependencies: [16739]

// Module 16754
import _mod16739 from "module_16739" /* 16739 */;

let _window = 0;
let closure_1 = Math.random();
let closure_2 = _mod16739((1).toString);

export default (arg0) => {
  let _window;
  let str = "";
  if (undefined !== arg0) {
    str = arg0;
  }
  _window = _window + 1;
  return `Symbol(${str}` + ")_" + closure_2(_window + closure_1, 36);
};
