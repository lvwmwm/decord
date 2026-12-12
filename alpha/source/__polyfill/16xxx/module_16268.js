// Module ID: 16268
// Function ID: 16269
// Dependencies: [16269, 16271, 16278, 16301, 16289, 16303, 16299, 16304]

// Module 16268
import _mod16269 from "module_16269" /* 16269 */;
import _mod16271 from "module_16271" /* 16271 */;
import _mod16278 from "module_16278" /* 16278 */;
import _mod16289 from "module_16289" /* 16289 */;
import _mod16299 from "module_16299" /* 16299 */;
import _mod16301 from "module_16301" /* 16301 */;
import _mod16303 from "module_16303" /* 16303 */;
import propertyIsEnumerable from "propertyIsEnumerable" /* 16304 */;

if (!_mod16269) {
  getOwnPropertyDescriptor = function getOwnPropertyDescriptor(arg0, arg1) {
    const tmp3 = _mod16271(arg0);
    const tmp4 = _mod16278(arg1);
    if (!_mod16301) {
      if (_mod16289(tmp3, tmp4)) {
        const tmpResult = _mod16303;
        const tmpResult2 = _mod16299;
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
