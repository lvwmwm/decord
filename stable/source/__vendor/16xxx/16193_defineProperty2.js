// Module ID: 16193
// Function ID: 16194
// Name: defineProperty2
// Dependencies: [16142, 16194, 16191, 16151, 16174]

// Module 16193 (defineProperty2)
import _mod16142 from "module_16142" /* 16142 */;
import _mod16151 from "module_16151" /* 16151 */;
import _mod16174 from "module_16174" /* 16174 */;
import _mod16191 from "module_16191" /* 16191 */;
import _mod16194 from "module_16194" /* 16194 */;

let defineProperty2;
const enumerable = "enumerable";
const configurable = "configurable";
const writable = "writable";
if (_mod16142) {
  if (_mod16194) {
    defineProperty = function defineProperty(fn, arg1, value) {
      _mod16191(fn);
      const tmp2 = _mod16151(arg1);
      _mod16191(value);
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
    _mod16191(arg0);
    const tmp2 = _mod16151(arg1);
    _mod16191(value);
    if (!_mod16174) {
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
