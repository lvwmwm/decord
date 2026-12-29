// Module ID: 16597
// Function ID: 16598
// Dependencies: [16586]

// Module 16597
import _mod16586 from "module_16586" /* 16586 */;


export default (arg0, arg1, arg2) => {
  const obj = new _mod16586(arg0, arg2);
  const tmp = new _mod16586(arg1, arg2);
  return obj.intersects(tmp, arg2);
};
