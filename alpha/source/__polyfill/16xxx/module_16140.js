// Module ID: 16140
// Function ID: 16141
// Dependencies: [16141, 16143, 16150, 16173, 16161, 16175, 16171, 16176]

// Module 16140
import _mod16141 from "module_16141" /* 16141 */;
import _mod16143 from "module_16143" /* 16143 */;
import _mod16150 from "module_16150" /* 16150 */;
import _mod16161 from "module_16161" /* 16161 */;
import _mod16171 from "module_16171" /* 16171 */;
import _mod16173 from "module_16173" /* 16173 */;
import _mod16175 from "module_16175" /* 16175 */;
import propertyIsEnumerable from "propertyIsEnumerable" /* 16176 */;

if (!_mod16141) {
  getOwnPropertyDescriptor = function getOwnPropertyDescriptor(arg0, arg1) {
    const tmp3 = _mod16143(arg0);
    const tmp4 = _mod16150(arg1);
    if (!_mod16173) {
      if (_mod16161(tmp3, tmp4)) {
        const tmpResult = _mod16175;
        const tmpResult2 = _mod16171;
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
