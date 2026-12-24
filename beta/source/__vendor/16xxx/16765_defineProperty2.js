// Module ID: 16765
// Function ID: 16766
// Name: defineProperty2
// Dependencies: [16714, 16766, 16763, 16723, 16746]

// Module 16765 (defineProperty2)
import _mod16714 from "module_16714" /* 16714 */;
import _mod16723 from "module_16723" /* 16723 */;
import _mod16746 from "module_16746" /* 16746 */;
import _mod16763 from "module_16763" /* 16763 */;
import _mod16766 from "module_16766" /* 16766 */;

let defineProperty2;
const enumerable = "enumerable";
const configurable = "configurable";
const writable = "writable";
if (_mod16714) {
  if (_mod16766) {
    defineProperty = function defineProperty(fn, arg1, value) {
      _mod16763(fn);
      const tmp2 = _mod16723(arg1);
      _mod16763(value);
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
    _mod16763(arg0);
    const tmp2 = _mod16723(arg1);
    _mod16763(value);
    if (!_mod16746) {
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
