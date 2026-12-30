// Module ID: 16660
// Function ID: 16661
// Dependencies: [16649]

// Module 16660
import _mod16649 from "module_16649" /* 16649 */;


export default (arg0, arg1, arg2) => {
  const obj = new _mod16649(arg0, arg2);
  const tmp = new _mod16649(arg1, arg2);
  return obj.intersects(tmp, arg2);
};
