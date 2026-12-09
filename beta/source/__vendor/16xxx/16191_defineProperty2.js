// Module ID: 16191
// Function ID: 16192
// Name: defineProperty2
// Dependencies: [16140, 16192, 16189, 16149, 16172]

// Module 16191 (defineProperty2)
import _mod16140 from "module_16140" /* 16140 */;
import _mod16149 from "module_16149" /* 16149 */;
import _mod16172 from "module_16172" /* 16172 */;
import _mod16189 from "module_16189" /* 16189 */;
import _mod16192 from "module_16192" /* 16192 */;

let defineProperty2;
const enumerable = "enumerable";
const configurable = "configurable";
const writable = "writable";
if (_mod16140) {
  if (_mod16192) {
    defineProperty = function defineProperty(fn, arg1, value) {
      _mod16189(fn);
      const tmp2 = _mod16149(arg1);
      _mod16189(value);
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
    _mod16189(arg0);
    const tmp2 = _mod16149(arg1);
    _mod16189(value);
    if (!_mod16172) {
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
