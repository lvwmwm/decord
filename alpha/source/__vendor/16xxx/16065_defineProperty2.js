// Module ID: 16065
// Function ID: 16066
// Name: defineProperty2
// Dependencies: [16014, 16066, 16063, 16023, 16046]

// Module 16065 (defineProperty2)
import _mod16014 from "module_16014" /* 16014 */;
import _mod16023 from "module_16023" /* 16023 */;
import _mod16046 from "module_16046" /* 16046 */;
import _mod16063 from "module_16063" /* 16063 */;
import _mod16066 from "module_16066" /* 16066 */;

let defineProperty2;
const enumerable = "enumerable";
const configurable = "configurable";
const writable = "writable";
if (_mod16014) {
  if (_mod16066) {
    defineProperty = function defineProperty(fn, arg1, value) {
      _mod16063(fn);
      const tmp2 = _mod16023(arg1);
      _mod16063(value);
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
    _mod16063(arg0);
    const tmp2 = _mod16023(arg1);
    _mod16063(value);
    if (!_mod16046) {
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
