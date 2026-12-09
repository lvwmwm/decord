// Module ID: 15852
// Function ID: 15853
// Name: defineProperty2
// Dependencies: [15801, 15853, 15850, 15810, 15833]

// Module 15852 (defineProperty2)
import _mod15801 from "module_15801" /* 15801 */;
import _mod15810 from "module_15810" /* 15810 */;
import _mod15833 from "module_15833" /* 15833 */;
import _mod15850 from "module_15850" /* 15850 */;
import _mod15853 from "module_15853" /* 15853 */;

let defineProperty2;
const enumerable = "enumerable";
const configurable = "configurable";
const writable = "writable";
if (_mod15801) {
  if (_mod15853) {
    defineProperty = function defineProperty(fn, arg1, value) {
      _mod15850(fn);
      const tmp2 = _mod15810(arg1);
      _mod15850(value);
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
    _mod15850(arg0);
    const tmp2 = _mod15810(arg1);
    _mod15850(value);
    if (!_mod15833) {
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
