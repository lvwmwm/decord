// Module ID: 16064
// Function ID: 16065
// Name: defineProperty2
// Dependencies: [16013, 16065, 16062, 16022, 16045]

// Module 16064 (defineProperty2)
import _mod16013 from "module_16013" /* 16013 */;
import _mod16022 from "module_16022" /* 16022 */;
import _mod16045 from "module_16045" /* 16045 */;
import _mod16062 from "module_16062" /* 16062 */;
import _mod16065 from "module_16065" /* 16065 */;

let defineProperty2;
const enumerable = "enumerable";
const configurable = "configurable";
const writable = "writable";
if (_mod16013) {
  if (_mod16065) {
    defineProperty = function defineProperty(fn, arg1, value) {
      _mod16062(fn);
      const tmp2 = _mod16022(arg1);
      _mod16062(value);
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
    _mod16062(arg0);
    const tmp2 = _mod16022(arg1);
    _mod16062(value);
    if (!_mod16045) {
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
