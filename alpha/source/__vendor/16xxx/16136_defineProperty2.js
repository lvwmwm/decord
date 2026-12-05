// Module ID: 16136
// Function ID: 16137
// Name: defineProperty2
// Dependencies: [16085, 16137, 16134, 16094, 16117]

// Module 16136 (defineProperty2)
import _mod16085 from "module_16085" /* 16085 */;
import _mod16094 from "module_16094" /* 16094 */;
import _mod16117 from "module_16117" /* 16117 */;
import _mod16134 from "module_16134" /* 16134 */;
import _mod16137 from "module_16137" /* 16137 */;

let defineProperty2;
const enumerable = "enumerable";
const configurable = "configurable";
const writable = "writable";
if (_mod16085) {
  if (_mod16137) {
    defineProperty = function defineProperty(fn, arg1, value) {
      _mod16134(fn);
      const tmp2 = _mod16094(arg1);
      _mod16134(value);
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
    _mod16134(arg0);
    const tmp2 = _mod16094(arg1);
    _mod16134(value);
    if (!_mod16117) {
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
