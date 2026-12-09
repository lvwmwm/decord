// Module ID: 16139
// Function ID: 16140
// Dependencies: [16140, 16142, 16149, 16172, 16160, 16174, 16170, 16175]

// Module 16139
import _mod16140 from "module_16140" /* 16140 */;
import _mod16142 from "module_16142" /* 16142 */;
import _mod16149 from "module_16149" /* 16149 */;
import _mod16160 from "module_16160" /* 16160 */;
import _mod16170 from "module_16170" /* 16170 */;
import _mod16172 from "module_16172" /* 16172 */;
import _mod16174 from "module_16174" /* 16174 */;
import propertyIsEnumerable from "propertyIsEnumerable" /* 16175 */;

if (!_mod16140) {
  getOwnPropertyDescriptor = function getOwnPropertyDescriptor(arg0, arg1) {
    const tmp3 = _mod16142(arg0);
    const tmp4 = _mod16149(arg1);
    if (!_mod16172) {
      if (_mod16160(tmp3, tmp4)) {
        const tmpResult = _mod16174;
        const tmpResult2 = _mod16170;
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
