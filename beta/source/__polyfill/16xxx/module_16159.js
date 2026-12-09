// Module ID: 16159
// Function ID: 16160
// Dependencies: [16144]

// Module 16159
import _mod16144 from "module_16144" /* 16144 */;

let _window = 0;
let closure_1 = Math.random();
let closure_2 = _mod16144((1).toString);

export default (arg0) => {
  let _window;
  let str = "";
  if (undefined !== arg0) {
    str = arg0;
  }
  _window = _window + 1;
  return `Symbol(${str}` + ")_" + closure_2(_window + closure_1, 36);
};
