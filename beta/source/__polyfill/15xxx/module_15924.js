// Module ID: 15924
// Function ID: 15925
// Dependencies: [15910]

// Module 15924
import _mod15910 from "module_15910" /* 15910 */;


export default (arg0, arg1, arg2) => {
  const compare = new _mod15910(arg0, arg2).compare;
  new _mod15910(arg0, arg2);
  const tmp2 = new _mod15910(arg1, arg2);
  return compare(tmp2);
};
