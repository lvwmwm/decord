// Module ID: 16642
// Function ID: 16643
// Name: defineProperty2
// Dependencies: [16591, 16643, 16640, 16600, 16623]

// Module 16642 (defineProperty2)
import _mod16591 from "module_16591" /* 16591 */;
import _mod16600 from "module_16600" /* 16600 */;
import _mod16623 from "module_16623" /* 16623 */;
import _mod16640 from "module_16640" /* 16640 */;
import _mod16643 from "module_16643" /* 16643 */;

let defineProperty2;
const enumerable = "enumerable";
const configurable = "configurable";
const writable = "writable";
if (_mod16591) {
  if (_mod16643) {
    defineProperty = function defineProperty(fn, arg1, value) {
      _mod16640(fn);
      const tmp2 = _mod16600(arg1);
      _mod16640(value);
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
    _mod16640(arg0);
    const tmp2 = _mod16600(arg1);
    _mod16640(value);
    if (!_mod16623) {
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
