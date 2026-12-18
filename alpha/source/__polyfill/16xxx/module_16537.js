// Module ID: 16537
// Function ID: 16538
// Dependencies: [16538, 16541, 16523, 16545, 16546, 16542]

// Module 16537
import _mod16523 from "module_16523" /* 16523 */;
import _mod16538 from "module_16538" /* 16538 */;
import _mod16542 from "module_16542" /* 16542 */;
import _mod16545 from "module_16545" /* 16545 */;
import _mod16546 from "module_16546" /* 16546 */;
import prop from "module_16541" /* 16541 */;

let tmp2;
let closure_2 = _mod16538("wks");
const _Symbol = _mod16523.Symbol;
if (prop) {
  tmp2 = _Symbol.for || _mod16523.Symbol;
  const tmp3 = _Symbol.for || _mod16523.Symbol;
} else {
  tmp2 = _Symbol && _mod16523.Symbol.withoutSetter || _mod16545;
}
let closure_3 = tmp2;

export default (arg0) => {
  if (!_mod16546(closure_2, arg0)) {
    if (_mod16542) {
      let tmp6;
      const tmpResult = _mod16546;
      if (tmpResult(_mod16523.Symbol, arg0)) {
        tmp6 = tmp(16523).Symbol[arg0];
      }
      closure_2[arg0] = tmp6;
    }
    tmp6 = closure_3(`Symbol.${arg0}`);
  }
  return closure_2[arg0];
};
