// Module ID: 16013
// Function ID: 16014
// Dependencies: [16014, 16016, 16023, 16046, 16034, 16048, 16044, 16049]

// Module 16013
import _mod16014 from "module_16014" /* 16014 */;
import _mod16016 from "module_16016" /* 16016 */;
import _mod16023 from "module_16023" /* 16023 */;
import _mod16034 from "module_16034" /* 16034 */;
import _mod16044 from "module_16044" /* 16044 */;
import _mod16046 from "module_16046" /* 16046 */;
import _mod16048 from "module_16048" /* 16048 */;
import propertyIsEnumerable from "propertyIsEnumerable" /* 16049 */;

if (!_mod16014) {
  getOwnPropertyDescriptor = function getOwnPropertyDescriptor(arg0, arg1) {
    const tmp3 = _mod16016(arg0);
    const tmp4 = _mod16023(arg1);
    if (!_mod16046) {
      if (_mod16034(tmp3, tmp4)) {
        const tmpResult = _mod16048;
        const tmpResult2 = _mod16044;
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
