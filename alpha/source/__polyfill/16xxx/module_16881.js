// Module ID: 16881
// Function ID: 16882
// Dependencies: [16882, 16885, 16867, 16889, 16890, 16886]

// Module 16881
import _mod16867 from "module_16867" /* 16867 */;
import _mod16882 from "module_16882" /* 16882 */;
import _mod16886 from "module_16886" /* 16886 */;
import _mod16889 from "module_16889" /* 16889 */;
import _mod16890 from "module_16890" /* 16890 */;
import prop from "module_16885" /* 16885 */;

let tmp2;
let closure_2 = _mod16882("wks");
const _Symbol = _mod16867.Symbol;
if (prop) {
  tmp2 = _Symbol.for || _mod16867.Symbol;
  const tmp3 = _Symbol.for || _mod16867.Symbol;
} else {
  tmp2 = _Symbol && _mod16867.Symbol.withoutSetter || _mod16889;
}
let closure_3 = tmp2;

export default (arg0) => {
  if (!_mod16890(closure_2, arg0)) {
    if (_mod16886) {
      let tmp6;
      const tmpResult = _mod16890;
      if (tmpResult(_mod16867.Symbol, arg0)) {
        tmp6 = tmp(16867).Symbol[arg0];
      }
      closure_2[arg0] = tmp6;
    }
    tmp6 = closure_3(`Symbol.${arg0}`);
  }
  return closure_2[arg0];
};
