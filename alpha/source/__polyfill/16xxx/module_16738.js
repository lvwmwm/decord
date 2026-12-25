// Module ID: 16738
// Function ID: 16739
// Dependencies: [16739, 16742, 16724, 16746, 16747, 16743]

// Module 16738
import _mod16724 from "module_16724" /* 16724 */;
import _mod16739 from "module_16739" /* 16739 */;
import _mod16743 from "module_16743" /* 16743 */;
import _mod16746 from "module_16746" /* 16746 */;
import _mod16747 from "module_16747" /* 16747 */;
import prop from "module_16742" /* 16742 */;

let tmp2;
let closure_2 = _mod16739("wks");
const _Symbol = _mod16724.Symbol;
if (prop) {
  tmp2 = _Symbol.for || _mod16724.Symbol;
  const tmp3 = _Symbol.for || _mod16724.Symbol;
} else {
  tmp2 = _Symbol && _mod16724.Symbol.withoutSetter || _mod16746;
}
let closure_3 = tmp2;

export default (arg0) => {
  if (!_mod16747(closure_2, arg0)) {
    if (_mod16743) {
      let tmp6;
      const tmpResult = _mod16747;
      if (tmpResult(_mod16724.Symbol, arg0)) {
        tmp6 = tmp(16724).Symbol[arg0];
      }
      closure_2[arg0] = tmp6;
    }
    tmp6 = closure_3(`Symbol.${arg0}`);
  }
  return closure_2[arg0];
};
