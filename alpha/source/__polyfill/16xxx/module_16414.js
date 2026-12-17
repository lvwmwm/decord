// Module ID: 16414
// Function ID: 16415
// Dependencies: [16415, 16418, 16400, 16422, 16423, 16419]

// Module 16414
import _mod16400 from "module_16400" /* 16400 */;
import _mod16415 from "module_16415" /* 16415 */;
import _mod16419 from "module_16419" /* 16419 */;
import _mod16422 from "module_16422" /* 16422 */;
import _mod16423 from "module_16423" /* 16423 */;
import prop from "module_16418" /* 16418 */;

let tmp2;
let closure_2 = _mod16415("wks");
const _Symbol = _mod16400.Symbol;
if (prop) {
  tmp2 = _Symbol.for || _mod16400.Symbol;
  const tmp3 = _Symbol.for || _mod16400.Symbol;
} else {
  tmp2 = _Symbol && _mod16400.Symbol.withoutSetter || _mod16422;
}
let closure_3 = tmp2;

export default (arg0) => {
  if (!_mod16423(closure_2, arg0)) {
    if (_mod16419) {
      let tmp6;
      const tmpResult = _mod16423;
      if (tmpResult(_mod16400.Symbol, arg0)) {
        tmp6 = tmp(16400).Symbol[arg0];
      }
      closure_2[arg0] = tmp6;
    }
    tmp6 = closure_3(`Symbol.${arg0}`);
  }
  return closure_2[arg0];
};
