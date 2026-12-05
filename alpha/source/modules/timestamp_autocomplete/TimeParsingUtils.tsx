// Module ID: 11142
// Function ID: 11143
// Name: TimeParsingUtils
// Dependencies: [32, 11143, 2174, 2]
// Exports: parseTimeCandidatesOnDay, parseTimeOnDay

// Module 11142 (TimeParsingUtils)
import _modDef2174 from "module_2174" /* 2174 */;
import en from "en" /* 11143 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import size from "module_2" /* 2 */;

let dependencyMap, importDefault;

function getChronoForLocale(locale) {
  const tmp = en;
  const formatted = locale.toLowerCase();
  if ("en" !== formatted) {
    let GB;
    if ("en-us" !== formatted) {
      if ("en-gb" === formatted) {
        GB = tmp.en.GB;
      } else if ("de" === formatted) {
        GB = tmp.de;
      } else if ("fr" === formatted) {
        GB = tmp.fr;
      } else if ("ja" === formatted) {
        GB = tmp.ja;
      } else if ("nl" === formatted) {
        GB = tmp.nl;
      } else if ("ru" === formatted) {
        GB = tmp.ru;
      } else if ("it" === formatted) {
        GB = tmp.it;
      } else if ("uk" === formatted) {
        GB = tmp.uk;
      } else if ("zh-cn" === formatted) {
        GB = tmp.zh.hans;
      } else if ("zh-tw" === formatted) {
        GB = tmp.zh.hant;
      } else {
        if ("sv" !== formatted) {
          if (!formatted.startsWith("sv-")) {
            if ("pt" !== formatted) {
              if (!formatted.startsWith("pt-")) {
                if ("es" === formatted) {
                  GB = tmp.es;
                } else {
                  GB = null;
                }
              }
            }
            GB = tmp.pt;
          }
        }
        GB = tmp.sv;
      }
    }
    return GB;
  }
  GB = tmp.en;
}
function parseTime(formatResult, toDate, locale) {
  let hasItem;
  let num3;
  let num4;
  let localeResult = locale;
  if (locale === undefined) {
    const obj = _modDef2174;
    localeResult = obj.locale();
  }
  let start;
  const trimmed = formatResult.trim();
  if ("" !== trimmed) {
    const obj9 = getChronoForLocale(localeResult);
    let parsed;
    if (obj9 != null) {
      parsed = obj9.parse(trimmed, toDate.toDate());
    }
    if (parsed == null) {
      parsed = [];
    }
    const first = _slicedToArray(parsed, 1)[0];
    const tmp5 = _slicedToArray;
    if (null != first) {
      if (first.text === trimmed) {
        if (null == first.end) {
          start = first.start;
          items = ["day", "month", "year", "weekday"];
          const someResult = items.some((item) => start.isCertain(item));
          if (start.isCertain("hour")) {
            if (!someResult) {
              const isCertainResult = start.isCertain("second");
              const date = { year: toDate.year(), month: toDate.month(), date: toDate.date(), hour: start.get("hour"), minute: num3, second: num4 };
              const utc = _modDef2174.utc;
              _modDef2174;
              num3 = start.get("minute");
              if (num3 == null) {
                num3 = 0;
              }
              num4 = 0;
              if (isCertainResult) {
                let num5 = start.get("second");
                if (num5 == null) {
                  num5 = 0;
                }
                num4 = num5;
              }
              const obj3 = { time: utc(date), hasSeconds: isCertainResult };
              return obj3;
            }
          }
        }
      }
    }
    const mapped = items.map((item) => "YYYY-MM-DD " + item);
    const _HermesInternal = HermesInternal;
    const obj2 = _modDef2174;
    const utcResult = obj2.utc("" + toDate.format("YYYY-MM-DD") + " " + trimmed, mapped, true);
    const tmp12 = tmp5(utcResult.parsingFlags().parsedDateParts, 4)[3];
    const tmp9 = importDefault;
    if (utcResult.isValid()) {
      const tmp9Result = tmp9(2174);
      const durationResult = tmp9Result.duration(1, "day");
      if (tmp12 !== durationResult.asHours()) {
        const format = utcResult.creationData().format;
        const obj4 = { time: utcResult, hasSeconds: hasItem };
        hasItem = typeof format === "string";
        if (typeof format === "string") {
          hasItem = format.includes("s");
        }
        return obj4;
      }
    }
  }
}
let items = ["h:mm:ssa", "h:mm:ss a", "H:mm:ss", "HH:mm:ss", "H.mm.ss", "HH.mm.ss", "h:mma", "h:mm a", "H:mm", "HH:mm", "H.mm", "HH.mm", "Hmm", "HHmm", "H:", "HH:", "H:m", "HH:m", "hmma", "ha", "h a", "H", "HH", "LT", "LTS"];
let closure_7 = ["H", "HH", "Hmm", "HHmm", "H:", "HH:", "H:m", "HH:m", "H:mm", "HH:mm"];
let result = size.fileFinishedImporting("modules/timestamp_autocomplete/TimeParsingUtils.tsx");

