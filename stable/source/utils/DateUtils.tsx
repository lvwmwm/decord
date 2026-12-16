// Module ID: 5010
// Function ID: 5011
// Name: DateUtils
// Dependencies: [2195, 3, 5011, 5013, 1197, 15886, 1113, 572, 2174, 15888, 2]
// Exports: accessibilityLabelCalendarFormat, calendarFormat, calendarFormatCompact, dateStringToMoment, diffAsUnits, differenceInDays, formatDateForDatetimeLocal, getDaysRemainingInMonth, getESTDate, getMonthlyProgressPercentage, isSameDay, isSameHourMoment, isWithinInterval, unitsAsStrings, uses12HourClock

// Module 5010 (DateUtils)
import LoggerDefault from "Logger" /* 3 */;
import intl4 from "intl" /* 1113 */;
import preloaded_user_settings from "preloaded_user_settings" /* 1197 */;
import _modDef2174 from "module_2174" /* 2174 */;
import react_nativeDefault from "react-native" /* 5011 */;
import UserSettings from "UserSettings" /* 5013 */;
import SystemDateFormatter from "SystemDateFormatter" /* 15886 */;
import makeDateFormatterDefault from "makeDateFormatter" /* 15888 */;
import LocaleStore from "LocaleStore" /* 2195 */;
import Dispatcher_mod from "Dispatcher" /* 572 */;
import size from "module_2" /* 2 */;

function resetCache() {
  closure_6 = Object.create(null);
}
function syncHourCycleToIntlConfig() {
  const TimestampHourCycle = UserSettings.TimestampHourCycle;
  const setting = TimestampHourCycle.getSetting();
  let result = setting !== preloaded_user_settings.TimestampHourCycle.AUTO;
  if (result) {
    const tmp2Result = SystemDateFormatter;
    result = tmp2Result.supportsSystemDateFormatter();
  }
  const values = Object.values(tmp2(1113).intl.formatConfig.time);
  const iter = values[Symbol.iterator]();
  const nextResult = iter.next();
  while (iter !== undefined) {
    let tmp11 = nextResult;
    let tmp12 = null != nextResult;
    if (tmp12) {
      tmp12 = "hour" in tmp11;
    }
    if (tmp12) {
      if (result) {
        if (setting === preloaded_user_settings.TimestampHourCycle.H12) {
          tmp11.hourCycle = "h12";
        }
      }
      if (result) {
        if (setting === preloaded_user_settings.TimestampHourCycle.H23) {
          tmp11.hourCycle = "h23";
        }
      }
      delete tmp10["hourCycle"];
    }
    continue;
  }
}
function differenceInCalendarDays(date, date2) {
  let tmp = typeof date === "string";
  const _Math = Math;
  if (typeof date !== "string") {
    tmp = typeof date === "number";
  }
  if (!tmp) {
    const _Date = Date;
    tmp = date instanceof Date;
  }
  if (!tmp) {
    const obj = { d: date };
    logger.error("Invalid date given to startOfDay", obj);
    const _Date2 = Date;
    const self = this;
    const self2 = this;
    date = new Date();
  }
  const date1 = new Date(date);
  const time = date1.getTime();
  let tmp8 = typeof date2 === "string";
  const result = Math.floor((time - 60000 * date1.getTimezoneOffset()) / c5) * c5;
  if (typeof date2 !== "string") {
    tmp8 = typeof date2 === "number";
  }
  if (!tmp8) {
    const _Date3 = Date;
    tmp8 = date2 instanceof Date;
  }
  if (!tmp8) {
    const obj2 = { d: date2 };
    logger.error("Invalid date given to startOfDay", obj2);
    const _Date4 = Date;
    const self3 = this;
    const self4 = this;
    date2 = new Date();
  }
  const date3 = new Date(date2);
  const time1 = date3.getTime();
  return floor((result - Math.floor((time1 - 60000 * date3.getTimezoneOffset()) / c5) * c5) / c5);
}
function dateFormat(date, LL, setting) {
  let obj2 = date;
  const obj = _modDef2174;
  if (!obj.isMoment(date)) {
    obj2 = tmp(2174)(date);
  }
  const localeResult = obj2.locale();
  if (setting == null) {
    const TimestampHourCycle = UserSettings.TimestampHourCycle;
    setting = TimestampHourCycle.getSetting();
  }
  const combined = "" + localeResult + ":" + LL + ":" + setting;
  let tmp7 = closure_6[combined];
  if (null == tmp7) {
    const tmp9 = makeDateFormatterDefault(LL);
    closure_6[combined] = tmp9;
    tmp7 = tmp9;
  }
  let toDateResult = date;
  const tmpResult = _modDef2174;
  if (tmpResult.isMoment(date)) {
    toDateResult = date.toDate();
  }
  return tmp7(toDateResult);
}
const tmp2 = new LoggerDefault("DateUtils");
const logger = tmp2;
let c5 = 86400000;
let closure_6 = Object.create(null);
LocaleStore.addChangeListener(resetCache);
let tmp4 = react_nativeDefault(resetCache);
let Dispatcher = Dispatcher_mod;
const subscription = Dispatcher.subscribe("USER_SETTINGS_PROTO_UPDATE", syncHourCycleToIntlConfig);
Dispatcher = Dispatcher_mod;
const subscription1 = Dispatcher.subscribe("CONNECTION_OPEN", syncHourCycleToIntlConfig);
const items = [{ key: "days", millisecondsInUnit: 86400000 }, { key: "hours", millisecondsInUnit: 3600000 }, { key: "minutes", millisecondsInUnit: 60000 }, { key: "seconds", millisecondsInUnit: 1000 }];
let result = size.fileFinishedImporting("utils/DateUtils.tsx");

