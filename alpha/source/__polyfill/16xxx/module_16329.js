// Module ID: 16329
// Function ID: 16330
// Dependencies: [16281, 16288]

// Module 16329
import _mod16281 from "module_16281" /* 16281 */;
import _mod16288 from "module_16288" /* 16288 */;

let closure_2 = _mod16281("keys");

export default (arg0) => {
  let tmp2 = closure_2[arg0];
  if (!tmp2) {
    const tmp5 = _mod16288(arg0);
    tmp[arg0] = tmp5;
    tmp2 = tmp5;
  }
  return tmp2;
};
