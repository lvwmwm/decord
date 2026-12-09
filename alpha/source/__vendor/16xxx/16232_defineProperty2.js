// Module ID: 16232
// Function ID: 16233
// Name: defineProperty2
// Dependencies: [16181, 16233, 16230, 16190, 16213]

// Module 16232 (defineProperty2)
import _mod16181 from "module_16181" /* 16181 */;
import _mod16190 from "module_16190" /* 16190 */;
import _mod16213 from "module_16213" /* 16213 */;
import _mod16230 from "module_16230" /* 16230 */;
import _mod16233 from "module_16233" /* 16233 */;

let defineProperty2;
const enumerable = "enumerable";
const configurable = "configurable";
const writable = "writable";
if (_mod16181) {
  if (_mod16233) {
    defineProperty = function defineProperty(fn, arg1, value) {
      _mod16230(fn);
      const tmp2 = _mod16190(arg1);
      _mod16230(value);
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
    _mod16230(arg0);
    const tmp2 = _mod16190(arg1);
    _mod16230(value);
    if (!_mod16213) {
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
