// Module ID: 16860
// Function ID: 16861
// Dependencies: [16861, 16864, 16846, 16868, 16869, 16865]

// Module 16860
import _mod16846 from "module_16846" /* 16846 */;
import _mod16861 from "module_16861" /* 16861 */;
import _mod16865 from "module_16865" /* 16865 */;
import _mod16868 from "module_16868" /* 16868 */;
import _mod16869 from "module_16869" /* 16869 */;
import prop from "module_16864" /* 16864 */;

let tmp2;
let closure_2 = _mod16861("wks");
const _Symbol = _mod16846.Symbol;
if (prop) {
  tmp2 = _Symbol.for || _mod16846.Symbol;
  const tmp3 = _Symbol.for || _mod16846.Symbol;
} else {
  tmp2 = _Symbol && _mod16846.Symbol.withoutSetter || _mod16868;
}
let closure_3 = tmp2;

export default (arg0) => {
  if (!_mod16869(closure_2, arg0)) {
    if (_mod16865) {
      let tmp6;
      const tmpResult = _mod16869;
      if (tmpResult(_mod16846.Symbol, arg0)) {
        tmp6 = tmp(16846).Symbol[arg0];
      }
      closure_2[arg0] = tmp6;
    }
    tmp6 = closure_3(`Symbol.${arg0}`);
  }
  return closure_2[arg0];
};
