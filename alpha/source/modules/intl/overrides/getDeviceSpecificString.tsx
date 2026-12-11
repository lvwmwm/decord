// Module ID: 15978
// Function ID: 15979
// Name: getDeviceSpecificString
// Dependencies: [1113, 1631, 2]
// Exports: getDeviceSpecificString

// Module 15978 (getDeviceSpecificString)
import MetaQuestUtils from "MetaQuestUtils" /* 1631 */;
import size from "module_2" /* 2 */;

let tmp;
const intl2 = tmp(1113);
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
