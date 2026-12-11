// Module ID: 6183
// Function ID: 6184
// Name: CheckpointUtils
// Dependencies: [5457, 6184, 1113, 6185, 6186, 6187, 6188, 6189, 6190, 6191, 6192, 6193, 6194, 2]
// Exports: getAccessibleVoiceDurationString, getCardAssetUrl, getCheckpointPowerBarUnits, getVoiceDurationString

// Module 6183 (CheckpointUtils)
import TimeUtils from "TimeUtils" /* 5457 */;
import getTimestampString from "getTimestampString" /* 6184 */;
import _modDef6185 from "module_6185" /* 6185 */;
import _modDef6186 from "module_6186" /* 6186 */;
import _modDef6187 from "module_6187" /* 6187 */;
import _modDef6188 from "module_6188" /* 6188 */;
import _modDef6189 from "module_6189" /* 6189 */;
import _modDef6190 from "module_6190" /* 6190 */;
import _modDef6191 from "module_6191" /* 6191 */;
import _modDef6192 from "module_6192" /* 6192 */;
import _modDef6193 from "module_6193" /* 6193 */;
import _modDef6194 from "module_6194" /* 6194 */;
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
    return _modDef6185;
  } else if (1 === cardId) {
    return _modDef6186;
  } else if (2 === cardId) {
    return _modDef6187;
  } else if (3 === cardId) {
    return _modDef6188;
  } else if (4 === cardId) {
    return _modDef6189;
  } else if (5 === cardId) {
    return _modDef6190;
  } else if (6 === cardId) {
    return _modDef6191;
  } else if (7 === cardId) {
    return _modDef6192;
  } else if (8 === cardId) {
    return _modDef6193;
  } else {
    return _modDef6194;
  }
}
export function getCheckpointPowerBarUnits(checkpointData) {
  return Math.min(Math.max(Math.round(checkpointData / 10), 1), 9);
}
