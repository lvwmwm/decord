// Module ID: 15682
// Function ID: 15683
// Name: getDeviceSpecificString
// Dependencies: [1112, 1629, 2]
// Exports: getDeviceSpecificString

// Module 15682 (getDeviceSpecificString)
import MetaQuestUtils from "MetaQuestUtils" /* 1629 */;
import size from "module_2" /* 2 */;

let tmp;
const intl2 = tmp(1112);
const result = size.fileFinishedImporting("modules/intl/overrides/getDeviceSpecificString.tsx");

export function getDeviceSpecificString(arg0, _2Yp7dF) {
  let str = null;
  const obj = MetaQuestUtils;
  if (obj.isMetaQuest()) {
    str = "quest";
  }
  let tmp3 = null;
  if (null != str) {
    tmp3 = arg0[str];
  }
  if (tmp3 == null) {
    tmp3 = _2Yp7dF;
  }
  const intl = intl2.intl;
  return intl.string(tmp3);
}
