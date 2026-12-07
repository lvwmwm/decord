// Module ID: 16192
// Function ID: 16193
// Name: defineProperty2
// Dependencies: [16141, 16193, 16190, 16150, 16173]

// Module 16192 (defineProperty2)
import _mod16141 from "module_16141" /* 16141 */;
import _mod16150 from "module_16150" /* 16150 */;
import _mod16173 from "module_16173" /* 16173 */;
import _mod16190 from "module_16190" /* 16190 */;
import _mod16193 from "module_16193" /* 16193 */;

let defineProperty2;
const enumerable = "enumerable";
const configurable = "configurable";
const writable = "writable";
if (_mod16141) {
  if (_mod16193) {
    defineProperty = function defineProperty(fn, arg1, value) {
      _mod16190(fn);
      const tmp2 = _mod16150(arg1);
      _mod16190(value);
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
    _mod16190(arg0);
    const tmp2 = _mod16150(arg1);
    _mod16190(value);
    if (!_mod16173) {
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
