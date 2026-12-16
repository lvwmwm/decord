// Module ID: 16363
// Function ID: 16364
// Dependencies: [16364, 16366, 16373, 16396, 16384, 16398, 16394, 16399]

// Module 16363
import _mod16364 from "module_16364" /* 16364 */;
import _mod16366 from "module_16366" /* 16366 */;
import _mod16373 from "module_16373" /* 16373 */;
import _mod16384 from "module_16384" /* 16384 */;
import _mod16394 from "module_16394" /* 16394 */;
import _mod16396 from "module_16396" /* 16396 */;
import _mod16398 from "module_16398" /* 16398 */;
import propertyIsEnumerable from "propertyIsEnumerable" /* 16399 */;

if (!_mod16364) {
  getOwnPropertyDescriptor = function getOwnPropertyDescriptor(arg0, arg1) {
    const tmp3 = _mod16366(arg0);
    const tmp4 = _mod16373(arg1);
    if (!_mod16396) {
      if (_mod16384(tmp3, tmp4)) {
        const tmpResult = _mod16398;
        const tmpResult2 = _mod16394;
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