export const TIME_FORMATS = items;
export { getChronoForLocale };
export { parseTime };
export function parseTimeOnDay(format, formatResult) {
  let flag = arg2;
  if (arg2 === undefined) {
    flag = true;
  }
  const tmp = parseTime(formatResult, format);
  if (null != tmp) {
    const time = tmp.time;
    if (!flag) {
      time.second(0);
    }
    formatResult = format.format("HH:mm:ss");
    if (formatResult === time.format("HH:mm:ss")) {
      return format.clone();
    } else {
      const _HermesInternal = HermesInternal;
      const tmp7 = _modDef2174;
      const formatResult1 = format.format("YYYY-MM-DD");
      const tmp7Result = tmp7("" + formatResult1 + " " + time.format("HH:mm:ss"), "YYYY-MM-DD HH:mm:ss", true);
      if (tmp7Result.isValid()) {
        const formatResult2 = tmp7Result.format("HH:mm:ss");
        if (formatResult2 === time.format("HH:mm:ss")) {
          return tmp7Result;
        }
      }
    }
  }
}
export function parseTimeCandidatesOnDay(format, formatResult, arg2, arg3) {
  let closure_1;
  let flatMapResult;
  let str2;
  importDefault = arg2;
  let tmp2 = dependencyMap;
  const obj = _modDef2174;
  const utcResult = obj.utc(formatResult.trim(), closure_7, true);
  dependencyMap = utcResult;
  const tmp3 = str2(utcResult.parsingFlags().parsedDateParts, 4)[3];
  const tmp4 = arg3;
  if (tmp4) {
    if (utcResult.isValid()) {
      if (null != tmp3) {
        if (tmp3 <= 12) {
          const result = utcResult.hour() % 12;
          items = [result, result + 12];
          flatMapResult = items.flatMap((item) => {
            let flag = closure_1;
            const cloneResult = dependencyMap.clone();
            const hourResult = cloneResult.hour(item);
            const formatResult = hourResult.format("HH:mm");
            if (closure_1 === undefined) {
              flag = true;
            }
            const tmp2 = parseTime(formatResult, format);
            let cloneResult1;
            if (null != tmp2) {
              const time = tmp2.time;
              if (!flag) {
                time.second(0);
              }
              const formatResult1 = format.format("HH:mm:ss");
              if (formatResult1 === time.format("HH:mm:ss")) {
                cloneResult1 = obj3.clone();
              } else {
                const _HermesInternal = HermesInternal;
                const tmp9 = _modDef2174;
                const formatResult2 = format.format("YYYY-MM-DD");
                const tmp9Result = tmp9("" + formatResult2 + " " + time.format("HH:mm:ss"), "YYYY-MM-DD HH:mm:ss", true);
                if (tmp9Result.isValid()) {
                  const formatResult3 = tmp9Result.format("HH:mm:ss");
                  if (formatResult3 === time.format("HH:mm:ss")) {
                    cloneResult1 = tmp9Result;
                  }
                }
              }
            }
            if (null == cloneResult1) {
              items = [];
            } else {
              items = [cloneResult1];
            }
            return items;
          });
        }
        str2 = "minute";
        if (arg2) {
          str2 = "second";
        }
        let found = flatMapResult.find((isSameOrAfter) => isSameOrAfter.isSameOrAfter(format, str2));
        if (found == null) {
          found = flatMapResult[0];
        }
        return { times: flatMapResult, preferred: found };
      }
    }
  }
  let flag = arg2;
  if (arg2 === undefined) {
    flag = true;
  }
  const tmp6 = parseTime(formatResult, format);
  let cloneResult;
  if (null != tmp6) {
    let time = tmp6.time;
    if (!flag) {
      time.second(0);
    }
    formatResult = format.format("HH:mm:ss");
    if (formatResult === time.format("HH:mm:ss")) {
      cloneResult = format.clone();
    } else {
      const tmpResult = _modDef2174;
      let formatResult1 = format.format("YYYY-MM-DD");
      let _HermesInternal = HermesInternal;
      const tmpResultResult = tmpResult("" + formatResult1 + " " + time.format("HH:mm:ss"), "YYYY-MM-DD HH:mm:ss", true);
      if (tmpResultResult.isValid()) {
        let formatResult2 = tmpResultResult.format("HH:mm:ss");
        if (formatResult2 === time.format("HH:mm:ss")) {
          cloneResult = tmpResultResult;
        }
      }
    }
  }
  if (null == cloneResult) {
    flatMapResult = [];
  } else {
    flatMapResult = [cloneResult];
  }
}
