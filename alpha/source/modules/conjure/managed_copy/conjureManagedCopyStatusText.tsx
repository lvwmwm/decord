// Module ID: 11143
// Function ID: 11144
// Name: conjureManagedCopyStatusText
// Dependencies: [1114, 4499, 5223, 2]
// Exports: conjureCopySourceLine, conjureCopySyncLine

// Module 11143 (conjureManagedCopyStatusText)
import intl9 from "intl" /* 1114 */;
import _modDef4499 from "module_4499" /* 4499 */;
import DateUtils from "DateUtils" /* 5223 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/conjure/managed_copy/conjureManagedCopyStatusText.tsx");

export function conjureCopySourceLine(sourceName, manualPublish) {
  let stringResult;
  sourceName = sourceName.sourceName;
  if (null == sourceName) {
    const intl2 = intl9.intl;
    const string = intl2.string;
    const tmp9 = _modDef4499;
    stringResult = string(manualPublish ? tmp9["5wuDGB"] : tmp9.rxvuqx);
  } else {
    const intl = intl9.intl;
    const formatToPlainString = intl.formatToPlainString;
    const tmp4 = _modDef4499;
    const obj = { name: sourceName };
    stringResult = formatToPlainString(manualPublish ? tmp4.HHthpS : tmp4.qpGg7d, obj);
  }
  return stringResult;
}
export function conjureCopySyncLine(lastSync, updatesPaused, arg2) {
  let flag = arg2;
  if (arg2 === undefined) {
    flag = false;
  }
  const tmp = updatesPaused;
  if (tmp) {
    const intl8 = intl9.intl;
    return intl8.string(_modDef4499["uV/luq"]);
  } else {
    let status1;
    if (lastSync != null) {
      status1 = lastSync.status;
    }
    if ("updating" === status1) {
      const intl7 = intl9.intl;
      return intl7.string(_modDef4499.sFOiWF);
    } else if (flag) {
      const intl6 = intl9.intl;
      return intl6.string(_modDef4499.ZZaGps);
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
            const intl4 = tmp21(1114).intl;
            const obj2 = { time: dateFormatResult };
            return intl4.formatToPlainString(_modDef4499["6rQ8So"], obj2);
          } else if ("failed" === status) {
            const intl3 = tmp21(1114).intl;
            const obj3 = { time: dateFormatResult };
            return intl3.formatToPlainString(_modDef4499.HZnsMq, obj3);
          } else if ("held" === status) {
            const intl2 = tmp21(1114).intl;
            return intl2.string(_modDef4499.AwPHix);
          } else {
            const intl = tmp21(1114).intl;
            const obj = { time: dateFormatResult };
            return intl.formatToPlainString(_modDef4499.yc0AaP, obj);
          }
        }
      }
      const intl5 = intl9.intl;
      return intl5.string(_modDef4499.gHndTq);
    }
  }
}
