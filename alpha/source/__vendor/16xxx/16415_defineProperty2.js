// Module ID: 16415
// Function ID: 16416
// Name: defineProperty2
// Dependencies: [16364, 16416, 16413, 16373, 16396]

// Module 16415 (defineProperty2)
import _mod16364 from "module_16364" /* 16364 */;
import _mod16373 from "module_16373" /* 16373 */;
import _mod16396 from "module_16396" /* 16396 */;
import _mod16413 from "module_16413" /* 16413 */;
import _mod16416 from "module_16416" /* 16416 */;

let defineProperty2;
const enumerable = "enumerable";
const configurable = "configurable";
const writable = "writable";
if (_mod16364) {
  if (_mod16416) {
    defineProperty = function defineProperty(fn, arg1, value) {
      _mod16413(fn);
      const tmp2 = _mod16373(arg1);
      _mod16413(value);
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
    _mod16413(arg0);
    const tmp2 = _mod16373(arg1);
    _mod16413(value);
    if (!_mod16396) {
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
