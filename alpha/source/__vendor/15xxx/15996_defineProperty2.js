// Module ID: 15996
// Function ID: 15997
// Name: defineProperty2
// Dependencies: [15945, 15997, 15994, 15954, 15977]

// Module 15996 (defineProperty2)
import _mod15945 from "module_15945" /* 15945 */;
import _mod15954 from "module_15954" /* 15954 */;
import _mod15977 from "module_15977" /* 15977 */;
import _mod15994 from "module_15994" /* 15994 */;
import _mod15997 from "module_15997" /* 15997 */;

let defineProperty2;
const enumerable = "enumerable";
const configurable = "configurable";
const writable = "writable";
if (_mod15945) {
  if (_mod15997) {
    defineProperty = function defineProperty(fn, arg1, value) {
      _mod15994(fn);
      const tmp2 = _mod15954(arg1);
      _mod15994(value);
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
    _mod15994(arg0);
    const tmp2 = _mod15954(arg1);
    _mod15994(value);
    if (!_mod15977) {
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
