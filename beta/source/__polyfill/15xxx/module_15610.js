// Module ID: 15610
// Function ID: 15611
// Dependencies: [15599]

// Module 15610
import _mod15599 from "module_15599" /* 15599 */;


export default (arg0, arg1, arg2) => {
  const obj = new _mod15599(arg0, arg2);
  const tmp = new _mod15599(arg1, arg2);
  return obj.intersects(tmp, arg2);
};
