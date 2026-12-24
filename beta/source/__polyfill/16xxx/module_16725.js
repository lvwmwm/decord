// Module ID: 16725
// Function ID: 16726
// Dependencies: [16726, 16729, 16711, 16733, 16734, 16730]

// Module 16725
import _mod16711 from "module_16711" /* 16711 */;
import _mod16726 from "module_16726" /* 16726 */;
import _mod16730 from "module_16730" /* 16730 */;
import _mod16733 from "module_16733" /* 16733 */;
import _mod16734 from "module_16734" /* 16734 */;
import prop from "module_16729" /* 16729 */;

let tmp2;
let closure_2 = _mod16726("wks");
const _Symbol = _mod16711.Symbol;
if (prop) {
  tmp2 = _Symbol.for || _mod16711.Symbol;
  const tmp3 = _Symbol.for || _mod16711.Symbol;
} else {
  tmp2 = _Symbol && _mod16711.Symbol.withoutSetter || _mod16733;
}
let closure_3 = tmp2;

export default (arg0) => {
  if (!_mod16734(closure_2, arg0)) {
    if (_mod16730) {
      let tmp6;
      const tmpResult = _mod16734;
      if (tmpResult(_mod16711.Symbol, arg0)) {
        tmp6 = tmp(16711).Symbol[arg0];
      }
      closure_2[arg0] = tmp6;
    }
    tmp6 = closure_3(`Symbol.${arg0}`);
  }
  return closure_2[arg0];
};
