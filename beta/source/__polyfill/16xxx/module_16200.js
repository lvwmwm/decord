// Module ID: 16200
// Function ID: 16201
// Dependencies: [16152, 16159]

// Module 16200
import _mod16152 from "module_16152" /* 16152 */;
import _mod16159 from "module_16159" /* 16159 */;

let closure_2 = _mod16152("keys");

export default (arg0) => {
  let tmp2 = closure_2[arg0];
  if (!tmp2) {
    const tmp5 = _mod16159(arg0);
    tmp[arg0] = tmp5;
    tmp2 = tmp5;
  }
  return tmp2;
};
