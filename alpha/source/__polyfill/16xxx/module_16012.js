// Module ID: 16012
// Function ID: 16013
// Dependencies: [16013, 16015, 16022, 16045, 16033, 16047, 16043, 16048]

// Module 16012
import _mod16013 from "module_16013" /* 16013 */;
import _mod16015 from "module_16015" /* 16015 */;
import _mod16022 from "module_16022" /* 16022 */;
import _mod16033 from "module_16033" /* 16033 */;
import _mod16043 from "module_16043" /* 16043 */;
import _mod16045 from "module_16045" /* 16045 */;
import _mod16047 from "module_16047" /* 16047 */;
import propertyIsEnumerable from "propertyIsEnumerable" /* 16048 */;

if (!_mod16013) {
  getOwnPropertyDescriptor = function getOwnPropertyDescriptor(arg0, arg1) {
    const tmp3 = _mod16015(arg0);
    const tmp4 = _mod16022(arg1);
    if (!_mod16045) {
      if (_mod16033(tmp3, tmp4)) {
        const tmpResult = _mod16047;
        const tmpResult2 = _mod16043;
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
