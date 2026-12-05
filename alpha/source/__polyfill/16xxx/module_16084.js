// Module ID: 16084
// Function ID: 16085
// Dependencies: [16085, 16087, 16094, 16117, 16105, 16119, 16115, 16120]

// Module 16084
import _mod16085 from "module_16085" /* 16085 */;
import _mod16087 from "module_16087" /* 16087 */;
import _mod16094 from "module_16094" /* 16094 */;
import _mod16105 from "module_16105" /* 16105 */;
import _mod16115 from "module_16115" /* 16115 */;
import _mod16117 from "module_16117" /* 16117 */;
import _mod16119 from "module_16119" /* 16119 */;
import propertyIsEnumerable from "propertyIsEnumerable" /* 16120 */;

if (!_mod16085) {
  getOwnPropertyDescriptor = function getOwnPropertyDescriptor(arg0, arg1) {
    const tmp3 = _mod16087(arg0);
    const tmp4 = _mod16094(arg1);
    if (!_mod16117) {
      if (_mod16105(tmp3, tmp4)) {
        const tmpResult = _mod16119;
        const tmpResult2 = _mod16115;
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
