// Module ID: 16025
// Function ID: 16026
// Dependencies: [16026, 16029, 16011, 16033, 16034, 16030]

// Module 16025
import _mod16011 from "module_16011" /* 16011 */;
import _mod16026 from "module_16026" /* 16026 */;
import _mod16030 from "module_16030" /* 16030 */;
import _mod16033 from "module_16033" /* 16033 */;
import _mod16034 from "module_16034" /* 16034 */;
import prop from "module_16029" /* 16029 */;

let tmp2;
let closure_2 = _mod16026("wks");
const _Symbol = _mod16011.Symbol;
if (prop) {
  tmp2 = _Symbol.for || _mod16011.Symbol;
  const tmp3 = _Symbol.for || _mod16011.Symbol;
} else {
  tmp2 = _Symbol && _mod16011.Symbol.withoutSetter || _mod16033;
}
let closure_3 = tmp2;

export default (arg0) => {
  if (!_mod16034(closure_2, arg0)) {
    if (_mod16030) {
      let tmp6;
      const tmpResult = _mod16034;
      if (tmpResult(_mod16011.Symbol, arg0)) {
        tmp6 = tmp(16011).Symbol[arg0];
      }
      closure_2[arg0] = tmp6;
    }
    tmp6 = closure_3(`Symbol.${arg0}`);
  }
  return closure_2[arg0];
};
