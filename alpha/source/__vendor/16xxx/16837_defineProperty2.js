// Module ID: 16837
// Function ID: 16838
// Name: defineProperty2
// Dependencies: [16786, 16838, 16835, 16795, 16818]

// Module 16837 (defineProperty2)
import _mod16786 from "module_16786" /* 16786 */;
import _mod16795 from "module_16795" /* 16795 */;
import _mod16818 from "module_16818" /* 16818 */;
import _mod16835 from "module_16835" /* 16835 */;
import _mod16838 from "module_16838" /* 16838 */;

let defineProperty2;
const enumerable = "enumerable";
const configurable = "configurable";
const writable = "writable";
if (_mod16786) {
  if (_mod16838) {
    defineProperty = function defineProperty(fn, arg1, value) {
      _mod16835(fn);
      const tmp2 = _mod16795(arg1);
      _mod16835(value);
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
    _mod16835(arg0);
    const tmp2 = _mod16795(arg1);
    _mod16835(value);
    if (!_mod16818) {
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
