// Module ID: 16715
// Function ID: 16716
// Dependencies: [16716, 16718, 16725, 16748, 16736, 16750, 16746, 16751]

// Module 16715
import _mod16716 from "module_16716" /* 16716 */;
import _mod16718 from "module_16718" /* 16718 */;
import _mod16725 from "module_16725" /* 16725 */;
import _mod16736 from "module_16736" /* 16736 */;
import _mod16746 from "module_16746" /* 16746 */;
import _mod16748 from "module_16748" /* 16748 */;
import _mod16750 from "module_16750" /* 16750 */;
import propertyIsEnumerable from "propertyIsEnumerable" /* 16751 */;

if (!_mod16716) {
  getOwnPropertyDescriptor = function getOwnPropertyDescriptor(arg0, arg1) {
    const tmp3 = _mod16718(arg0);
    const tmp4 = _mod16725(arg1);
    if (!_mod16748) {
      if (_mod16736(tmp3, tmp4)) {
        const tmpResult = _mod16750;
        const tmpResult2 = _mod16746;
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
