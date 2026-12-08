// Module ID: 16165
// Function ID: 16166
// Dependencies: [16166, 16169, 16151, 16173, 16174, 16170]

// Module 16165
import _mod16151 from "module_16151" /* 16151 */;
import _mod16166 from "module_16166" /* 16166 */;
import _mod16170 from "module_16170" /* 16170 */;
import _mod16173 from "module_16173" /* 16173 */;
import _mod16174 from "module_16174" /* 16174 */;
import prop from "module_16169" /* 16169 */;

let tmp2;
let closure_2 = _mod16166("wks");
const _Symbol = _mod16151.Symbol;
if (prop) {
  tmp2 = _Symbol.for || _mod16151.Symbol;
  const tmp3 = _Symbol.for || _mod16151.Symbol;
} else {
  tmp2 = _Symbol && _mod16151.Symbol.withoutSetter || _mod16173;
}
let closure_3 = tmp2;

export default (arg0) => {
  if (!_mod16174(closure_2, arg0)) {
    if (_mod16170) {
      let tmp6;
      const tmpResult = _mod16174;
      if (tmpResult(_mod16151.Symbol, arg0)) {
        tmp6 = tmp(16151).Symbol[arg0];
      }
      closure_2[arg0] = tmp6;
    }
    tmp6 = closure_3(`Symbol.${arg0}`);
  }
  return closure_2[arg0];
};
