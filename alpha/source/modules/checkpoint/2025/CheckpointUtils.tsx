// Module ID: 6278
// Function ID: 6279
// Name: CheckpointUtils
// Dependencies: [5535, 6279, 1114, 6280, 6281, 6282, 6283, 6284, 6285, 6286, 6287, 6288, 6289, 2]
// Exports: getAccessibleVoiceDurationString, getCardAssetUrl, getCheckpointPowerBarUnits, getVoiceDurationString

// Module 6278 (CheckpointUtils)
import TimeUtils from "TimeUtils" /* 5535 */;
import getTimestampString from "getTimestampString" /* 6279 */;
import _modDef6280 from "module_6280" /* 6280 */;
import _modDef6281 from "module_6281" /* 6281 */;
import _modDef6282 from "module_6282" /* 6282 */;
import _modDef6283 from "module_6283" /* 6283 */;
import _modDef6284 from "module_6284" /* 6284 */;
import _modDef6285 from "module_6285" /* 6285 */;
import _modDef6286 from "module_6286" /* 6286 */;
import _modDef6287 from "module_6287" /* 6287 */;
import _modDef6288 from "module_6288" /* 6288 */;
import _modDef6289 from "module_6289" /* 6289 */;
import size from "module_2" /* 2 */;

const items = [TimeUtils.TimeUnits.HOURS, TimeUtils.TimeUnits.MINUTES];
const result = size.fileFinishedImporting("modules/checkpoint/2025/CheckpointUtils.tsx");

export function getVoiceDurationString(totalVoiceMinutes) {
  let time;
  let unit;
  const obj = TimeUtils;
  const timeAndUnit = obj.getTimeAndUnit(totalVoiceMinutes, items);
  ({ time, unit } = timeAndUnit);
  const obj2 = getTimestampString;
  const time2 = obj2.getAbbreviatedFormatter();
  if (null == time) {
    const intl3 = tmp(1114).intl;
    return intl3.formatToPlainString(time2.minutes, { minutes: 0 });
  } else {
    let formatToPlainStringResult;
    const _Math = Math;
    const rounded = Math.round(time);
    if (unit === TimeUtils.TimeUnits.HOURS) {
      const intl2 = tmp(1114).intl;
      const obj3 = { hours: rounded };
      formatToPlainStringResult = intl2.formatToPlainString(time2.hours, obj3);
    } else {
      const intl = tmp(1114).intl;
      const obj4 = { minutes: rounded };
      formatToPlainStringResult = intl.formatToPlainString(time2.minutes, obj4);
    }
    return formatToPlainStringResult;
  }
}
export function getAccessibleVoiceDurationString(rounded) {
  let formatToPlainStringResult;
  const obj = TimeUtils;
  const timeAndUnit = obj.getTimeAndUnit(rounded, items);
  let num = timeAndUnit.time;
  const unit = timeAndUnit.unit;
  const _Math = Math;
  if (num == null) {
    num = 0;
  }
  const roundResult = round(num);
  if (unit === TimeUtils.TimeUnits.HOURS) {
    const intl2 = tmp(1114).intl;
    const obj2 = { hours: roundResult };
    formatToPlainStringResult = intl2.formatToPlainString(tmp(1114).t.xCjYxK, obj2);
  } else {
    const intl = tmp(1114).intl;
    const obj3 = { minutes: roundResult };
    formatToPlainStringResult = intl.formatToPlainString(tmp(1114).t.iXLF9W, obj3);
  }
  return formatToPlainStringResult;
}
export function getCardAssetUrl(cardId) {
  if (0 === cardId) {
    return _modDef6280;
  } else if (1 === cardId) {
    return _modDef6281;
  } else if (2 === cardId) {
    return _modDef6282;
  } else if (3 === cardId) {
    return _modDef6283;
  } else if (4 === cardId) {
    return _modDef6284;
  } else if (5 === cardId) {
    return _modDef6285;
  } else if (6 === cardId) {
    return _modDef6286;
  } else if (7 === cardId) {
    return _modDef6287;
  } else if (8 === cardId) {
    return _modDef6288;
  } else {
    return _modDef6289;
  }
}
export function getCheckpointPowerBarUnits(checkpointData) {
  return Math.min(Math.max(Math.round(checkpointData / 10), 1), 9);
}
