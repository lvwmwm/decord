// Module ID: 16054
// Function ID: 16055
// Dependencies: [16040]

// Module 16054
import _mod16040 from "module_16040" /* 16040 */;


export default (arg0, arg1, arg2) => {
  const compare = new _mod16040(arg0, arg2).compare;
  new _mod16040(arg0, arg2);
  const tmp2 = new _mod16040(arg1, arg2);
  return compare(tmp2);
};
