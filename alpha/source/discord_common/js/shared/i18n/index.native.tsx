// Module ID: 2035
// Function ID: 2036
// Dependencies: [2036, 2080, 2081, 2082, 2083, 2084, 2085, 2086, 2087, 2088, 2089, 2090, 2091, 2092, 2093, 2094, 2095, 2096, 2097, 2098, 2099, 2100, 2101, 2102, 2103, 2104, 2105, 2106, 2107, 2108, 2109, 2110, 2111, 2112, 2]

// Module 2035
import I18NDefault from "I18N" /* 2036 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;

let closure_2 = {
  bg() {
    return require("module_2080");
  },
  cs() {
    return require("module_2081");
  },
  da() {
    return require("module_2082");
  },
  de() {
    return require("module_2083");
  },
  el() {
    return require("module_2084");
  },
  "en-GB": () => require("module_2085"),
  "en-US": () => require("module_2086"),
  "es-419": () => require("module_2087"),
  "es-ES": () => require("module_2088"),
  fi() {
    return require("module_2089");
  },
  fr() {
    return require("module_2090");
  },
  hi() {
    return require("module_2091");
  },
  hr() {
    return require("module_2092");
  },
  hu() {
    return require("module_2093");
  },
  id() {
    return require("module_2094");
  },
  it() {
    return require("module_2095");
  },
  ja() {
    return require("module_2096");
  },
  ko() {
    return require("module_2097");
  },
  lt() {
    return require("module_2098");
  },
  nl() {
    return require("module_2099");
  },
  no() {
    return require("module_2100");
  },
  pl() {
    return require("module_2101");
  },
  "pt-BR": () => require("module_2102"),
  ro() {
    return require("module_2103");
  },
  ru() {
    return require("module_2104");
  },
  "sv-SE": () => require("module_2105"),
  th() {
    return require("module_2106");
  },
  tr() {
    return require("module_2107");
  },
  uk() {
    return require("module_2108");
  },
  vi() {
    return require("module_2109");
  },
  "zh-CN": () => require("module_2110"),
  "zh-TW": () => require("module_2111")
};
const obj = {
  getMessages(arg0) {
    if (null == closure_2[arg0]) {
      const _Error = Error;
      const _HermesInternal = HermesInternal;
      const self = this;
      const self2 = this;
      const error = new Error("Unsupported locale: " + arg0);
      throw error;
    } else {
      return closure_2[arg0]();
    }
  },
  getLanguages() {
    return require("module_2112");
  }
};
const tmp2 = new I18NDefault(obj);
const result = size.fileFinishedImporting("../discord_common/js/shared/i18n/index.native.tsx");

export default tmp2;
