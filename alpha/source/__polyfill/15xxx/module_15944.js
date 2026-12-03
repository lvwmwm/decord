// Module ID: 15944
// Function ID: 15945
// Dependencies: [15945, 15947, 15954, 15977, 15965, 15979, 15975, 15980]

// Module 15944
import _mod15945 from "module_15945" /* 15945 */;
import _mod15947 from "module_15947" /* 15947 */;
import _mod15954 from "module_15954" /* 15954 */;
import _mod15965 from "module_15965" /* 15965 */;
import _mod15975 from "module_15975" /* 15975 */;
import _mod15977 from "module_15977" /* 15977 */;
import _mod15979 from "module_15979" /* 15979 */;
import propertyIsEnumerable from "propertyIsEnumerable" /* 15980 */;

if (!_mod15945) {
  getOwnPropertyDescriptor = function getOwnPropertyDescriptor(arg0, arg1) {
    const tmp3 = _mod15947(arg0);
    const tmp4 = _mod15954(arg1);
    if (!_mod15977) {
      if (_mod15965(tmp3, tmp4)) {
        const tmpResult = _mod15979;
        const tmpResult2 = _mod15975;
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
