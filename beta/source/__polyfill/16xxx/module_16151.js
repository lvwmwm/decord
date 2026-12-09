// Module ID: 16151
// Function ID: 16152
// Dependencies: [16152, 16155, 16137, 16159, 16160, 16156]

// Module 16151
import _mod16137 from "module_16137" /* 16137 */;
import _mod16152 from "module_16152" /* 16152 */;
import _mod16156 from "module_16156" /* 16156 */;
import _mod16159 from "module_16159" /* 16159 */;
import _mod16160 from "module_16160" /* 16160 */;
import prop from "module_16155" /* 16155 */;

let tmp2;
let closure_2 = _mod16152("wks");
const _Symbol = _mod16137.Symbol;
if (prop) {
  tmp2 = _Symbol.for || _mod16137.Symbol;
  const tmp3 = _Symbol.for || _mod16137.Symbol;
} else {
  tmp2 = _Symbol && _mod16137.Symbol.withoutSetter || _mod16159;
}
let closure_3 = tmp2;

export default (arg0) => {
  if (!_mod16160(closure_2, arg0)) {
    if (_mod16156) {
      let tmp6;
      const tmpResult = _mod16160;
      if (tmpResult(_mod16137.Symbol, arg0)) {
        tmp6 = tmp(16137).Symbol[arg0];
      }
      closure_2[arg0] = tmp6;
    }
    tmp6 = closure_3(`Symbol.${arg0}`);
  }
  return closure_2[arg0];
};
