// Module ID: 16373
// Function ID: 16374
// Dependencies: [16374, 16377, 16359, 16381, 16382, 16378]

// Module 16373
import _mod16359 from "module_16359" /* 16359 */;
import _mod16374 from "module_16374" /* 16374 */;
import _mod16378 from "module_16378" /* 16378 */;
import _mod16381 from "module_16381" /* 16381 */;
import _mod16382 from "module_16382" /* 16382 */;
import prop from "module_16377" /* 16377 */;

let tmp2;
let closure_2 = _mod16374("wks");
const _Symbol = _mod16359.Symbol;
if (prop) {
  tmp2 = _Symbol.for || _mod16359.Symbol;
  const tmp3 = _Symbol.for || _mod16359.Symbol;
} else {
  tmp2 = _Symbol && _mod16359.Symbol.withoutSetter || _mod16381;
}
let closure_3 = tmp2;

export default (arg0) => {
  if (!_mod16382(closure_2, arg0)) {
    if (_mod16378) {
      let tmp6;
      const tmpResult = _mod16382;
      if (tmpResult(_mod16359.Symbol, arg0)) {
        tmp6 = tmp(16359).Symbol[arg0];
      }
      closure_2[arg0] = tmp6;
    }
    tmp6 = closure_3(`Symbol.${arg0}`);
  }
  return closure_2[arg0];
};
