// Module ID: 16602
// Function ID: 16603
// Dependencies: [16603, 16606, 16588, 16610, 16611, 16607]

// Module 16602
import _mod16588 from "module_16588" /* 16588 */;
import _mod16603 from "module_16603" /* 16603 */;
import _mod16607 from "module_16607" /* 16607 */;
import _mod16610 from "module_16610" /* 16610 */;
import _mod16611 from "module_16611" /* 16611 */;
import prop from "module_16606" /* 16606 */;

let tmp2;
let closure_2 = _mod16603("wks");
const _Symbol = _mod16588.Symbol;
if (prop) {
  tmp2 = _Symbol.for || _mod16588.Symbol;
  const tmp3 = _Symbol.for || _mod16588.Symbol;
} else {
  tmp2 = _Symbol && _mod16588.Symbol.withoutSetter || _mod16610;
}
let closure_3 = tmp2;

export default (arg0) => {
  if (!_mod16611(closure_2, arg0)) {
    if (_mod16607) {
      let tmp6;
      const tmpResult = _mod16611;
      if (tmpResult(_mod16588.Symbol, arg0)) {
        tmp6 = tmp(16588).Symbol[arg0];
      }
      closure_2[arg0] = tmp6;
    }
    tmp6 = closure_3(`Symbol.${arg0}`);
  }
  return closure_2[arg0];
};
