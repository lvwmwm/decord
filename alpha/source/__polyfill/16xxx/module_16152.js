// Module ID: 16152
// Function ID: 16153
// Dependencies: [16153, 16156, 16138, 16160, 16161, 16157]

// Module 16152
import _mod16138 from "module_16138" /* 16138 */;
import _mod16153 from "module_16153" /* 16153 */;
import _mod16157 from "module_16157" /* 16157 */;
import _mod16160 from "module_16160" /* 16160 */;
import _mod16161 from "module_16161" /* 16161 */;
import prop from "module_16156" /* 16156 */;

let tmp2;
let closure_2 = _mod16153("wks");
const _Symbol = _mod16138.Symbol;
if (prop) {
  tmp2 = _Symbol.for || _mod16138.Symbol;
  const tmp3 = _Symbol.for || _mod16138.Symbol;
} else {
  tmp2 = _Symbol && _mod16138.Symbol.withoutSetter || _mod16160;
}
let closure_3 = tmp2;

export default (arg0) => {
  if (!_mod16161(closure_2, arg0)) {
    if (_mod16157) {
      let tmp6;
      const tmpResult = _mod16161;
      if (tmpResult(_mod16138.Symbol, arg0)) {
        tmp6 = tmp(16138).Symbol[arg0];
      }
      closure_2[arg0] = tmp6;
    }
    tmp6 = closure_3(`Symbol.${arg0}`);
  }
  return closure_2[arg0];
};
