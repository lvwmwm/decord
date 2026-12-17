// Module ID: 16402
// Function ID: 16403
// Dependencies: [16403, 16405, 16412, 16435, 16423, 16437, 16433, 16438]

// Module 16402
import _mod16403 from "module_16403" /* 16403 */;
import _mod16405 from "module_16405" /* 16405 */;
import _mod16412 from "module_16412" /* 16412 */;
import _mod16423 from "module_16423" /* 16423 */;
import _mod16433 from "module_16433" /* 16433 */;
import _mod16435 from "module_16435" /* 16435 */;
import _mod16437 from "module_16437" /* 16437 */;
import propertyIsEnumerable from "propertyIsEnumerable" /* 16438 */;

if (!_mod16403) {
  getOwnPropertyDescriptor = function getOwnPropertyDescriptor(arg0, arg1) {
    const tmp3 = _mod16405(arg0);
    const tmp4 = _mod16412(arg1);
    if (!_mod16435) {
      if (_mod16423(tmp3, tmp4)) {
        const tmpResult = _mod16437;
        const tmpResult2 = _mod16433;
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
