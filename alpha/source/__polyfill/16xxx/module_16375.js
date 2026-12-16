// Module ID: 16375
// Function ID: 16376
// Dependencies: [16376, 16379, 16361, 16383, 16384, 16380]

// Module 16375
import _mod16361 from "module_16361" /* 16361 */;
import _mod16376 from "module_16376" /* 16376 */;
import _mod16380 from "module_16380" /* 16380 */;
import _mod16383 from "module_16383" /* 16383 */;
import _mod16384 from "module_16384" /* 16384 */;
import prop from "module_16379" /* 16379 */;

let tmp2;
let closure_2 = _mod16376("wks");
const _Symbol = _mod16361.Symbol;
if (prop) {
  tmp2 = _Symbol.for || _mod16361.Symbol;
  const tmp3 = _Symbol.for || _mod16361.Symbol;
} else {
  tmp2 = _Symbol && _mod16361.Symbol.withoutSetter || _mod16383;
}
let closure_3 = tmp2;

export default (arg0) => {
  if (!_mod16384(closure_2, arg0)) {
    if (_mod16380) {
      let tmp6;
      const tmpResult = _mod16384;
      if (tmpResult(_mod16361.Symbol, arg0)) {
        tmp6 = tmp(16361).Symbol[arg0];
      }
      closure_2[arg0] = tmp6;
    }
    tmp6 = closure_3(`Symbol.${arg0}`);
  }
  return closure_2[arg0];
};
