// Module ID: 16274
// Function ID: 16275
// Name: defineProperty2
// Dependencies: [16223, 16275, 16272, 16232, 16255]

// Module 16274 (defineProperty2)
import _mod16223 from "module_16223" /* 16223 */;
import _mod16232 from "module_16232" /* 16232 */;
import _mod16255 from "module_16255" /* 16255 */;
import _mod16272 from "module_16272" /* 16272 */;
import _mod16275 from "module_16275" /* 16275 */;

let defineProperty2;
const enumerable = "enumerable";
const configurable = "configurable";
const writable = "writable";
if (_mod16223) {
  if (_mod16275) {
    defineProperty = function defineProperty(fn, arg1, value) {
      _mod16272(fn);
      const tmp2 = _mod16232(arg1);
      _mod16272(value);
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
    _mod16272(arg0);
    const tmp2 = _mod16232(arg1);
    _mod16272(value);
    if (!_mod16255) {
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
