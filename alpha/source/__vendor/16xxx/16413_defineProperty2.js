// Module ID: 16413
// Function ID: 16414
// Name: defineProperty2
// Dependencies: [16362, 16414, 16411, 16371, 16394]

// Module 16413 (defineProperty2)
import _mod16362 from "module_16362" /* 16362 */;
import _mod16371 from "module_16371" /* 16371 */;
import _mod16394 from "module_16394" /* 16394 */;
import _mod16411 from "module_16411" /* 16411 */;
import _mod16414 from "module_16414" /* 16414 */;

let defineProperty2;
const enumerable = "enumerable";
const configurable = "configurable";
const writable = "writable";
if (_mod16362) {
  if (_mod16414) {
    defineProperty = function defineProperty(fn, arg1, value) {
      _mod16411(fn);
      const tmp2 = _mod16371(arg1);
      _mod16411(value);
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
    _mod16411(arg0);
    const tmp2 = _mod16371(arg1);
    _mod16411(value);
    if (!_mod16394) {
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
