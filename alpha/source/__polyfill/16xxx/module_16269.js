// Module ID: 16269
// Function ID: 16270
// Dependencies: [16270, 16272, 16279, 16302, 16290, 16304, 16300, 16305]

// Module 16269
import _mod16270 from "module_16270" /* 16270 */;
import _mod16272 from "module_16272" /* 16272 */;
import _mod16279 from "module_16279" /* 16279 */;
import _mod16290 from "module_16290" /* 16290 */;
import _mod16300 from "module_16300" /* 16300 */;
import _mod16302 from "module_16302" /* 16302 */;
import _mod16304 from "module_16304" /* 16304 */;
import propertyIsEnumerable from "propertyIsEnumerable" /* 16305 */;

if (!_mod16270) {
  getOwnPropertyDescriptor = function getOwnPropertyDescriptor(arg0, arg1) {
    const tmp3 = _mod16272(arg0);
    const tmp4 = _mod16279(arg1);
    if (!_mod16302) {
      if (_mod16290(tmp3, tmp4)) {
        const tmpResult = _mod16304;
        const tmpResult2 = _mod16300;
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
