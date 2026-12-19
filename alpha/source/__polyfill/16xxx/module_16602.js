// Module ID: 16602
// Function ID: 16603
// Dependencies: [16587]

// Module 16602
import _mod16587 from "module_16587" /* 16587 */;

let _window = 0;
let closure_1 = Math.random();
let closure_2 = _mod16587((1).toString);

export default (arg0) => {
  let _window;
  let str = "";
  if (undefined !== arg0) {
    str = arg0;
  }
  _window = _window + 1;
  return `Symbol(${str}` + ")_" + closure_2(_window + closure_1, 36);
};
