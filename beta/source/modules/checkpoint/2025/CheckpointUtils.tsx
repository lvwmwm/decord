// Module ID: 6346
// Function ID: 6347
// Name: CheckpointUtils
// Dependencies: [5604, 6347, 1114, 6348, 6349, 6350, 6351, 6352, 6353, 6354, 6355, 6356, 6357, 2]
// Exports: getAccessibleVoiceDurationString, getCardAssetUrl, getCheckpointPowerBarUnits, getVoiceDurationString

// Module 6346 (CheckpointUtils)
import TimeUtils from "TimeUtils" /* 5604 */;
import getTimestampString from "getTimestampString" /* 6347 */;
import _modDef6348 from "module_6348" /* 6348 */;
import _modDef6349 from "module_6349" /* 6349 */;
import _modDef6350 from "module_6350" /* 6350 */;
import _modDef6351 from "module_6351" /* 6351 */;
import _modDef6352 from "module_6352" /* 6352 */;
import _modDef6353 from "module_6353" /* 6353 */;
import _modDef6354 from "module_6354" /* 6354 */;
import _modDef6355 from "module_6355" /* 6355 */;
import _modDef6356 from "module_6356" /* 6356 */;
import _modDef6357 from "module_6357" /* 6357 */;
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
    return _modDef6348;
  } else if (1 === cardId) {
    return _modDef6349;
  } else if (2 === cardId) {
    return _modDef6350;
  } else if (3 === cardId) {
    return _modDef6351;
  } else if (4 === cardId) {
    return _modDef6352;
  } else if (5 === cardId) {
    return _modDef6353;
  } else if (6 === cardId) {
    return _modDef6354;
  } else if (7 === cardId) {
    return _modDef6355;
  } else if (8 === cardId) {
    return _modDef6356;
  } else {
    return _modDef6357;
  }
}
export function getCheckpointPowerBarUnits(checkpointData) {
  return Math.min(Math.max(Math.round(checkpointData / 10), 1), 9);
}
