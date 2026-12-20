// Module ID: 16058
// Function ID: 16059
// Dependencies: [16044]

// Module 16058
import _mod16044 from "module_16044" /* 16044 */;


export default (arg0, arg1, arg2) => {
  const compare = new _mod16044(arg0, arg2).compare;
  new _mod16044(arg0, arg2);
  const tmp2 = new _mod16044(arg1, arg2);
  return compare(tmp2);
};
