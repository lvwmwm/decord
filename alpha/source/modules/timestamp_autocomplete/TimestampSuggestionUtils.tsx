// Module ID: 11207
// Function ID: 11208
// Name: TimestampSuggestionUtils
// Dependencies: [32, 2196, 2175, 11208, 1113, 11209, 2]
// Exports: preloadTimestampParser, queryTimestampSuggestions

// Module 11207 (TimestampSuggestionUtils)
import intl6 from "intl" /* 1113 */;
import _modDef2175 from "module_2175" /* 2175 */;
import TimeParsingUtils from "TimeParsingUtils" /* 11208 */;
import en from "en" /* 11209 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import LocaleStore from "LocaleStore" /* 2196 */;
import size from "module_2" /* 2 */;

let items = [_modDef2175.ISO_8601];
let items1 = ["YYYYMMDD", "YYYY-MM-DD", "LL", "L", "MMMM Do YYYY", "MMMM Do YY", "MMMM Do, YYYY", "MMMM Do, YY", "MMMM D YYYY", "MMMM D YY", "MMMM D, YYYY", "MMMM D, YY", "MMMM Do YYYY", "MMMM Do YY", "MMMM Do, YYYY", "MMMM Do, YY", "MMM D YYYY", "MMM D YY", "MMM D, YYYY", "MMM D, YY", "MMM Do YYYY", "MMM Do YY", "MMM Do, YYYY", "MMM Do, YY", "MMMM D", "MMMM Do", "MMM D", "MMM Do", "D MMMM", "Do MMMM", "D MMM", "Do MMM", "dddd", "ddd"];
const items2 = [
  ...items1.flatMap((item) => {
    let closure_0 = item;
    const TIME_FORMATS = TimeParsingUtils.TIME_FORMATS;
    return TIME_FORMATS.map((item) => "" + closure_0 + " " + item);
  }),
  ...TimeParsingUtils.TIME_FORMATS
];
const set = new Set(items2);
HermesBuiltin.arraySpread(items, set, 1);
let result = size.fileFinishedImporting("modules/timestamp_autocomplete/TimestampSuggestionUtils.tsx");

