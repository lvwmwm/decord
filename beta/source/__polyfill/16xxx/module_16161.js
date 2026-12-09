// Module ID: 16161
// Function ID: 16162
// Dependencies: [16146]

// Module 16161
import _mod16146 from "module_16146" /* 16146 */;

let _window = 0;
let closure_1 = Math.random();
let closure_2 = _mod16146((1).toString);

export default (arg0) => {
  let _window;
  let str = "";
  if (undefined !== arg0) {
    str = arg0;
  }
  _window = _window + 1;
  return `Symbol(${str}` + ")_" + closure_2(_window + closure_1, 36);
};
