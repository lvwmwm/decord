// Module ID: 16141
// Function ID: 16142
// Dependencies: [16142, 16144, 16151, 16174, 16162, 16176, 16172, 16177]

// Module 16141
import _mod16142 from "module_16142" /* 16142 */;
import _mod16144 from "module_16144" /* 16144 */;
import _mod16151 from "module_16151" /* 16151 */;
import _mod16162 from "module_16162" /* 16162 */;
import _mod16172 from "module_16172" /* 16172 */;
import _mod16174 from "module_16174" /* 16174 */;
import _mod16176 from "module_16176" /* 16176 */;
import propertyIsEnumerable from "propertyIsEnumerable" /* 16177 */;

if (!_mod16142) {
  getOwnPropertyDescriptor = function getOwnPropertyDescriptor(arg0, arg1) {
    const tmp3 = _mod16144(arg0);
    const tmp4 = _mod16151(arg1);
    if (!_mod16174) {
      if (_mod16162(tmp3, tmp4)) {
        const tmpResult = _mod16176;
        const tmpResult2 = _mod16172;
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
