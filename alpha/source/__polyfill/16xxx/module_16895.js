// Module ID: 16895
// Function ID: 16896
// Dependencies: [16896, 16899, 16881, 16903, 16904, 16900]

// Module 16895
import _mod16881 from "module_16881" /* 16881 */;
import _mod16896 from "module_16896" /* 16896 */;
import _mod16900 from "module_16900" /* 16900 */;
import _mod16903 from "module_16903" /* 16903 */;
import _mod16904 from "module_16904" /* 16904 */;
import prop from "module_16899" /* 16899 */;

let tmp2;
let closure_2 = _mod16896("wks");
const _Symbol = _mod16881.Symbol;
if (prop) {
  tmp2 = _Symbol.for || _mod16881.Symbol;
  const tmp3 = _Symbol.for || _mod16881.Symbol;
} else {
  tmp2 = _Symbol && _mod16881.Symbol.withoutSetter || _mod16903;
}
let closure_3 = tmp2;

export default (arg0) => {
  if (!_mod16904(closure_2, arg0)) {
    if (_mod16900) {
      let tmp6;
      const tmpResult = _mod16904;
      if (tmpResult(_mod16881.Symbol, arg0)) {
        tmp6 = tmp(16881).Symbol[arg0];
      }
      closure_2[arg0] = tmp6;
    }
    tmp6 = closure_3(`Symbol.${arg0}`);
  }
  return closure_2[arg0];
};
