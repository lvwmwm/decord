// Module ID: 16727
// Function ID: 16728
// Dependencies: [16728, 16731, 16713, 16735, 16736, 16732]

// Module 16727
import _mod16713 from "module_16713" /* 16713 */;
import _mod16728 from "module_16728" /* 16728 */;
import _mod16732 from "module_16732" /* 16732 */;
import _mod16735 from "module_16735" /* 16735 */;
import _mod16736 from "module_16736" /* 16736 */;
import prop from "module_16731" /* 16731 */;

let tmp2;
let closure_2 = _mod16728("wks");
const _Symbol = _mod16713.Symbol;
if (prop) {
  tmp2 = _Symbol.for || _mod16713.Symbol;
  const tmp3 = _Symbol.for || _mod16713.Symbol;
} else {
  tmp2 = _Symbol && _mod16713.Symbol.withoutSetter || _mod16735;
}
let closure_3 = tmp2;

export default (arg0) => {
  if (!_mod16736(closure_2, arg0)) {
    if (_mod16732) {
      let tmp6;
      const tmpResult = _mod16736;
      if (tmpResult(_mod16713.Symbol, arg0)) {
        tmp6 = tmp(16713).Symbol[arg0];
      }
      closure_2[arg0] = tmp6;
    }
    tmp6 = closure_3(`Symbol.${arg0}`);
  }
  return closure_2[arg0];
};
