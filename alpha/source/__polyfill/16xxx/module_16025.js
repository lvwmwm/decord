// Module ID: 16025
// Function ID: 16026
// Dependencies: [16011]

// Module 16025
import _mod16011 from "module_16011" /* 16011 */;


export default (arg0, arg1, arg2) => {
  const compare = new _mod16011(arg0, arg2).compare;
  new _mod16011(arg0, arg2);
  const tmp2 = new _mod16011(arg1, arg2);
  return compare(tmp2);
};
