// Module ID: 16205
// Function ID: 16206
// Name: defineProperty2
// Dependencies: [16154, 16206, 16203, 16163, 16186]

// Module 16205 (defineProperty2)
import _mod16154 from "module_16154" /* 16154 */;
import _mod16163 from "module_16163" /* 16163 */;
import _mod16186 from "module_16186" /* 16186 */;
import _mod16203 from "module_16203" /* 16203 */;
import _mod16206 from "module_16206" /* 16206 */;

let defineProperty2;
const enumerable = "enumerable";
const configurable = "configurable";
const writable = "writable";
if (_mod16154) {
  if (_mod16206) {
    defineProperty = function defineProperty(fn, arg1, value) {
      _mod16203(fn);
      const tmp2 = _mod16163(arg1);
      _mod16203(value);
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
    _mod16203(arg0);
    const tmp2 = _mod16163(arg1);
    _mod16203(value);
    if (!_mod16186) {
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
