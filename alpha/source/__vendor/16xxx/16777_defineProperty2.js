// Module ID: 16777
// Function ID: 16778
// Name: defineProperty2
// Dependencies: [16726, 16778, 16775, 16735, 16758]

// Module 16777 (defineProperty2)
import _mod16726 from "module_16726" /* 16726 */;
import _mod16735 from "module_16735" /* 16735 */;
import _mod16758 from "module_16758" /* 16758 */;
import _mod16775 from "module_16775" /* 16775 */;
import _mod16778 from "module_16778" /* 16778 */;

let defineProperty2;
const enumerable = "enumerable";
const configurable = "configurable";
const writable = "writable";
if (_mod16726) {
  if (_mod16778) {
    defineProperty = function defineProperty(fn, arg1, value) {
      _mod16775(fn);
      const tmp2 = _mod16735(arg1);
      _mod16775(value);
      let tmp4 = value;
      if (typeof fn === "function") {
        tmp4 = value;
        if ("prototype" === tmp2) {
          tmp4 = value;
          if ("value" in value) {
            tmp4 = value;
            if (writable in value) {
              tmp4 = value;
              if (!value[writable]) {
                const tmp7 = getOwnPropertyDescriptor(fn, tmp2);
                tmp4 = value;
                const tmp8 = tmp7 && tmp7[writable];
                if (tmp8) {
                  fn[tmp2] = value.value;
                  tmp4 = { configurable: configurable in value ? value[configurable] : tmp7[configurable], enumerable: enumerable in value ? value[enumerable] : tmp7[enumerable], writable: false };
                  const obj = { configurable: configurable in value ? value[configurable] : tmp7[configurable], enumerable: enumerable in value ? value[enumerable] : tmp7[enumerable], writable: false };
                }
              }
            }
          }
        }
      }
      return defineProperty(fn, tmp2, tmp4);
    };
  }
  defineProperty2 = defineProperty;
} else {
  defineProperty2 = function defineProperty(arg0, arg1, value) {
    _mod16775(arg0);
    const tmp2 = _mod16735(arg1);
    _mod16775(value);
    if (!_mod16758) {
      if (!("get" in value)) {
        if (!("set" in value)) {
          if ("value" in value) {
            arg0[tmp2] = value.value;
          }
          return arg0;
        }
      }
      const self = this;
      const self2 = this;
      const tmp6 = new TypeError("Accessors not supported");
      throw tmp6;
    } else {
      try {
        return defineProperty(arg0, tmp2, value);
      } catch (err) {
      }
    }
  };
}

export const f = defineProperty2;