export { differenceInCalendarDays };
export function differenceInDays(date, date1) {
  const time = date.getTime();
  return (time - date1.getTime()) / c5;
}
export function isSameHourMoment(toDate, toDate2) {
  const toDateResult = toDate.toDate();
  const toDateResult1 = toDate2.toDate();
  let tmp = Math.abs(+toDateResult - +toDateResult1) <= 3600000;
  if (tmp) {
    const hours = toDateResult.getHours();
    tmp = hours === toDateResult1.getHours();
  }
  return tmp;
}
export function isSameDay(timestamp, timestamp2) {
  let tmp = Math.abs(+timestamp - +timestamp2) <= c5;
  if (tmp) {
    const date = timestamp.getDate();
    tmp = date === timestamp2.getDate();
  }
  return tmp;
}
export function isWithinInterval(timestamp, timestamp2, arg2) {
  const valueOfResult = timestamp.valueOf();
  return abs(valueOfResult - timestamp2.valueOf()) < arg2;
}
export function uses12HourClock() {
  const obj = SystemDateFormatter;
  if (obj.supportsSystemDateFormatter()) {
    const TimestampHourCycle = tmp(5013).TimestampHourCycle;
    const setting = TimestampHourCycle.getSetting();
    let tmp5 = setting === tmp(1197).TimestampHourCycle.H12;
    if (!tmp5) {
      let tmp6 = setting !== tmp(1197).TimestampHourCycle.H23;
      if (tmp6) {
        const _Intl = Intl;
        const self = this;
        const self2 = this;
        const dateTimeFormat = new Intl.DateTimeFormat(LocaleStore.locale, { hour: "numeric" });
        let flag = dateTimeFormat.resolvedOptions().hour12;
        if (flag == null) {
          flag = false;
        }
        tmp6 = flag;
      }
      tmp5 = tmp6;
    }
    return tmp5;
  } else {
    const obj2 = _modDef2174;
    const localeDataResult = obj2.localeData();
    const longDateFormatResult = localeDataResult.longDateFormat("LT");
    return longDateFormatResult.includes("h");
  }
}
export { dateFormat };
export function calendarFormat(timestamp, arg1, setting) {
  let flag = arg1;
  if (arg1 === undefined) {
    flag = false;
  }
  const obj = _modDef2174;
  const localeDataResult = obj.localeData();
  const obj2 = _modDef2174();
  let toDateResult = timestamp;
  const obj3 = _modDef2174;
  const tmp4 = differenceInCalendarDays;
  if (obj3.isMoment(timestamp)) {
    toDateResult = timestamp.toDate();
  }
  const tmp4Result = tmp4(toDateResult, obj2.toDate());
  if (tmp4Result < -1) {
    return dateFormat(timestamp, "L LT", setting);
  } else {
    let str2 = "lastDay";
    if (tmp4Result >= 0) {
      if (tmp4Result < 1) {
        str2 = "sameDay";
        if (flag) {
          return dateFormat(timestamp, "LT", setting);
        }
      } else {
        let str = "sameElse";
        if (tmp4Result < 2) {
          str = "nextDay";
        }
        str2 = str;
      }
    }
    const calendar = localeDataResult.calendar;
    let tmp9 = timestamp;
    const tmp8 = dateFormat;
    const tmpResult = _modDef2174;
    if (!tmpResult.isMoment(timestamp)) {
      tmp9 = tmp(2174)(timestamp);
    }
    return tmp8(timestamp, calendar(str2, tmp9, obj2), setting);
  }
}
export function calendarFormatCompact(timestamp, arg1) {
  const obj = _modDef2174;
  const localeDataResult = obj.localeData();
  const obj2 = _modDef2174();
  let toDateResult = timestamp;
  const obj3 = _modDef2174;
  const tmp4 = differenceInCalendarDays;
  if (obj3.isMoment(timestamp)) {
    toDateResult = timestamp.toDate();
  }
  const tmp4Result = tmp4(toDateResult, obj2.toDate());
  let str = "LT";
  const tmp7 = dateFormat;
  if (0 !== tmp4Result) {
    let str2;
    if (-1 === tmp4Result) {
      const calendar = localeDataResult.calendar;
      let tmp8 = timestamp;
      const tmpResult = _modDef2174;
      if (!tmpResult.isMoment(timestamp)) {
        tmp8 = tmp(2174)(timestamp);
      }
      str2 = calendar("lastDay", tmp8, obj2);
    } else {
      str2 = "L";
      if (tmp4Result > -7) {
        str2 = "dddd";
      }
    }
    str = str2;
  }
  return tmp7(timestamp, str, arg1);
}
export function dateStringToMoment(arg0) {
  if (arg0.length >= 200) {
    const _Error = Error;
    const self = this;
    const self2 = this;
    const error = new Error("Date string exceeds maximum length");
    throw error;
  } else {
    return _modDef2174(arg0);
  }
}
export function accessibilityLabelCalendarFormat(timestamp) {
  const obj = _modDef2174;
  const localeDataResult = obj.localeData();
  const date = new Date();
  const tmp5 = differenceInCalendarDays(timestamp, date);
  let str = "sameElse";
  const tmp6 = dateFormat;
  if (tmp5 >= -1) {
    let str2 = "lastDay";
    if (tmp5 >= 0) {
      let str3 = "sameDay";
      if (tmp5 >= 1) {
        let str4 = "sameElse";
        if (tmp5 < 2) {
          str4 = "nextDay";
        }
        str3 = str4;
      }
      str2 = str3;
    }
    str = str2;
  }
  let str5 = "LLL";
  if ("sameElse" !== str) {
    const calendar = localeDataResult.calendar;
    const tmp7 = _modDef2174(timestamp);
    str5 = calendar(str, tmp7, tmp(2174)(date));
  }
  return tmp6(timestamp, str5);
}
export function diffAsUnits(date, expiresAt) {
  let flag = arg2;
  if (arg2 === undefined) {
    flag = false;
  }
  let time;
  let closure_1;
  let num = 0;
  if (flag) {
    num = 1;
  }
  time = { days: 0, hours: 0, minutes: 0, seconds: num };
  if (date > expiresAt) {
    return time;
  } else {
    if (flag) {
      const _Number = Number;
      const _Number2 = Number;
      const sum = Number(date) + 1200;
      if (sum > Number(expiresAt)) {
        return time;
      }
    }
    const _Number3 = Number;
    const _Number4 = Number;
    const NumberResult = Number(expiresAt);
    closure_1 = NumberResult - Number(date);
    const item = items.forEach((item) => {
      let key;
      let millisecondsInUnit;
      ({ key, millisecondsInUnit } = item);
      time[key] = Math.floor(closure_1 / millisecondsInUnit);
      closure_1 = closure_1 - time[key] * millisecondsInUnit;
    });
    return time;
  }
}
export function unitsAsStrings(diffAsUnitsResult, time) {
  let formatToPlainStringResult;
  if (diffAsUnitsResult.days > 0) {
    const intl3 = intl4.intl;
    const obj4 = { days: null, hours: null };
    ({ days: obj3.days, hours: obj3.hours } = diffAsUnitsResult);
    formatToPlainStringResult = intl3.formatToPlainString(time.days, obj4);
  } else if (diffAsUnitsResult.hours > 0) {
    const intl2 = intl4.intl;
    time = { hours: null, minutes: null };
    ({ hours: obj2.hours, minutes: obj2.minutes } = diffAsUnitsResult);
    formatToPlainStringResult = intl2.formatToPlainString(time.hours, time);
  } else {
    const intl = intl4.intl;
    const _Math = Math;
    const formatToPlainString = intl.formatToPlainString;
    const minutes = time.minutes;
    const obj = { minutes: Math.max(1, diffAsUnitsResult.minutes) };
    formatToPlainStringResult = formatToPlainString(minutes, obj);
  }
  return formatToPlainStringResult;
}
export function getESTDate() {
  const date = new Date();
  const date1 = new Date(date.toLocaleString("en-US", { timeZone: "America/New_York" }));
  return date1;
}
export function getMonthlyProgressPercentage() {
  const date = new Date();
  const date1 = new Date(date.toLocaleString("en-US", { timeZone: "America/New_York" }));
  const fullYear = date1.getFullYear();
  const date2 = new Date(fullYear, date1.getMonth() + 1, 0);
  const date3 = date2.getDate();
  return date1.getDate() / date3 * 100;
}
export function getDaysRemainingInMonth() {
  const date = new Date();
  const date1 = new Date(date.toLocaleString("en-US", { timeZone: "America/New_York" }));
  const fullYear = date1.getFullYear();
  const date2 = new Date(fullYear, date1.getMonth() + 1, 0);
  const date3 = date2.getDate();
  return date3 - date1.getDate();
}
export function formatDateForDatetimeLocal(arg0) {
  let str = "";
  if (null != arg0) {
    if (arg0.length >= 200) {
      const _Error = Error;
      const self = this;
      const self2 = this;
      const error = new Error("Date string exceeds maximum length");
      throw error;
    } else {
      const obj = _modDef2174(arg0);
      str = obj.format("YYYY-MM-DDTHH:mm");
    }
  }
  return str;
}
