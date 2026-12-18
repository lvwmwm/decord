// Module ID: 2032
// Function ID: 2033
// Dependencies: [2033, 2077, 2078, 2079, 2080, 2081, 2082, 2083, 2084, 2085, 2086, 2087, 2088, 2089, 2090, 2091, 2092, 2093, 2094, 2095, 2096, 2097, 2098, 2099, 2100, 2101, 2102, 2103, 2104, 2105, 2106, 2107, 2108, 2109, 2]

// Module 2032
import I18NDefault from "I18N" /* 2033 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;

let closure_2 = {
  bg() {
    return require("module_2077");
  },
  cs() {
    return require("module_2078");
  },
  da() {
    return require("module_2079");
  },
  de() {
    return require("module_2080");
  },
  el() {
    return require("module_2081");
  },
  "en-GB": () => require("module_2082"),
  "en-US": () => require("module_2083"),
  "es-419": () => require("module_2084"),
  "es-ES": () => require("module_2085"),
  fi() {
    return require("module_2086");
  },
  fr() {
    return require("module_2087");
  },
  hi() {
    return require("module_2088");
  },
  hr() {
    return require("module_2089");
  },
  hu() {
    return require("module_2090");
  },
  id() {
    return require("module_2091");
  },
  it() {
    return require("module_2092");
  },
  ja() {
    return require("module_2093");
  },
  ko() {
    return require("module_2094");
  },
  lt() {
    return require("module_2095");
  },
  nl() {
    return require("module_2096");
  },
  no() {
    return require("module_2097");
  },
  pl() {
    return require("module_2098");
  },
  "pt-BR": () => require("module_2099"),
  ro() {
    return require("module_2100");
  },
  ru() {
    return require("module_2101");
  },
  "sv-SE": () => require("module_2102"),
  th() {
    return require("module_2103");
  },
  tr() {
    return require("module_2104");
  },
  uk() {
    return require("module_2105");
  },
  vi() {
    return require("module_2106");
  },
  "zh-CN": () => require("module_2107"),
  "zh-TW": () => require("module_2108")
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
    return require("module_2109");
  }
};
const tmp2 = new I18NDefault(obj);
const result = size.fileFinishedImporting("../discord_common/js/shared/i18n/index.native.tsx");

export default tmp2;
