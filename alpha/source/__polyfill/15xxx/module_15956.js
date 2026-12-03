// Module ID: 15956
// Function ID: 15957
// Dependencies: [15957, 15960, 15942, 15964, 15965, 15961]

// Module 15956
import _mod15942 from "module_15942" /* 15942 */;
import _mod15957 from "module_15957" /* 15957 */;
import _mod15961 from "module_15961" /* 15961 */;
import _mod15964 from "module_15964" /* 15964 */;
import _mod15965 from "module_15965" /* 15965 */;
import prop from "module_15960" /* 15960 */;

let tmp2;
let closure_2 = _mod15957("wks");
const _Symbol = _mod15942.Symbol;
if (prop) {
  tmp2 = _Symbol.for || _mod15942.Symbol;
  const tmp3 = _Symbol.for || _mod15942.Symbol;
} else {
  tmp2 = _Symbol && _mod15942.Symbol.withoutSetter || _mod15964;
}
let closure_3 = tmp2;

export default (arg0) => {
  if (!_mod15965(closure_2, arg0)) {
    if (_mod15961) {
      let tmp6;
      const tmpResult = _mod15965;
      if (tmpResult(_mod15942.Symbol, arg0)) {
        tmp6 = tmp(15942).Symbol[arg0];
      }
      closure_2[arg0] = tmp6;
    }
    tmp6 = closure_3(`Symbol.${arg0}`);
  }
  return closure_2[arg0];
};
