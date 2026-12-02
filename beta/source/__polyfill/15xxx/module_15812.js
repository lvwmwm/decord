// Module ID: 15812
// Function ID: 15813
// Dependencies: [15813, 15816, 15798, 15820, 15821, 15817]

// Module 15812
import _mod15798 from "module_15798" /* 15798 */;
import _mod15813 from "module_15813" /* 15813 */;
import _mod15817 from "module_15817" /* 15817 */;
import _mod15820 from "module_15820" /* 15820 */;
import _mod15821 from "module_15821" /* 15821 */;
import prop from "module_15816" /* 15816 */;

let tmp2;
let closure_2 = _mod15813("wks");
const _Symbol = _mod15798.Symbol;
if (prop) {
  tmp2 = _Symbol.for || _mod15798.Symbol;
  const tmp3 = _Symbol.for || _mod15798.Symbol;
} else {
  tmp2 = _Symbol && _mod15798.Symbol.withoutSetter || _mod15820;
}
let closure_3 = tmp2;

export default (arg0) => {
  if (!_mod15821(closure_2, arg0)) {
    if (_mod15817) {
      let tmp6;
      const tmpResult = _mod15821;
      if (tmpResult(_mod15798.Symbol, arg0)) {
        tmp6 = tmp(15798).Symbol[arg0];
      }
      closure_2[arg0] = tmp6;
    }
    tmp6 = closure_3(`Symbol.${arg0}`);
  }
  return closure_2[arg0];
};
