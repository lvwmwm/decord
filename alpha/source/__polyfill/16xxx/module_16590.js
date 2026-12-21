// Module ID: 16590
// Function ID: 16591
// Dependencies: [16591, 16593, 16600, 16623, 16611, 16625, 16621, 16626]

// Module 16590
import _mod16591 from "module_16591" /* 16591 */;
import _mod16593 from "module_16593" /* 16593 */;
import _mod16600 from "module_16600" /* 16600 */;
import _mod16611 from "module_16611" /* 16611 */;
import _mod16621 from "module_16621" /* 16621 */;
import _mod16623 from "module_16623" /* 16623 */;
import _mod16625 from "module_16625" /* 16625 */;
import propertyIsEnumerable from "propertyIsEnumerable" /* 16626 */;

if (!_mod16591) {
  getOwnPropertyDescriptor = function getOwnPropertyDescriptor(arg0, arg1) {
    const tmp3 = _mod16593(arg0);
    const tmp4 = _mod16600(arg1);
    if (!_mod16623) {
      if (_mod16611(tmp3, tmp4)) {
        const tmpResult = _mod16625;
        const tmpResult2 = _mod16621;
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
