// Module ID: 15800
// Function ID: 15801
// Dependencies: [15801, 15803, 15810, 15833, 15821, 15835, 15831, 15836]

// Module 15800
import _mod15801 from "module_15801" /* 15801 */;
import _mod15803 from "module_15803" /* 15803 */;
import _mod15810 from "module_15810" /* 15810 */;
import _mod15821 from "module_15821" /* 15821 */;
import _mod15831 from "module_15831" /* 15831 */;
import _mod15833 from "module_15833" /* 15833 */;
import _mod15835 from "module_15835" /* 15835 */;
import propertyIsEnumerable from "propertyIsEnumerable" /* 15836 */;

if (!_mod15801) {
  getOwnPropertyDescriptor = function getOwnPropertyDescriptor(arg0, arg1) {
    const tmp3 = _mod15803(arg0);
    const tmp4 = _mod15810(arg1);
    if (!_mod15833) {
      if (_mod15821(tmp3, tmp4)) {
        const tmpResult = _mod15835;
        const tmpResult2 = _mod15831;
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
