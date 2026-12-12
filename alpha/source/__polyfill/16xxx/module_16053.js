// Module ID: 16053
// Function ID: 16054
// Dependencies: [16039]

// Module 16053
import _mod16039 from "module_16039" /* 16039 */;


export default (arg0, arg1, arg2) => {
  const compare = new _mod16039(arg0, arg2).compare;
  new _mod16039(arg0, arg2);
  const tmp2 = new _mod16039(arg1, arg2);
  return compare(tmp2);
};
