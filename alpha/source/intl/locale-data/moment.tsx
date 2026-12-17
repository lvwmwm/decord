// Module ID: 5099
// Function ID: 5100
// Name: moment
// Dependencies: [5100, 2127, 5101, 5102, 5103, 5104, 5105, 5106, 5107, 5108, 5109, 5110, 5111, 5112, 5113, 5114, 5115, 5116, 5117, 5118, 5119, 5120, 5121, 5122, 5123, 5124, 5125, 5126, 5127, 5128, 2]

// Module 5099 (moment)
import asyncRequire from "asyncRequire" /* 2127 */;
import size from "module_2" /* 2 */;

const obj = {
  bg() {
    return asyncRequire(5100, dependencyMap.paths);
  },
  cs() {
    return asyncRequire(5101, dependencyMap.paths);
  },
  da() {
    return asyncRequire(5102, dependencyMap.paths);
  },
  de() {
    return asyncRequire(5103, dependencyMap.paths);
  },
  el() {
    return asyncRequire(5104, dependencyMap.paths);
  },
  "en-GB": () => asyncRequire(5105, dependencyMap.paths),
  "es-ES": () => asyncRequire(5106, dependencyMap.paths),
  "es-419": () => asyncRequire(5106, dependencyMap.paths),
  fi() {
    return asyncRequire(5107, dependencyMap.paths);
  },
  fr() {
    return asyncRequire(5108, dependencyMap.paths);
  },
  hr() {
    return asyncRequire(5109, dependencyMap.paths);
  },
  hu() {
    return asyncRequire(5110, dependencyMap.paths);
  },
  it() {
    return asyncRequire(5111, dependencyMap.paths);
  },
  ja() {
    return asyncRequire(5112, dependencyMap.paths);
  },
  ko() {
    return asyncRequire(5113, dependencyMap.paths);
  },
  lt() {
    return asyncRequire(5114, dependencyMap.paths);
  },
  nl() {
    return asyncRequire(5115, dependencyMap.paths);
  },
  no() {
    return asyncRequire(5116, dependencyMap.paths);
  },
  pl() {
    return asyncRequire(5117, dependencyMap.paths);
  },
  "pt-BR": () => asyncRequire(5118, dependencyMap.paths),
  ro() {
    return asyncRequire(5119, dependencyMap.paths);
  },
  ru() {
    return asyncRequire(5120, dependencyMap.paths);
  },
  "sv-SE": () => asyncRequire(5121, dependencyMap.paths),
  th() {
    return asyncRequire(5122, dependencyMap.paths);
  },
  tr() {
    return asyncRequire(5123, dependencyMap.paths);
  },
  uk() {
    return asyncRequire(5124, dependencyMap.paths);
  },
  vi() {
    return asyncRequire(5125, dependencyMap.paths);
  },
  "zh-CN": () => asyncRequire(5126, dependencyMap.paths),
  "zh-TW": () => asyncRequire(5127, dependencyMap.paths),
  hi() {
    return asyncRequire(5128, dependencyMap.paths);
  }
};
const result = size.fileFinishedImporting("intl/locale-data/moment.tsx");

export const momentLocales = obj;
