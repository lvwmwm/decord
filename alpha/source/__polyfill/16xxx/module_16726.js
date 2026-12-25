// Module ID: 16726
// Function ID: 16727
// Dependencies: [16727, 16729, 16736, 16759, 16747, 16761, 16757, 16762]

// Module 16726
import _mod16727 from "module_16727" /* 16727 */;
import _mod16729 from "module_16729" /* 16729 */;
import _mod16736 from "module_16736" /* 16736 */;
import _mod16747 from "module_16747" /* 16747 */;
import _mod16757 from "module_16757" /* 16757 */;
import _mod16759 from "module_16759" /* 16759 */;
import _mod16761 from "module_16761" /* 16761 */;
import propertyIsEnumerable from "propertyIsEnumerable" /* 16762 */;

if (!_mod16727) {
  getOwnPropertyDescriptor = function getOwnPropertyDescriptor(arg0, arg1) {
    const tmp3 = _mod16729(arg0);
    const tmp4 = _mod16736(arg1);
    if (!_mod16759) {
      if (_mod16747(tmp3, tmp4)) {
        const tmpResult = _mod16761;
        const tmpResult2 = _mod16757;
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
