// Module ID: 11271
// Function ID: 11272
// Name: ConjureHistoryFormat
// Dependencies: [6349, 5223, 1114, 4499, 2]
// Exports: backupRow, formatAuthoredAt, formatHistoryDateTime, formatHistoryTime, groupHistoryByDay, historyDatabaseTitle, historyEnvironmentLabel, historyPreviewSha, historyRewindCopy, matchingPreviewBackup, namedVersionTitle, parseTimestampMs, versionTitle, visibleBackups

// Module 11271 (ConjureHistoryFormat)
import intl8 from "intl" /* 1114 */;
import _modDef4499 from "module_4499" /* 4499 */;
import DateUtils from "DateUtils" /* 5223 */;
import getTimestampString from "getTimestampString" /* 6349 */;
import size from "module_2" /* 2 */;

function formatHistoryBackupTime(parsed, nowMs) {
  const dateFormat = DateUtils.dateFormat;
  DateUtils;
  const date = new Date(parsed);
  const dateFormatResult = dateFormat(date, "LT");
  const date1 = new Date(parsed);
  date1.setHours(0, 0, 0, 0);
  const time = date1.getTime();
  const date2 = new Date(nowMs);
  date2.setHours(0, 0, 0, 0);
  const time1 = date2.getTime();
  if (time === time1) {
    const intl2 = tmp(1114).intl;
    const _HermesInternal3 = HermesInternal;
    return "" + intl2.string(_modDef4499.CADyoV) + ", " + dateFormatResult;
  } else {
    const _Date = Date;
    const self = this;
    const self2 = this;
    const date3 = new Date(time1);
    date3.setDate(date3.getDate() - 1);
    if (time === date3.getTime()) {
      const intl = tmp(1114).intl;
      const _HermesInternal2 = HermesInternal;
      return "" + intl.string(_modDef4499.mghe4b) + ", " + dateFormatResult;
    } else {
      const _Date2 = Date;
      const self3 = this;
      const self4 = this;
      const _Date3 = Date;
      const self5 = this;
      const self6 = this;
      const date4 = new Date(parsed);
      const fullYear = date4.getFullYear();
      const _Date4 = Date;
      const self7 = this;
      const self8 = this;
      const date5 = new Date(nowMs);
      const fullYear1 = date5.getFullYear();
      const toLocaleDateString = new Date(parsed).toLocaleDateString;
      const date6 = new Date(parsed);
      const currentLocale = tmp(1114).intl.currentLocale;
      const _HermesInternal = HermesInternal;
      const date7 = { month: "short", day: "numeric", year: "numeric" };
      return "" + toLocaleDateString(currentLocale, date7) + ", " + dateFormatResult;
    }
  }
}
function startOfDayMs(arg0) {
  const date = new Date(arg0);
  date.setHours(0, 0, 0, 0);
  return date.getTime();
}
function formatHistoryDay(arg0, nowMs) {
  const date = new Date(arg0);
  date.setHours(0, 0, 0, 0);
  const time = date.getTime();
  const date1 = new Date(nowMs);
  date1.setHours(0, 0, 0, 0);
  const time1 = date1.getTime();
  if (time === time1) {
    const intl2 = intl8.intl;
    return intl2.string(_modDef4499.CADyoV);
  } else {
    const _Date = Date;
    const self = this;
    const self2 = this;
    const date2 = new Date(time1);
    date2.setDate(date2.getDate() - 1);
    if (time === date2.getTime()) {
      const intl = intl8.intl;
      return intl.string(_modDef4499.mghe4b);
    } else {
      const _Date2 = Date;
      const self3 = this;
      const self4 = this;
      const _Date3 = Date;
      const self5 = this;
      const self6 = this;
      const date3 = new Date(arg0);
      const fullYear = date3.getFullYear();
      const _Date4 = Date;
      const self7 = this;
      const self8 = this;
      const date4 = new Date(nowMs);
      const fullYear1 = date4.getFullYear();
      const toLocaleDateString = new Date(arg0).toLocaleDateString;
      const date5 = new Date(arg0);
      const currentLocale = intl8.intl.currentLocale;
      const date6 = { weekday: "long", month: "long", day: "numeric", year: "numeric" };
      return toLocaleDateString(currentLocale, date6);
    }
  }
}
let c3 = "Manual restore point";
const result = size.fileFinishedImporting("modules/conjure/history/ConjureHistoryFormat.tsx");

