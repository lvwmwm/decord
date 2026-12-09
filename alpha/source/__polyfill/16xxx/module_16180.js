// Module ID: 16180
// Function ID: 16181
// Dependencies: [16181, 16183, 16190, 16213, 16201, 16215, 16211, 16216]

// Module 16180
import _mod16181 from "module_16181" /* 16181 */;
import _mod16183 from "module_16183" /* 16183 */;
import _mod16190 from "module_16190" /* 16190 */;
import _mod16201 from "module_16201" /* 16201 */;
import _mod16211 from "module_16211" /* 16211 */;
import _mod16213 from "module_16213" /* 16213 */;
import _mod16215 from "module_16215" /* 16215 */;
import propertyIsEnumerable from "propertyIsEnumerable" /* 16216 */;

if (!_mod16181) {
  getOwnPropertyDescriptor = function getOwnPropertyDescriptor(arg0, arg1) {
    const tmp3 = _mod16183(arg0);
    const tmp4 = _mod16190(arg1);
    if (!_mod16213) {
      if (_mod16201(tmp3, tmp4)) {
        const tmpResult = _mod16215;
        const tmpResult2 = _mod16211;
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
