// Module ID: 16321
// Function ID: 16322
// Name: defineProperty2
// Dependencies: [16270, 16322, 16319, 16279, 16302]

// Module 16321 (defineProperty2)
import _mod16270 from "module_16270" /* 16270 */;
import _mod16279 from "module_16279" /* 16279 */;
import _mod16302 from "module_16302" /* 16302 */;
import _mod16319 from "module_16319" /* 16319 */;
import _mod16322 from "module_16322" /* 16322 */;

let defineProperty2;
const enumerable = "enumerable";
const configurable = "configurable";
const writable = "writable";
if (_mod16270) {
  if (_mod16322) {
    defineProperty = function defineProperty(fn, arg1, value) {
      _mod16319(fn);
      const tmp2 = _mod16279(arg1);
      _mod16319(value);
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
    _mod16319(arg0);
    const tmp2 = _mod16279(arg1);
    _mod16319(value);
    if (!_mod16302) {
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