export function parseTimestampMs(authoredAt) {
  const parsed = Date.parse(authoredAt);
  let tmp2 = null;
  if (!Number.isNaN(parsed)) {
    tmp2 = parsed;
  }
  return tmp2;
}
export function formatAuthoredAt(authored_at) {
  let date;
  let dateFormat;
  let getDurationString;
  let obj;
  let obj2;
  const parsed = Date.parse(authored_at);
  let tmp2 = null;
  if (!Number.isNaN(parsed)) {
    tmp2 = parsed;
  }
  if (null == tmp2) {
    obj = { relative: null, absolute: null };
  } else {
    obj = { relative: getDurationString(obj2), absolute: dateFormat(date, "LLL") };
    const _Math = Math;
    const _Math2 = Math;
    const _Date = Date;
    obj2 = { seconds: Math.max(0, Math.round((Date.now() - tmp2) / 1000)), getFormatter: getTimestampString.getFullFormatter };
    getDurationString = getTimestampString.getDurationString;
    getTimestampString;
    const _Date2 = Date;
    const self = this;
    const self2 = this;
    dateFormat = DateUtils.dateFormat;
    DateUtils;
    date = new Date(tmp2);
  }
  return obj;
}
export function formatHistoryTime(parseTimestampMsResult) {
  const dateFormat = DateUtils.dateFormat;
  DateUtils;
  const date = new Date(parseTimestampMsResult);
  return dateFormat(date, "LT");
}
export function formatHistoryDateTime(arg0) {
  const dateFormat = DateUtils.dateFormat;
  DateUtils;
  const date = new Date(arg0);
  return dateFormat(date, "LLL");
}
export { formatHistoryBackupTime };
export { formatHistoryDay };
export function groupHistoryByDay(items, getMs, nowMs) {
  let items2;
  let tmp14;
  items = [];
  const iter = items[Symbol.iterator]();
  const nextResult = iter.next();
  while (iter !== undefined) {
    let tmp2 = nextResult;
    let tmp3 = getMs(nextResult);
    let tmp4 = tmp3;
    let str = "unknown";
    if (null != tmp3) {
      let _String = String;
      str = String(startOfDayMs(tmp4));
    }
    let tmp7 = str;
    let tmp8 = items[items.length - 1];
    let tmp9 = tmp8;
    if (null != tmp8) {
      if (tmp9.key === tmp7) {
        let items1 = tmp9.items;
        let arr = items1.push(tmp2);
        continue;
      }
    }
    let obj = { key: tmp7, label: tmp14, items: items2 };
    tmp14 = null;
    let push = items.push;
    if (null != tmp4) {
      tmp14 = formatHistoryDay(tmp4, nowMs);
    }
    items2 = [tmp2];
    let arr2 = push(obj);
  }
  return items;
}
export function versionTitle(subject, arg1) {
  let intl3;
  let intl4;
  let obj3;
  let obj5;
  let obj6;
  let flag = arg1;
  if (arg1 === undefined) {
    flag = false;
  }
  const str = subject.replace(/^(Build|Turn):\s*/, "");
  const str2 = str.replace(/\s+/g, " ");
  let trimmed = str2.trim();
  let tmp2 = null;
  if ("" !== trimmed) {
    tmp2 = null;
    if ("Deploy" !== trimmed) {
      const obj = /^Restore version [0-9a-f]{7,40}$/;
      if (obj.test(trimmed)) {
        const intl = intl8.intl;
        trimmed = intl.string(_modDef4499.Vk8vB1);
      }
      tmp2 = trimmed;
    }
  }
  if (null == tmp2) {
    const intl2 = intl8.intl;
    const stringResult = intl2.string(_modDef4499.sFC5fT);
    obj3 = { short: stringResult, full: stringResult };
    const obj2 = { short: stringResult, full: stringResult };
  } else {
    let combined = tmp2;
    if (tmp2.length > 90) {
      const substr = tmp2.slice(0, 89);
      const _HermesInternal = HermesInternal;
      combined = "" + substr.trimEnd() + "\u2026";
    }
    obj3 = { short: combined, full: tmp2 };
  }
  let tmp12 = obj3;
  if (flag) {
    const obj4 = { short: intl3.formatToPlainString(_modDef4499.Z4n6LX, obj5), full: intl4.formatToPlainString(_modDef4499.Z4n6LX, obj6) };
    intl3 = intl8.intl;
    obj5 = { title: obj3.short };
    intl4 = intl8.intl;
    tmp12 = obj4;
    obj6 = { title: obj3.full };
  }
  return tmp12;
}
export function namedVersionTitle(subject) {
  const str = subject.replace(/^(Build|Turn):\s*/, "");
  const str2 = str.replace(/\s+/g, " ");
  let trimmed = str2.trim();
  let tmp2 = null;
  if ("" !== trimmed) {
    tmp2 = null;
    if ("Deploy" !== trimmed) {
      const obj = /^Restore version [0-9a-f]{7,40}$/;
      if (obj.test(trimmed)) {
        const intl = intl8.intl;
        trimmed = intl.string(_modDef4499.Vk8vB1);
      }
      tmp2 = trimmed;
    }
  }
  return tmp2;
}
export function historyEnvironmentLabel(environment) {
  let S65Rv3;
  const intl = intl8.intl;
  const string = intl.string;
  if ("preview" === environment) {
    S65Rv3 = _modDef4499.Ebk40C;
  } else {
    S65Rv3 = _modDef4499.S65Rv3;
  }
  return string(S65Rv3);
}
export function historyDatabaseTitle(environment, sharedDatabase) {
  let stringResult;
  const intl = intl8.intl;
  const string = intl.string;
  const tmp2 = sharedDatabase;
  if (tmp2) {
    stringResult = string(_modDef4499.h3WBgO);
  } else {
    let yLsAhA;
    if ("preview" === environment) {
      yLsAhA = _modDef4499.cjJdqL;
    } else {
      yLsAhA = _modDef4499.yLsAhA;
    }
    stringResult = string(yLsAhA);
  }
  return stringResult;
}
export function historyPreviewSha(data) {
  let previewSha = data.previewSha;
  if (previewSha == null) {
    const first = data.entries[0];
    let sha;
    if (first != null) {
      sha = first.sha;
    }
    previewSha = sha;
  }
  if (previewSha == null) {
    previewSha = null;
  }
  return previewSha;
}
export function visibleBackups(points, arg1) {
  let substr = points;
  if (!arg1) {
    substr = points.slice(0, 3);
  }
  return { shown: substr, collapsible: points.length > 3 };
}
export function backupRow(createdAt, restoreToMs, nowMs) {
  let found;
  let intl;
  let intl2;
  let intl3;
  let obj;
  let tmp35;
  let tmp36;
  const parsed = Date.parse(createdAt.createdAt);
  let tmp2 = null;
  if (!Number.isNaN(parsed)) {
    tmp2 = parsed;
  }
  nowMs = undefined;
  if (nowMs != null) {
    nowMs = nowMs.nowMs;
  }
  if (nowMs == null) {
    const _Date = Date;
    nowMs = Date.now();
  }
  let flag;
  if (nowMs != null) {
    flag = nowMs.sharedDatabase;
  }
  if (flag == null) {
    flag = false;
  }
  let tmp4 = null;
  if (null != tmp2) {
    tmp4 = formatHistoryBackupTime(tmp2, nowMs);
  }
  let dateFormatResult = null;
  if (null != tmp2) {
    const _Date2 = Date;
    const self = this;
    const self2 = this;
    const dateFormat = DateUtils.dateFormat;
    DateUtils;
    const date = new Date(tmp2);
    dateFormatResult = dateFormat(date, "LLL");
  }
  const origin = createdAt.origin;
  if ("auto_deploy" === origin) {
    let stringResult;
    if (!flag) {
      const intl4 = intl8.intl;
      stringResult = intl4.string(_modDef4499.kOm6hN);
    } else if ("stable" === createdAt.deployEnvironment) {
      const intl6 = intl8.intl;
      stringResult = intl6.string(_modDef4499["4TpI2y"]);
    } else if ("preview" === createdAt.deployEnvironment) {
      const intl5 = intl8.intl;
      stringResult = intl5.string(_modDef4499.NdyxPu);
    }
    let value;
    if (null != createdAt.sourceSha) {
      value = restoreToMs.get(createdAt.sourceSha);
    }
    if (null != value) {
      let obj3;
      if ("" !== value) {
        const obj2 = { title: value, kind: tmp35 };
        tmp35 = null;
        if (flag) {
          tmp35 = stringResult;
        }
        obj3 = obj2;
      }
      obj = obj3;
    }
    obj3 = { title: stringResult, kind: null };
  } else if ("undo" === origin) {
    const obj4 = { title: intl3.string(_modDef4499.VjJT5R), kind: null };
    intl3 = intl8.intl;
    obj = obj4;
  } else {
    const str5 = createdAt.label;
    const trimmed = str5.trim();
    if ("" !== trimmed) {
      if (trimmed !== c3) {
        obj = { title: trimmed, kind: intl.string(_modDef4499.wVzCFS) };
        intl = intl8.intl;
      }
    }
    const obj5 = { title: intl2.string(_modDef4499.NBvxo0), kind: null };
    intl2 = intl8.intl;
    obj = obj5;
  }
  const obj6 = { title: obj.title, time: tmp4, fullTime: dateFormatResult, restoreToMs: tmp36, detail: found.join(" \u00B7 ") };
  tmp36 = null;
  const kind = obj.kind;
  if (!createdAt.expired) {
    tmp36 = tmp2;
  }
  const items = [tmp4, kind];
  found = items.filter((item) => null != item);
  return obj6;
}
export function historyRewindCopy(arg0, arg1) {
  let KfgzUO;
  let formatToPlainString;
  let intl;
  let intl2;
  let intl3;
  let intl4;
  let intl5;
  let obj;
  let obj3;
  let obj4;
  const dateFormat = DateUtils.dateFormat;
  DateUtils;
  const date = new Date(arg1);
  const dateFormatResult = dateFormat(date, "LLL");
  if ("stable" === arg0) {
    const obj2 = { title: intl2.string(_modDef4499.G9wD92), body: intl3.formatToPlainString(_modDef4499.vyxJO8, obj3), confirmText: intl4.string(_modDef4499.kap49k), critical: true };
    intl2 = tmp(1114).intl;
    intl3 = tmp(1114).intl;
    obj3 = { time: dateFormatResult };
    intl4 = tmp(1114).intl;
    obj4 = obj2;
  } else {
    let S65Rv3;
    obj4 = { title: intl5.string(_modDef4499.rR8rgj), body: formatToPlainString(KfgzUO, obj), confirmText: intl.string(_modDef4499.XfeFw5), critical: false };
    intl5 = tmp(1114).intl;
    const intl6 = tmp(1114).intl;
    formatToPlainString = intl6.formatToPlainString;
    KfgzUO = _modDef4499.KfgzUO;
    const intl7 = tmp(1114).intl;
    const string = intl7.string;
    if ("preview" === arg0) {
      S65Rv3 = tmp7(4499).Ebk40C;
    } else {
      S65Rv3 = tmp7(4499).S65Rv3;
    }
    obj = { environment: string(S65Rv3), time: dateFormatResult };
    intl = tmp(1114).intl;
  }
  return obj4;
}
export function matchingPreviewBackup(sha, arg1) {
  let tmp = null;
  const iter = arg1[Symbol.iterator]();
  const nextResult = iter.next();
  while (iter !== undefined) {
    let tmp3 = nextResult;
    let expired = "auto_deploy" !== nextResult.origin;
    if (!expired) {
      expired = "preview" !== tmp3.environment;
    }
    if (!expired) {
      expired = "preview" !== tmp3.deployEnvironment;
    }
    if (!expired) {
      expired = tmp3.sourceSha !== sha.sha;
    }
    if (!expired) {
      expired = tmp3.expired;
    }
    if (!expired) {
      let tmp9 = null == tmp;
      if (!tmp9) {
        tmp9 = tmp3.createdAt < tmp.createdAt;
      }
      if (tmp9) {
        tmp = nextResult;
      }
    }
    continue;
  }
  return tmp;
}
