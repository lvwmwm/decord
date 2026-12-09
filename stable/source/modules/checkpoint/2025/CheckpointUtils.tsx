// Module ID: 6465
// Function ID: 6466
// Name: CheckpointUtils
// Dependencies: [5885, 6466, 1112, 6467, 6468, 6469, 6470, 6471, 6472, 6473, 6474, 6475, 6476, 2]
// Exports: getAccessibleVoiceDurationString, getCardAssetUrl, getCheckpointPowerBarUnits, getVoiceDurationString

// Module 6465 (CheckpointUtils)
import TimeUtils from "TimeUtils" /* 5885 */;
import getTimestampString from "getTimestampString" /* 6466 */;
import _modDef6467 from "module_6467" /* 6467 */;
import _modDef6468 from "module_6468" /* 6468 */;
import _modDef6469 from "module_6469" /* 6469 */;
import _modDef6470 from "module_6470" /* 6470 */;
import _modDef6471 from "module_6471" /* 6471 */;
import _modDef6472 from "module_6472" /* 6472 */;
import _modDef6473 from "module_6473" /* 6473 */;
import _modDef6474 from "module_6474" /* 6474 */;
import _modDef6475 from "module_6475" /* 6475 */;
import _modDef6476 from "module_6476" /* 6476 */;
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
    const intl3 = tmp(1112).intl;
    return intl3.formatToPlainString(time2.minutes, { minutes: 0 });
  } else {
    let formatToPlainStringResult;
    const _Math = Math;
    const rounded = Math.round(time);
    if (unit === TimeUtils.TimeUnits.HOURS) {
      const intl2 = tmp(1112).intl;
      const obj3 = { hours: rounded };
      formatToPlainStringResult = intl2.formatToPlainString(time2.hours, obj3);
    } else {
      const intl = tmp(1112).intl;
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
    const intl2 = tmp(1112).intl;
    const obj2 = { hours: roundResult };
    formatToPlainStringResult = intl2.formatToPlainString(tmp(1112).t.xCjYxK, obj2);
  } else {
    const intl = tmp(1112).intl;
    const obj3 = { minutes: roundResult };
    formatToPlainStringResult = intl.formatToPlainString(tmp(1112).t.iXLF9W, obj3);
  }
  return formatToPlainStringResult;
}
export function getCardAssetUrl(cardId) {
  if (0 === cardId) {
    return _modDef6467;
  } else if (1 === cardId) {
    return _modDef6468;
  } else if (2 === cardId) {
    return _modDef6469;
  } else if (3 === cardId) {
    return _modDef6470;
  } else if (4 === cardId) {
    return _modDef6471;
  } else if (5 === cardId) {
    return _modDef6472;
  } else if (6 === cardId) {
    return _modDef6473;
  } else if (7 === cardId) {
    return _modDef6474;
  } else if (8 === cardId) {
    return _modDef6475;
  } else {
    return _modDef6476;
  }
}
export function getCheckpointPowerBarUnits(checkpointData) {
  return Math.min(Math.max(Math.round(checkpointData / 10), 1), 9);
}
