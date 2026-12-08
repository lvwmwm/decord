// Module ID: 15964
// Function ID: 15965
// Dependencies: [15953]

// Module 15964
import _mod15953 from "module_15953" /* 15953 */;


export default (arg0, arg1, arg2) => {
  const obj = new _mod15953(arg0, arg2);
  const tmp = new _mod15953(arg1, arg2);
  return obj.intersects(tmp, arg2);
};
