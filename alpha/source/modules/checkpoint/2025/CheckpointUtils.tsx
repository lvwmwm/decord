// Module ID: 6146
// Function ID: 6147
// Name: CheckpointUtils
// Dependencies: [5419, 6147, 1113, 6148, 6149, 6150, 6151, 6152, 6153, 6154, 6155, 6156, 6157, 2]
// Exports: getAccessibleVoiceDurationString, getCardAssetUrl, getCheckpointPowerBarUnits, getVoiceDurationString

// Module 6146 (CheckpointUtils)
import TimeUtils from "TimeUtils" /* 5419 */;
import getTimestampString from "getTimestampString" /* 6147 */;
import _modDef6148 from "module_6148" /* 6148 */;
import _modDef6149 from "module_6149" /* 6149 */;
import _modDef6150 from "module_6150" /* 6150 */;
import _modDef6151 from "module_6151" /* 6151 */;
import _modDef6152 from "module_6152" /* 6152 */;
import _modDef6153 from "module_6153" /* 6153 */;
import _modDef6154 from "module_6154" /* 6154 */;
import _modDef6155 from "module_6155" /* 6155 */;
import _modDef6156 from "module_6156" /* 6156 */;
import _modDef6157 from "module_6157" /* 6157 */;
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
    return _modDef6148;
  } else if (1 === cardId) {
    return _modDef6149;
  } else if (2 === cardId) {
    return _modDef6150;
  } else if (3 === cardId) {
    return _modDef6151;
  } else if (4 === cardId) {
    return _modDef6152;
  } else if (5 === cardId) {
    return _modDef6153;
  } else if (6 === cardId) {
    return _modDef6154;
  } else if (7 === cardId) {
    return _modDef6155;
  } else if (8 === cardId) {
    return _modDef6156;
  } else {
    return _modDef6157;
  }
}
export function getCheckpointPowerBarUnits(checkpointData) {
  return Math.min(Math.max(Math.round(checkpointData / 10), 1), 9);
}
