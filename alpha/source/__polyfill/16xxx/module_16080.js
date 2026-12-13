// Module ID: 16080
// Function ID: 16081
// Dependencies: [16069]

// Module 16080
import _mod16069 from "module_16069" /* 16069 */;


export default (arg0, arg1, arg2) => {
  const obj = new _mod16069(arg0, arg2);
  const tmp = new _mod16069(arg1, arg2);
  return obj.intersects(tmp, arg2);
};
