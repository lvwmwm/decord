// Module ID: 16397
// Function ID: 16398
// Dependencies: [16386]

// Module 16397
import _mod16386 from "module_16386" /* 16386 */;


export default (arg0, arg1, arg2) => {
  const obj = new _mod16386(arg0, arg2);
  const tmp = new _mod16386(arg1, arg2);
  return obj.intersects(tmp, arg2);
};
