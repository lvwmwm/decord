// Module ID: 16734
// Function ID: 16735
// Dependencies: [16735, 16737, 16744, 16767, 16755, 16769, 16765, 16770]

// Module 16734
import _mod16735 from "module_16735" /* 16735 */;
import _mod16737 from "module_16737" /* 16737 */;
import _mod16744 from "module_16744" /* 16744 */;
import _mod16755 from "module_16755" /* 16755 */;
import _mod16765 from "module_16765" /* 16765 */;
import _mod16767 from "module_16767" /* 16767 */;
import _mod16769 from "module_16769" /* 16769 */;
import propertyIsEnumerable from "propertyIsEnumerable" /* 16770 */;

if (!_mod16735) {
  getOwnPropertyDescriptor = function getOwnPropertyDescriptor(arg0, arg1) {
    const tmp3 = _mod16737(arg0);
    const tmp4 = _mod16744(arg1);
    if (!_mod16767) {
      if (_mod16755(tmp3, tmp4)) {
        const tmpResult = _mod16769;
        const tmpResult2 = _mod16765;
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
