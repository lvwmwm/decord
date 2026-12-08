// Module ID: 16153
// Function ID: 16154
// Dependencies: [16154, 16156, 16163, 16186, 16174, 16188, 16184, 16189]

// Module 16153
import _mod16154 from "module_16154" /* 16154 */;
import _mod16156 from "module_16156" /* 16156 */;
import _mod16163 from "module_16163" /* 16163 */;
import _mod16174 from "module_16174" /* 16174 */;
import _mod16184 from "module_16184" /* 16184 */;
import _mod16186 from "module_16186" /* 16186 */;
import _mod16188 from "module_16188" /* 16188 */;
import propertyIsEnumerable from "propertyIsEnumerable" /* 16189 */;

if (!_mod16154) {
  getOwnPropertyDescriptor = function getOwnPropertyDescriptor(arg0, arg1) {
    const tmp3 = _mod16156(arg0);
    const tmp4 = _mod16163(arg1);
    if (!_mod16186) {
      if (_mod16174(tmp3, tmp4)) {
        const tmpResult = _mod16188;
        const tmpResult2 = _mod16184;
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
