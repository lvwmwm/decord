// Module ID: 16746
// Function ID: 16747
// Dependencies: [16747, 16750, 16732, 16754, 16755, 16751]

// Module 16746
import _mod16732 from "module_16732" /* 16732 */;
import _mod16747 from "module_16747" /* 16747 */;
import _mod16751 from "module_16751" /* 16751 */;
import _mod16754 from "module_16754" /* 16754 */;
import _mod16755 from "module_16755" /* 16755 */;
import prop from "module_16750" /* 16750 */;

let tmp2;
let closure_2 = _mod16747("wks");
const _Symbol = _mod16732.Symbol;
if (prop) {
  tmp2 = _Symbol.for || _mod16732.Symbol;
  const tmp3 = _Symbol.for || _mod16732.Symbol;
} else {
  tmp2 = _Symbol && _mod16732.Symbol.withoutSetter || _mod16754;
}
let closure_3 = tmp2;

export default (arg0) => {
  if (!_mod16755(closure_2, arg0)) {
    if (_mod16751) {
      let tmp6;
      const tmpResult = _mod16755;
      if (tmpResult(_mod16732.Symbol, arg0)) {
        tmp6 = tmp(16732).Symbol[arg0];
      }
      closure_2[arg0] = tmp6;
    }
    tmp6 = closure_3(`Symbol.${arg0}`);
  }
  return closure_2[arg0];
};
