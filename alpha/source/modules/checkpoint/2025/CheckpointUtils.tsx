// Module ID: 6268
// Function ID: 6269
// Name: CheckpointUtils
// Dependencies: [5530, 6269, 1114, 6270, 6271, 6272, 6273, 6274, 6275, 6276, 6277, 6278, 6279, 2]
// Exports: getAccessibleVoiceDurationString, getCardAssetUrl, getCheckpointPowerBarUnits, getVoiceDurationString

// Module 6268 (CheckpointUtils)
import TimeUtils from "TimeUtils" /* 5530 */;
import getTimestampString from "getTimestampString" /* 6269 */;
import _modDef6270 from "module_6270" /* 6270 */;
import _modDef6271 from "module_6271" /* 6271 */;
import _modDef6272 from "module_6272" /* 6272 */;
import _modDef6273 from "module_6273" /* 6273 */;
import _modDef6274 from "module_6274" /* 6274 */;
import _modDef6275 from "module_6275" /* 6275 */;
import _modDef6276 from "module_6276" /* 6276 */;
import _modDef6277 from "module_6277" /* 6277 */;
import _modDef6278 from "module_6278" /* 6278 */;
import _modDef6279 from "module_6279" /* 6279 */;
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
    return _modDef6270;
  } else if (1 === cardId) {
    return _modDef6271;
  } else if (2 === cardId) {
    return _modDef6272;
  } else if (3 === cardId) {
    return _modDef6273;
  } else if (4 === cardId) {
    return _modDef6274;
  } else if (5 === cardId) {
    return _modDef6275;
  } else if (6 === cardId) {
    return _modDef6276;
  } else if (7 === cardId) {
    return _modDef6277;
  } else if (8 === cardId) {
    return _modDef6278;
  } else {
    return _modDef6279;
  }
}
export function getCheckpointPowerBarUnits(checkpointData) {
  return Math.min(Math.max(Math.round(checkpointData / 10), 1), 9);
}
