// Module ID: 16402
// Function ID: 16403
// Dependencies: [16391]

// Module 16402
import _mod16391 from "module_16391" /* 16391 */;


export default (arg0, arg1, arg2) => {
  const obj = new _mod16391(arg0, arg2);
  const tmp = new _mod16391(arg1, arg2);
  return obj.intersects(tmp, arg2);
};
