// Module ID: 15743
// Function ID: 15744
// Dependencies: [15744, 15746, 15753, 15776, 15764, 15778, 15774, 15779]

// Module 15743
import _mod15744 from "module_15744" /* 15744 */;
import _mod15746 from "module_15746" /* 15746 */;
import _mod15753 from "module_15753" /* 15753 */;
import _mod15764 from "module_15764" /* 15764 */;
import _mod15774 from "module_15774" /* 15774 */;
import _mod15776 from "module_15776" /* 15776 */;
import _mod15778 from "module_15778" /* 15778 */;
import propertyIsEnumerable from "propertyIsEnumerable" /* 15779 */;

if (!_mod15744) {
  getOwnPropertyDescriptor = function getOwnPropertyDescriptor(arg0, arg1) {
    const tmp3 = _mod15746(arg0);
    const tmp4 = _mod15753(arg1);
    if (!_mod15776) {
      if (_mod15764(tmp3, tmp4)) {
        const tmpResult = _mod15778;
        const tmpResult2 = _mod15774;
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
