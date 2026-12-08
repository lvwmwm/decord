// Module ID: 6132
// Function ID: 6133
// Name: CheckpointUtils
// Dependencies: [5405, 6133, 1113, 6134, 6135, 6136, 6137, 6138, 6139, 6140, 6141, 6142, 6143, 2]
// Exports: getAccessibleVoiceDurationString, getCardAssetUrl, getCheckpointPowerBarUnits, getVoiceDurationString

// Module 6132 (CheckpointUtils)
import TimeUtils from "TimeUtils" /* 5405 */;
import getTimestampString from "getTimestampString" /* 6133 */;
import _modDef6134 from "module_6134" /* 6134 */;
import _modDef6135 from "module_6135" /* 6135 */;
import _modDef6136 from "module_6136" /* 6136 */;
import _modDef6137 from "module_6137" /* 6137 */;
import _modDef6138 from "module_6138" /* 6138 */;
import _modDef6139 from "module_6139" /* 6139 */;
import _modDef6140 from "module_6140" /* 6140 */;
import _modDef6141 from "module_6141" /* 6141 */;
import _modDef6142 from "module_6142" /* 6142 */;
import _modDef6143 from "module_6143" /* 6143 */;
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
    const intl3 = tmp(1113).intl;
    return intl3.formatToPlainString(time2.minutes, { minutes: 0 });
  } else {
    let formatToPlainStringResult;
    const _Math = Math;
    const rounded = Math.round(time);
    if (unit === TimeUtils.TimeUnits.HOURS) {
      const intl2 = tmp(1113).intl;
      const obj3 = { hours: rounded };
      formatToPlainStringResult = intl2.formatToPlainString(time2.hours, obj3);
    } else {
      const intl = tmp(1113).intl;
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
    const intl2 = tmp(1113).intl;
    const obj2 = { hours: roundResult };
    formatToPlainStringResult = intl2.formatToPlainString(tmp(1113).t.xCjYxK, obj2);
  } else {
    const intl = tmp(1113).intl;
    const obj3 = { minutes: roundResult };
    formatToPlainStringResult = intl.formatToPlainString(tmp(1113).t.iXLF9W, obj3);
  }
  return formatToPlainStringResult;
}
export function getCardAssetUrl(cardId) {
  if (0 === cardId) {
    return _modDef6134;
  } else if (1 === cardId) {
    return _modDef6135;
  } else if (2 === cardId) {
    return _modDef6136;
  } else if (3 === cardId) {
    return _modDef6137;
  } else if (4 === cardId) {
    return _modDef6138;
  } else if (5 === cardId) {
    return _modDef6139;
  } else if (6 === cardId) {
    return _modDef6140;
  } else if (7 === cardId) {
    return _modDef6141;
  } else if (8 === cardId) {
    return _modDef6142;
  } else {
    return _modDef6143;
  }
}
export function getCheckpointPowerBarUnits(checkpointData) {
  return Math.min(Math.max(Math.round(checkpointData / 10), 1), 9);
}
