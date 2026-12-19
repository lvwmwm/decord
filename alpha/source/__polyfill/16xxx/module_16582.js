// Module ID: 16582
// Function ID: 16583
// Dependencies: [16583, 16585, 16592, 16615, 16603, 16617, 16613, 16618]

// Module 16582
import _mod16583 from "module_16583" /* 16583 */;
import _mod16585 from "module_16585" /* 16585 */;
import _mod16592 from "module_16592" /* 16592 */;
import _mod16603 from "module_16603" /* 16603 */;
import _mod16613 from "module_16613" /* 16613 */;
import _mod16615 from "module_16615" /* 16615 */;
import _mod16617 from "module_16617" /* 16617 */;
import propertyIsEnumerable from "propertyIsEnumerable" /* 16618 */;

if (!_mod16583) {
  getOwnPropertyDescriptor = function getOwnPropertyDescriptor(arg0, arg1) {
    const tmp3 = _mod16585(arg0);
    const tmp4 = _mod16592(arg1);
    if (!_mod16615) {
      if (_mod16603(tmp3, tmp4)) {
        const tmpResult = _mod16617;
        const tmpResult2 = _mod16613;
        return tmpResult(!tmpResult2(propertyIsEnumerable.f, tmp3, tmp4), tmp3[tmp4]);
      }
    } else {
      try {
        return getOwnPropertyDescriptor(tmp3, tmp4);
      } catch (err) {
      }
    }
  };
}

export const f = getOwnPropertyDescriptor;
