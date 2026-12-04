// Module ID: 16032
// Function ID: 16033
// Dependencies: [16017]

// Module 16032
import _mod16017 from "module_16017" /* 16017 */;

let _window = 0;
let closure_1 = Math.random();
let closure_2 = _mod16017((1).toString);

export default (arg0) => {
  let _window;
  let str = "";
  if (undefined !== arg0) {
    str = arg0;
  }
  _window = _window + 1;
  return `Symbol(${str}` + ")_" + closure_2(_window + closure_1, 36);
};
