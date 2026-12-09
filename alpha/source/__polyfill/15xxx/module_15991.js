// Module ID: 15991
// Function ID: 15992
// Dependencies: [15980]

// Module 15991
import _mod15980 from "module_15980" /* 15980 */;


export default (arg0, arg1, arg2) => {
  const obj = new _mod15980(arg0, arg2);
  const tmp = new _mod15980(arg1, arg2);
  return obj.intersects(tmp, arg2);
};
