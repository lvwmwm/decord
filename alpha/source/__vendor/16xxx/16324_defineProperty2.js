// Module ID: 16324
// Function ID: 16325
// Name: defineProperty2
// Dependencies: [16273, 16325, 16322, 16282, 16305]

// Module 16324 (defineProperty2)
import _mod16273 from "module_16273" /* 16273 */;
import _mod16282 from "module_16282" /* 16282 */;
import _mod16305 from "module_16305" /* 16305 */;
import _mod16322 from "module_16322" /* 16322 */;
import _mod16325 from "module_16325" /* 16325 */;

let defineProperty2;
const enumerable = "enumerable";
const configurable = "configurable";
const writable = "writable";
if (_mod16273) {
  if (_mod16325) {
    defineProperty = function defineProperty(fn, arg1, value) {
      _mod16322(fn);
      const tmp2 = _mod16282(arg1);
      _mod16322(value);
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
    _mod16322(arg0);
    const tmp2 = _mod16282(arg1);
    _mod16322(value);
    if (!_mod16305) {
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
