// Module ID: 16079
// Function ID: 16080
// Dependencies: [16068]

// Module 16079
import _mod16068 from "module_16068" /* 16068 */;


export default (arg0, arg1, arg2) => {
  const obj = new _mod16068(arg0, arg2);
  const tmp = new _mod16068(arg1, arg2);
  return obj.intersects(tmp, arg2);
};
