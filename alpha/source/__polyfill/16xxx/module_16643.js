// Module ID: 16643
// Function ID: 16644
// Dependencies: [16595, 16602]

// Module 16643
import _mod16595 from "module_16595" /* 16595 */;
import _mod16602 from "module_16602" /* 16602 */;

let closure_2 = _mod16595("keys");

export default (arg0) => {
  let tmp2 = closure_2[arg0];
  if (!tmp2) {
    const tmp5 = _mod16602(arg0);
    tmp[arg0] = tmp5;
    tmp2 = tmp5;
  }
  return tmp2;
};
