// Module ID: 16361
// Function ID: 16362
// Dependencies: [16362, 16364, 16371, 16394, 16382, 16396, 16392, 16397]

// Module 16361
import _mod16362 from "module_16362" /* 16362 */;
import _mod16364 from "module_16364" /* 16364 */;
import _mod16371 from "module_16371" /* 16371 */;
import _mod16382 from "module_16382" /* 16382 */;
import _mod16392 from "module_16392" /* 16392 */;
import _mod16394 from "module_16394" /* 16394 */;
import _mod16396 from "module_16396" /* 16396 */;
import propertyIsEnumerable from "propertyIsEnumerable" /* 16397 */;

if (!_mod16362) {
  getOwnPropertyDescriptor = function getOwnPropertyDescriptor(arg0, arg1) {
    const tmp3 = _mod16364(arg0);
    const tmp4 = _mod16371(arg1);
    if (!_mod16394) {
      if (_mod16382(tmp3, tmp4)) {
        const tmpResult = _mod16396;
        const tmpResult2 = _mod16392;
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
