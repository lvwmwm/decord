// Module ID: 16594
// Function ID: 16595
// Dependencies: [16595, 16598, 16580, 16602, 16603, 16599]

// Module 16594
import _mod16580 from "module_16580" /* 16580 */;
import _mod16595 from "module_16595" /* 16595 */;
import _mod16599 from "module_16599" /* 16599 */;
import _mod16602 from "module_16602" /* 16602 */;
import _mod16603 from "module_16603" /* 16603 */;
import prop from "module_16598" /* 16598 */;

let tmp2;
let closure_2 = _mod16595("wks");
const _Symbol = _mod16580.Symbol;
if (prop) {
  tmp2 = _Symbol.for || _mod16580.Symbol;
  const tmp3 = _Symbol.for || _mod16580.Symbol;
} else {
  tmp2 = _Symbol && _mod16580.Symbol.withoutSetter || _mod16602;
}
let closure_3 = tmp2;

export default (arg0) => {
  if (!_mod16603(closure_2, arg0)) {
    if (_mod16599) {
      let tmp6;
      const tmpResult = _mod16603;
      if (tmpResult(_mod16580.Symbol, arg0)) {
        tmp6 = tmp(16580).Symbol[arg0];
      }
      closure_2[arg0] = tmp6;
    }
    tmp6 = closure_3(`Symbol.${arg0}`);
  }
  return closure_2[arg0];
};
