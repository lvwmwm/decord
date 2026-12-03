// Module ID: 15755
// Function ID: 15756
// Dependencies: [15744]

// Module 15755
import _mod15744 from "module_15744" /* 15744 */;


export default (arg0, arg1, arg2) => {
  const obj = new _mod15744(arg0, arg2);
  const tmp = new _mod15744(arg1, arg2);
  return obj.intersects(tmp, arg2);
};
