// Module ID: 6253
// Function ID: 6254
// Name: CheckpointUtils
// Dependencies: [5524, 6254, 1114, 6255, 6256, 6257, 6258, 6259, 6260, 6261, 6262, 6263, 6264, 2]
// Exports: getAccessibleVoiceDurationString, getCardAssetUrl, getCheckpointPowerBarUnits, getVoiceDurationString

// Module 6253 (CheckpointUtils)
import TimeUtils from "TimeUtils" /* 5524 */;
import getTimestampString from "getTimestampString" /* 6254 */;
import _modDef6255 from "module_6255" /* 6255 */;
import _modDef6256 from "module_6256" /* 6256 */;
import _modDef6257 from "module_6257" /* 6257 */;
import _modDef6258 from "module_6258" /* 6258 */;
import _modDef6259 from "module_6259" /* 6259 */;
import _modDef6260 from "module_6260" /* 6260 */;
import _modDef6261 from "module_6261" /* 6261 */;
import _modDef6262 from "module_6262" /* 6262 */;
import _modDef6263 from "module_6263" /* 6263 */;
import _modDef6264 from "module_6264" /* 6264 */;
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
    return _modDef6255;
  } else if (1 === cardId) {
    return _modDef6256;
  } else if (2 === cardId) {
    return _modDef6257;
  } else if (3 === cardId) {
    return _modDef6258;
  } else if (4 === cardId) {
    return _modDef6259;
  } else if (5 === cardId) {
    return _modDef6260;
  } else if (6 === cardId) {
    return _modDef6261;
  } else if (7 === cardId) {
    return _modDef6262;
  } else if (8 === cardId) {
    return _modDef6263;
  } else {
    return _modDef6264;
  }
}
export function getCheckpointPowerBarUnits(checkpointData) {
  return Math.min(Math.max(Math.round(checkpointData / 10), 1), 9);
}
