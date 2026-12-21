// Module ID: 11024
// Function ID: 11025
// Name: conjureManagedCopyStatusText
// Dependencies: [1114, 4434, 5124, 2]
// Exports: conjureCopySourceLine, conjureCopySyncLine

// Module 11024 (conjureManagedCopyStatusText)
import intl7 from "intl" /* 1114 */;
import _modDef4434 from "module_4434" /* 4434 */;
import DateUtils from "DateUtils" /* 5124 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/conjure/managed_copy/conjureManagedCopyStatusText.tsx");

export function conjureCopySourceLine(sourceName, manualPublish) {
  let stringResult;
  sourceName = sourceName.sourceName;
  if (null == sourceName) {
    const intl2 = intl7.intl;
    const string = intl2.string;
    const tmp9 = _modDef4434;
    stringResult = string(manualPublish ? tmp9["5wuDGB"] : tmp9.rxvuqx);
  } else {
    const intl = intl7.intl;
    const formatToPlainString = intl.formatToPlainString;
    const tmp4 = _modDef4434;
    const obj = { name: sourceName };
    stringResult = formatToPlainString(manualPublish ? tmp4.HHthpS : tmp4.qpGg7d, obj);
  }
  return stringResult;
}
export function conjureCopySyncLine(lastSync, updatesPaused) {
  const tmp = updatesPaused;
  if (tmp) {
    const intl6 = intl7.intl;
    return intl6.string(_modDef4434["uV/luq"]);
  } else {
    if (null != lastSync) {
      if (null != lastSync.atMs) {
        const _Date = Date;
        const self = this;
        const self2 = this;
        const dateFormat = DateUtils.dateFormat;
        DateUtils;
        const date = new Date(lastSync.atMs);
        const dateFormatResult = dateFormat(date, "LLL");
        const status = lastSync.status;
        if ("updated" === status) {
          const intl4 = tmp14(1114).intl;
          const obj2 = { time: dateFormatResult };
          return intl4.formatToPlainString(_modDef4434["6rQ8So"], obj2);
        } else if ("failed" === status) {
          const intl3 = tmp14(1114).intl;
          const obj3 = { time: dateFormatResult };
          return intl3.formatToPlainString(_modDef4434.HZnsMq, obj3);
        } else if ("held" === status) {
          const intl2 = tmp14(1114).intl;
          return intl2.string(_modDef4434.AwPHix);
        } else {
          const intl = tmp14(1114).intl;
          const obj = { time: dateFormatResult };
          return intl.formatToPlainString(_modDef4434.yc0AaP, obj);
        }
      }
    }
    const intl5 = intl7.intl;
    return intl5.string(_modDef4434.gHndTq);
  }
}
