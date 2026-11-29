// Module ID: 15742
// Function ID: 15743
// Dependencies: [15743, 15745, 15752, 15775, 15763, 15777, 15773, 15778]

// Module 15742
import _mod15743 from "module_15743" /* 15743 */;
import _mod15745 from "module_15745" /* 15745 */;
import _mod15752 from "module_15752" /* 15752 */;
import _mod15763 from "module_15763" /* 15763 */;
import _mod15773 from "module_15773" /* 15773 */;
import _mod15775 from "module_15775" /* 15775 */;
import _mod15777 from "module_15777" /* 15777 */;
import propertyIsEnumerable from "propertyIsEnumerable" /* 15778 */;

if (!_mod15743) {
  getOwnPropertyDescriptor = function getOwnPropertyDescriptor(arg0, arg1) {
    const tmp3 = _mod15745(arg0);
    const tmp4 = _mod15752(arg1);
    if (!_mod15775) {
      if (_mod15763(tmp3, tmp4)) {
        const tmpResult = _mod15777;
        const tmpResult2 = _mod15773;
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
