// Module ID: 16921
// Function ID: 16922
// Name: defineProperty2
// Dependencies: [16870, 16922, 16919, 16879, 16902]

// Module 16921 (defineProperty2)
import _mod16870 from "module_16870" /* 16870 */;
import _mod16879 from "module_16879" /* 16879 */;
import _mod16902 from "module_16902" /* 16902 */;
import _mod16919 from "module_16919" /* 16919 */;
import _mod16922 from "module_16922" /* 16922 */;

let defineProperty2;
const enumerable = "enumerable";
const configurable = "configurable";
const writable = "writable";
if (_mod16870) {
  if (_mod16922) {
    defineProperty = function defineProperty(fn, arg1, value) {
      _mod16919(fn);
      const tmp2 = _mod16879(arg1);
      _mod16919(value);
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
    _mod16919(arg0);
    const tmp2 = _mod16879(arg1);
    _mod16919(value);
    if (!_mod16902) {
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
