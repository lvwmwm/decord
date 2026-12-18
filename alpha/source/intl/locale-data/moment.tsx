// Module ID: 5111
// Function ID: 5112
// Name: moment
// Dependencies: [5112, 2127, 5113, 5114, 5115, 5116, 5117, 5118, 5119, 5120, 5121, 5122, 5123, 5124, 5125, 5126, 5127, 5128, 5129, 5130, 5131, 5132, 5133, 5134, 5135, 5136, 5137, 5138, 5139, 5140, 2]

// Module 5111 (moment)
import asyncRequire from "asyncRequire" /* 2127 */;
import size from "module_2" /* 2 */;

const obj = {
  bg() {
    return asyncRequire(5112, dependencyMap.paths);
  },
  cs() {
    return asyncRequire(5113, dependencyMap.paths);
  },
  da() {
    return asyncRequire(5114, dependencyMap.paths);
  },
  de() {
    return asyncRequire(5115, dependencyMap.paths);
  },
  el() {
    return asyncRequire(5116, dependencyMap.paths);
  },
  "en-GB": () => asyncRequire(5117, dependencyMap.paths),
  "es-ES": () => asyncRequire(5118, dependencyMap.paths),
  "es-419": () => asyncRequire(5118, dependencyMap.paths),
  fi() {
    return asyncRequire(5119, dependencyMap.paths);
  },
  fr() {
    return asyncRequire(5120, dependencyMap.paths);
  },
  hr() {
    return asyncRequire(5121, dependencyMap.paths);
  },
  hu() {
    return asyncRequire(5122, dependencyMap.paths);
  },
  it() {
    return asyncRequire(5123, dependencyMap.paths);
  },
  ja() {
    return asyncRequire(5124, dependencyMap.paths);
  },
  ko() {
    return asyncRequire(5125, dependencyMap.paths);
  },
  lt() {
    return asyncRequire(5126, dependencyMap.paths);
  },
  nl() {
    return asyncRequire(5127, dependencyMap.paths);
  },
  no() {
    return asyncRequire(5128, dependencyMap.paths);
  },
  pl() {
    return asyncRequire(5129, dependencyMap.paths);
  },
  "pt-BR": () => asyncRequire(5130, dependencyMap.paths),
  ro() {
    return asyncRequire(5131, dependencyMap.paths);
  },
  ru() {
    return asyncRequire(5132, dependencyMap.paths);
  },
  "sv-SE": () => asyncRequire(5133, dependencyMap.paths),
  th() {
    return asyncRequire(5134, dependencyMap.paths);
  },
  tr() {
    return asyncRequire(5135, dependencyMap.paths);
  },
  uk() {
    return asyncRequire(5136, dependencyMap.paths);
  },
  vi() {
    return asyncRequire(5137, dependencyMap.paths);
  },
  "zh-CN": () => asyncRequire(5138, dependencyMap.paths),
  "zh-TW": () => asyncRequire(5139, dependencyMap.paths),
  hi() {
    return asyncRequire(5140, dependencyMap.paths);
  }
};
const result = size.fileFinishedImporting("intl/locale-data/moment.tsx");

export const momentLocales = obj;
