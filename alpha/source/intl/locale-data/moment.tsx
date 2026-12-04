// Module ID: 4998
// Function ID: 4999
// Name: moment
// Dependencies: [4999, 2124, 5000, 5001, 5002, 5003, 5004, 5005, 5006, 5007, 5008, 5009, 5010, 5011, 5012, 5013, 5014, 5015, 5016, 5017, 5018, 5019, 5020, 5021, 5022, 5023, 5024, 5025, 5026, 5027, 2]

// Module 4998 (moment)
import asyncRequire from "asyncRequire" /* 2124 */;
import size from "module_2" /* 2 */;

const obj = {
  bg() {
    return asyncRequire(4999, dependencyMap.paths);
  },
  cs() {
    return asyncRequire(5000, dependencyMap.paths);
  },
  da() {
    return asyncRequire(5001, dependencyMap.paths);
  },
  de() {
    return asyncRequire(5002, dependencyMap.paths);
  },
  el() {
    return asyncRequire(5003, dependencyMap.paths);
  },
  "en-GB": () => asyncRequire(5004, dependencyMap.paths),
  "es-ES": () => asyncRequire(5005, dependencyMap.paths),
  "es-419": () => asyncRequire(5005, dependencyMap.paths),
  fi() {
    return asyncRequire(5006, dependencyMap.paths);
  },
  fr() {
    return asyncRequire(5007, dependencyMap.paths);
  },
  hr() {
    return asyncRequire(5008, dependencyMap.paths);
  },
  hu() {
    return asyncRequire(5009, dependencyMap.paths);
  },
  it() {
    return asyncRequire(5010, dependencyMap.paths);
  },
  ja() {
    return asyncRequire(5011, dependencyMap.paths);
  },
  ko() {
    return asyncRequire(5012, dependencyMap.paths);
  },
  lt() {
    return asyncRequire(5013, dependencyMap.paths);
  },
  nl() {
    return asyncRequire(5014, dependencyMap.paths);
  },
  no() {
    return asyncRequire(5015, dependencyMap.paths);
  },
  pl() {
    return asyncRequire(5016, dependencyMap.paths);
  },
  "pt-BR": () => asyncRequire(5017, dependencyMap.paths),
  ro() {
    return asyncRequire(5018, dependencyMap.paths);
  },
  ru() {
    return asyncRequire(5019, dependencyMap.paths);
  },
  "sv-SE": () => asyncRequire(5020, dependencyMap.paths),
  th() {
    return asyncRequire(5021, dependencyMap.paths);
  },
  tr() {
    return asyncRequire(5022, dependencyMap.paths);
  },
  uk() {
    return asyncRequire(5023, dependencyMap.paths);
  },
  vi() {
    return asyncRequire(5024, dependencyMap.paths);
  },
  "zh-CN": () => asyncRequire(5025, dependencyMap.paths),
  "zh-TW": () => asyncRequire(5026, dependencyMap.paths),
  hi() {
    return asyncRequire(5027, dependencyMap.paths);
  }
};
const result = size.fileFinishedImporting("intl/locale-data/moment.tsx");

export const momentLocales = obj;
