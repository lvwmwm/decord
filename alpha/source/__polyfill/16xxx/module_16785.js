// Module ID: 16785
// Function ID: 16786
// Dependencies: [16786, 16788, 16795, 16818, 16806, 16820, 16816, 16821]

// Module 16785
import _mod16786 from "module_16786" /* 16786 */;
import _mod16788 from "module_16788" /* 16788 */;
import _mod16795 from "module_16795" /* 16795 */;
import _mod16806 from "module_16806" /* 16806 */;
import _mod16816 from "module_16816" /* 16816 */;
import _mod16818 from "module_16818" /* 16818 */;
import _mod16820 from "module_16820" /* 16820 */;
import propertyIsEnumerable from "propertyIsEnumerable" /* 16821 */;

if (!_mod16786) {
  getOwnPropertyDescriptor = function getOwnPropertyDescriptor(arg0, arg1) {
    const tmp3 = _mod16788(arg0);
    const tmp4 = _mod16795(arg1);
    if (!_mod16818) {
      if (_mod16806(tmp3, tmp4)) {
        const tmpResult = _mod16820;
        const tmpResult2 = _mod16816;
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
