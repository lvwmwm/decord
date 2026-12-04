// Module ID: 6154
// Function ID: 6155
// Name: CheckpointUtils
// Dependencies: [5434, 6155, 1113, 6156, 6157, 6158, 6159, 6160, 6161, 6162, 6163, 6164, 6165, 2]
// Exports: getAccessibleVoiceDurationString, getCardAssetUrl, getCheckpointPowerBarUnits, getVoiceDurationString

// Module 6154 (CheckpointUtils)
import TimeUtils from "TimeUtils" /* 5434 */;
import getTimestampString from "getTimestampString" /* 6155 */;
import _modDef6156 from "module_6156" /* 6156 */;
import _modDef6157 from "module_6157" /* 6157 */;
import _modDef6158 from "module_6158" /* 6158 */;
import _modDef6159 from "module_6159" /* 6159 */;
import _modDef6160 from "module_6160" /* 6160 */;
import _modDef6161 from "module_6161" /* 6161 */;
import _modDef6162 from "module_6162" /* 6162 */;
import _modDef6163 from "module_6163" /* 6163 */;
import _modDef6164 from "module_6164" /* 6164 */;
import _modDef6165 from "module_6165" /* 6165 */;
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
    return _modDef6156;
  } else if (1 === cardId) {
    return _modDef6157;
  } else if (2 === cardId) {
    return _modDef6158;
  } else if (3 === cardId) {
    return _modDef6159;
  } else if (4 === cardId) {
    return _modDef6160;
  } else if (5 === cardId) {
    return _modDef6161;
  } else if (6 === cardId) {
    return _modDef6162;
  } else if (7 === cardId) {
    return _modDef6163;
  } else if (8 === cardId) {
    return _modDef6164;
  } else {
    return _modDef6165;
  }
}
export function getCheckpointPowerBarUnits(checkpointData) {
  return Math.min(Math.max(Math.round(checkpointData / 10), 1), 9);
}
