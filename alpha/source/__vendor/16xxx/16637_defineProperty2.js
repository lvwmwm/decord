// Module ID: 16637
// Function ID: 16638
// Name: defineProperty2
// Dependencies: [16586, 16638, 16635, 16595, 16618]

// Module 16637 (defineProperty2)
import _mod16586 from "module_16586" /* 16586 */;
import _mod16595 from "module_16595" /* 16595 */;
import _mod16618 from "module_16618" /* 16618 */;
import _mod16635 from "module_16635" /* 16635 */;
import _mod16638 from "module_16638" /* 16638 */;

let defineProperty2;
const enumerable = "enumerable";
const configurable = "configurable";
const writable = "writable";
if (_mod16586) {
  if (_mod16638) {
    defineProperty = function defineProperty(fn, arg1, value) {
      _mod16635(fn);
      const tmp2 = _mod16595(arg1);
      _mod16635(value);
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
    _mod16635(arg0);
    const tmp2 = _mod16595(arg1);
    _mod16635(value);
    if (!_mod16618) {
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
