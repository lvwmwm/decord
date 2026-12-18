// Module ID: 16577
// Function ID: 16578
// Name: defineProperty2
// Dependencies: [16526, 16578, 16575, 16535, 16558]

// Module 16577 (defineProperty2)
import _mod16526 from "module_16526" /* 16526 */;
import _mod16535 from "module_16535" /* 16535 */;
import _mod16558 from "module_16558" /* 16558 */;
import _mod16575 from "module_16575" /* 16575 */;
import _mod16578 from "module_16578" /* 16578 */;

let defineProperty2;
const enumerable = "enumerable";
const configurable = "configurable";
const writable = "writable";
if (_mod16526) {
  if (_mod16578) {
    defineProperty = function defineProperty(fn, arg1, value) {
      _mod16575(fn);
      const tmp2 = _mod16535(arg1);
      _mod16575(value);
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
    _mod16575(arg0);
    const tmp2 = _mod16535(arg1);
    _mod16575(value);
    if (!_mod16558) {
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
