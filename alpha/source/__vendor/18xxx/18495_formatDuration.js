// Module ID: 18495
// Function ID: 18496
// Name: formatDuration
// Dependencies: [18477, 18389]
// Exports: default

// Module 18495 (formatDuration)
import _mod18389 from "module_18389" /* 18389 */;
import code_mod from "code" /* 18477 */;

let tmp3;
let code = code_mod;
if (!code) {
  tmp3 = { default: code };
  const obj = { default: code };
} else {
  tmp3 = code;
}
code = tmp3;
let closure_3 = ["years", "months", "weeks", "days", "hours", "minutes", "seconds"];

export default function formatDuration(arg0, locale) {
  let closure_0 = arg0;
  if (arguments.length < 1) {
    let tmp6 = globalThis;
    const _TypeError = TypeError;
    const concat = "1 argument required, but only ".concat;
    const self = this;
    const self2 = this;
    const typeError = new TypeError("1 argument required, but only ".concat(arguments.length, " present"));
    throw typeError;
  } else {
    locale = undefined;
    const defaultOptions = _mod18389.getDefaultOptions();
    if (null != locale) {
      locale = locale.locale;
    }
    if (null === locale) {
      locale = defaultOptions.locale;
    }
    if (null === locale) {
      locale = code.default;
    }
    let format;
    if (null != locale) {
      format = locale.format;
    }
    if (null === format) {
      format = closure_3;
    }
    let zero;
    if (null != locale) {
      zero = locale.zero;
    }
    let closure_2 = null !== zero && undefined !== zero && zero;
    let delimiter;
    if (null != locale) {
      delimiter = locale.delimiter;
    }
    let str2 = " ";
    if (null !== delimiter) {
      str2 = " ";
      if (undefined !== delimiter) {
        str2 = delimiter;
      }
    }
    if (locale.formatDistance) {
      const reduced = format.reduce((arr, item) => {
        let combined = arr;
        if (typeof closure_0[item] === "number") {
          const tmp6 = closure_2;
          if (tmp6) {
            combined = arr.concat(locale.formatDistance(tmp, tmp3));
          } else {
            combined = arr;
          }
        }
        return combined;
      }, []);
      return reduced.join(str2);
    } else {
      return "";
    }
  }
};
