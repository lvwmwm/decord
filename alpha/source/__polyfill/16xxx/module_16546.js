// Module ID: 16546
// Function ID: 16547
// Dependencies: [16535]

// Module 16546
import _mod16535 from "module_16535" /* 16535 */;


export default (arg0, arg1, arg2) => {
  const obj = new _mod16535(arg0, arg2);
  const tmp = new _mod16535(arg1, arg2);
  return obj.intersects(tmp, arg2);
};
