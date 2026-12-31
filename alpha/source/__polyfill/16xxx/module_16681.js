// Module ID: 16681
// Function ID: 16682
// Dependencies: [16670]

// Module 16681
import _mod16670 from "module_16670" /* 16670 */;


export default (arg0, arg1, arg2) => {
  const obj = new _mod16670(arg0, arg2);
  const tmp = new _mod16670(arg1, arg2);
  return obj.intersects(tmp, arg2);
};
