// Module ID: 16725
// Function ID: 16726
// Dependencies: [16726, 16728, 16735, 16758, 16746, 16760, 16756, 16761]

// Module 16725
import _mod16726 from "module_16726" /* 16726 */;
import _mod16728 from "module_16728" /* 16728 */;
import _mod16735 from "module_16735" /* 16735 */;
import _mod16746 from "module_16746" /* 16746 */;
import _mod16756 from "module_16756" /* 16756 */;
import _mod16758 from "module_16758" /* 16758 */;
import _mod16760 from "module_16760" /* 16760 */;
import propertyIsEnumerable from "propertyIsEnumerable" /* 16761 */;

if (!_mod16726) {
  getOwnPropertyDescriptor = function getOwnPropertyDescriptor(arg0, arg1) {
    const tmp3 = _mod16728(arg0);
    const tmp4 = _mod16735(arg1);
    if (!_mod16758) {
      if (_mod16746(tmp3, tmp4)) {
        const tmpResult = _mod16760;
        const tmpResult2 = _mod16756;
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
