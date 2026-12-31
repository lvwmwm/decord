// Module ID: 16655
// Function ID: 16656
// Dependencies: [16641]

// Module 16655
import _mod16641 from "module_16641" /* 16641 */;


export default (arg0, arg1, arg2) => {
  const compare = new _mod16641(arg0, arg2).compare;
  new _mod16641(arg0, arg2);
  const tmp2 = new _mod16641(arg1, arg2);
  return compare(tmp2);
};
