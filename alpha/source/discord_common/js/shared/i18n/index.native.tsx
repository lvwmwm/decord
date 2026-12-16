// Module ID: 2033
// Function ID: 2034
// Dependencies: [2034, 2078, 2079, 2080, 2081, 2082, 2083, 2084, 2085, 2086, 2087, 2088, 2089, 2090, 2091, 2092, 2093, 2094, 2095, 2096, 2097, 2098, 2099, 2100, 2101, 2102, 2103, 2104, 2105, 2106, 2107, 2108, 2109, 2110, 2]

// Module 2033
import I18NDefault from "I18N" /* 2034 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;

let closure_2 = {
  bg() {
    return require("module_2078");
  },
  cs() {
    return require("module_2079");
  },
  da() {
    return require("module_2080");
  },
  de() {
    return require("module_2081");
  },
  el() {
    return require("module_2082");
  },
  "en-GB": () => require("module_2083"),
  "en-US": () => require("module_2084"),
  "es-419": () => require("module_2085"),
  "es-ES": () => require("module_2086"),
  fi() {
    return require("module_2087");
  },
  fr() {
    return require("module_2088");
  },
  hi() {
    return require("module_2089");
  },
  hr() {
    return require("module_2090");
  },
  hu() {
    return require("module_2091");
  },
  id() {
    return require("module_2092");
  },
  it() {
    return require("module_2093");
  },
  ja() {
    return require("module_2094");
  },
  ko() {
    return require("module_2095");
  },
  lt() {
    return require("module_2096");
  },
  nl() {
    return require("module_2097");
  },
  no() {
    return require("module_2098");
  },
  pl() {
    return require("module_2099");
  },
  "pt-BR": () => require("module_2100"),
  ro() {
    return require("module_2101");
  },
  ru() {
    return require("module_2102");
  },
  "sv-SE": () => require("module_2103"),
  th() {
    return require("module_2104");
  },
  tr() {
    return require("module_2105");
  },
  uk() {
    return require("module_2106");
  },
  vi() {
    return require("module_2107");
  },
  "zh-CN": () => require("module_2108"),
  "zh-TW": () => require("module_2109")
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
    return require("module_2110");
  }
};
const tmp2 = new I18NDefault(obj);
const result = size.fileFinishedImporting("../discord_common/js/shared/i18n/index.native.tsx");

export default tmp2;
