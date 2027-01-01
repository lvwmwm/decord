// Module ID: 16935
// Function ID: 16936
// Name: defineProperty2
// Dependencies: [16884, 16936, 16933, 16893, 16916]

// Module 16935 (defineProperty2)
import _mod16884 from "module_16884" /* 16884 */;
import _mod16893 from "module_16893" /* 16893 */;
import _mod16916 from "module_16916" /* 16916 */;
import _mod16933 from "module_16933" /* 16933 */;
import _mod16936 from "module_16936" /* 16936 */;

let defineProperty2;
const enumerable = "enumerable";
const configurable = "configurable";
const writable = "writable";
if (_mod16884) {
  if (_mod16936) {
    defineProperty = function defineProperty(fn, arg1, value) {
      _mod16933(fn);
      const tmp2 = _mod16893(arg1);
      _mod16933(value);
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
    _mod16933(arg0);
    const tmp2 = _mod16893(arg1);
    _mod16933(value);
    if (!_mod16916) {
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
