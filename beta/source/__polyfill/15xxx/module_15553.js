// Module ID: 15553
// Function ID: 15554
// Dependencies: [15542]

// Module 15553
import _mod15542 from "module_15542" /* 15542 */;


export default (arg0, arg1, arg2) => {
  const obj = new _mod15542(arg0, arg2);
  const tmp = new _mod15542(arg1, arg2);
  return obj.intersects(tmp, arg2);
};