export function preloadTimestampParser() {
  en;
}
export function queryTimestampSuggestions(arg0, cloneResult1) {
  let adjustedTimestamp;
  let intl;
  let invalidResult;
  let obj10;
  let obj12;
  let obj14;
  let obj16;
  let obj18;
  let obj20;
  let obj22;
  let obj24;
  let str15;
  let tmp17;
  let unadjustedDescription;
  let obj = cloneResult1;
  if (cloneResult1 === undefined) {
    obj = _modDef2175();
  }
  let chronoForLocale = null;
  if ("" !== arg0) {
    const obj2 = TimeParsingUtils;
    chronoForLocale = obj2.getChronoForLocale(LocaleStore.locale);
  }
  let parsed;
  if (chronoForLocale != null) {
    parsed = chronoForLocale.parse(arg0, obj.toDate());
  }
  if (parsed == null) {
    items = [undefined];
    parsed = items;
  }
  const first = _slicedToArray(parsed, 1)[0];
  let start1;
  if (first != null) {
    start1 = first.start;
  }
  let tmp11 = null != start1;
  if (tmp11) {
    let end;
    if (first != null) {
      end = first.end;
    }
    tmp11 = null == end;
  }
  if (tmp11) {
    tmp11 = first.text === arg0;
  }
  const obj3 = _modDef2175;
  if (tmp11) {
    const start = first.start;
    invalidResult = obj3(start.date());
    tmp17 = tmp13;
  } else if ("" === arg0) {
    invalidResult = obj3.invalid();
    tmp17 = tmp13;
  } else {
    invalidResult = obj3(arg0, items, true);
    tmp17 = tmp13;
  }
  let str = invalidResult.creationData().format;
  let cloneResult = invalidResult;
  const tmp19 = "" !== arg0 || invalidResult.isValid();
  if (!tmp19) {
    cloneResult = obj.clone();
    str = "YYYYMMDDHHmmss";
  }
  const items1 = [];
  if (cloneResult.isValid()) {
    if (tmp11) {
      let isCertainResult;
      let hasItem;
      let isCertainResult2;
      let isCertainResult3;
      let obj7;
      let obj6 = cloneResult;
      if (tmp11) {
        const start2 = first.start;
        obj6 = cloneResult;
        if (!start2.isCertain("hour")) {
          const _Math = Math;
          const result = Math.round(cloneResult.valueOf() / 900000) * 900000;
          obj6 = tmp17(2175)(result);
        }
      }
      if (tmp11) {
        const start3 = first.start;
        isCertainResult = start3.isCertain("weekday");
      } else if (str != null) {
        isCertainResult = str.includes("d");
      }
      if (tmp11) {
        const start4 = first.start;
        let isCertainResult1 = start4.isCertain("day");
        if (!isCertainResult1) {
          const start5 = first.start;
          isCertainResult1 = start5.isCertain("month");
        }
        if (!isCertainResult1) {
          const start6 = first.start;
          isCertainResult1 = start6.isCertain("year");
        }
        hasItem = isCertainResult1;
      } else if (str != null) {
        hasItem = str.includes("D");
      }
      if (tmp11) {
        const start7 = first.start;
        isCertainResult2 = start7.isCertain("year");
      } else if (str != null) {
        isCertainResult2 = str.includes("Y");
      }
      if (tmp11) {
        const start8 = first.start;
        isCertainResult3 = start8.isCertain("second");
      } else if (str != null) {
        isCertainResult3 = str.includes("s");
      }
      const str13 = obj6.unix();
      const str1 = str13.toString();
      let str14 = "s";
      if (isCertainResult3) {
        str14 = "S";
      }
      if (!hasItem) {
        let obj8;
        if (!isCertainResult) {
          const obj4 = { timestamp: str1, format: str15 };
          str15 = "t";
          const push = items1.push;
          if (isCertainResult3) {
            str15 = "T";
          }
          const obj5 = { mention: obj4, description: intl.string(intl6.t.yHv4oJ) };
          intl = intl6.intl;
          push(obj5);
          items1.push({});
          obj7 = { periodType: "day", previousName: intl6.t.ZdDLO0, currentName: intl6.t.mbs4NX, nextName: intl6.t["EqnX/z"] };
        }
        if (null == obj7) {
          obj8 = {};
        } else {
          let stringResult2;
          let stringResult1;
          cloneResult1 = obj.clone();
          cloneResult1.subtract(1, obj7.periodType);
          const cloneResult2 = obj6.clone();
          cloneResult2.add(1, obj7.periodType);
          if (obj6.isSame(obj, obj7.periodType)) {
            const intl4 = intl6.intl;
            const stringResult = intl4.string(obj7.currentName);
            stringResult2 = stringResult;
            const tmp36 = require;
            if (obj6.isSameOrBefore(obj)) {
              const intl5 = tmp36(1113).intl;
              stringResult1 = intl5.string(obj7.nextName);
              stringResult2 = stringResult;
            }
          } else if (obj6.isSame(cloneResult1, obj7.periodType)) {
            const intl2 = intl6.intl;
            stringResult2 = intl2.string(obj7.previousName);
            const intl3 = intl6.intl;
            stringResult1 = intl3.string(obj7.currentName);
          }
          let str17;
          if (null != stringResult1) {
            const str16 = cloneResult2.unix();
            str17 = str16.toString();
          }
          obj8 = { adjustedTimestamp: str17, adjustedDescription: stringResult1, unadjustedDescription: stringResult2 };
        }
        ({ adjustedTimestamp, unadjustedDescription } = obj8);
        if (null != adjustedTimestamp) {
          const obj9 = { mention: obj10, description: tmp39 };
          obj10 = { timestamp: adjustedTimestamp, format: str14 };
          items1.push(obj9);
          const obj11 = { mention: obj12 };
          obj12 = { timestamp: adjustedTimestamp, format: "f" };
          items1.push(obj11);
          const obj13 = { mention: obj14 };
          obj14 = { timestamp: adjustedTimestamp, format: "F" };
          items1.push(obj13);
          const obj15 = { mention: obj16 };
          obj16 = { timestamp: adjustedTimestamp, format: "R" };
          items1.push(obj15);
          items1.push({});
        }
        const obj17 = { mention: obj18, description: unadjustedDescription };
        obj18 = { timestamp: str1, format: str14 };
        items1.push(obj17);
        const obj19 = { mention: obj20 };
        obj20 = { timestamp: str1, format: "f" };
        items1.push(obj19);
        const obj21 = { mention: obj22 };
        obj22 = { timestamp: str1, format: "F" };
        items1.push(obj21);
        const obj23 = { mention: obj24 };
        obj24 = { timestamp: str1, format: "R" };
        items1.push(obj23);
      }
      if (isCertainResult) {
        if (!hasItem) {
          obj7 = { periodType: "week", previousName: intl6.t["4uTwgO"], currentName: intl6.t["6YiNaP"], nextName: intl6.t.HE4jqH };
          const obj25 = { periodType: "week", previousName: intl6.t["4uTwgO"], currentName: intl6.t["6YiNaP"], nextName: intl6.t.HE4jqH };
        }
      }
      if (!isCertainResult2) {
        obj7 = { periodType: "year", previousName: intl6.t.R7VMEE, currentName: intl6.t["U8lK/J"], nextName: intl6.t.OppVVE };
        const obj26 = { periodType: "year", previousName: intl6.t.R7VMEE, currentName: intl6.t["U8lK/J"], nextName: intl6.t.OppVVE };
      }
    }
  }
  return items1;
}
