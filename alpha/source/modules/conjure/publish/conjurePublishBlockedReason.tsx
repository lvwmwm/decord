// Module ID: 10691
// Function ID: 10692
// Name: conjurePublishBlockedReason
// Dependencies: [1113, 4370, 2]
// Exports: getConjurePublishBlockedCopy

// Module 10691 (conjurePublishBlockedReason)
import intl17 from "intl" /* 1113 */;
import _modDef4370 from "module_4370" /* 4370 */;
import size from "module_2" /* 2 */;

const ConjurePublishBlockedReason = { PUBLISH_APPROVAL_REQUIRED: "publish-approval-required", PUBLISH_ENROLL_APPROVAL_REQUIRED: "publish-enroll-approval-required", NO_PREVIEW: "no-preview", MISSING_MANAGE_SERVER: "missing-manage-server", MISSING_MANAGE_CHANNELS: "missing-manage-channels" };
const result = size.fileFinishedImporting("modules/conjure/publish/conjurePublishBlockedReason.tsx");

export { ConjurePublishBlockedReason };
export function getConjurePublishBlockedCopy(reason, message) {
  let intl;
  let intl10;
  let intl11;
  let intl12;
  let intl13;
  let intl14;
  let intl15;
  let intl16;
  let intl2;
  let intl3;
  let intl4;
  let intl5;
  let intl6;
  let intl7;
  let intl8;
  let intl9;
  let obj;
  let str;
  let tmp4;
  if (obj.PUBLISH_APPROVAL_REQUIRED === reason) {
    const obj2 = { title: intl13.string(_modDef4370["5qiUbF"]), body: intl14.string(_modDef4370["8kdvyn"]), action: intl15.string(_modDef4370.z25acw), cancel: intl16.string(intl17.t["ETE/oC"]) };
    intl13 = intl17.intl;
    intl14 = intl17.intl;
    intl15 = intl17.intl;
    intl16 = intl17.intl;
    return obj2;
  } else if (obj.PUBLISH_ENROLL_APPROVAL_REQUIRED === reason) {
    const obj3 = { title: intl9.string(_modDef4370.UO6m21), body: intl10.string(_modDef4370.THVBXs), action: intl11.string(_modDef4370.z25acw), cancel: intl12.string(intl17.t["ETE/oC"]) };
    intl9 = intl17.intl;
    intl10 = intl17.intl;
    intl11 = intl17.intl;
    intl12 = intl17.intl;
    return obj3;
  } else if (obj.NO_PREVIEW === reason) {
    const obj4 = { title: intl6.string(_modDef4370.ZNGLFE), body: intl7.string(_modDef4370.ffxKGK), action: intl8.string(_modDef4370["/omTNx"]) };
    intl6 = intl17.intl;
    intl7 = intl17.intl;
    intl8 = intl17.intl;
    return obj4;
  } else {
    let str2 = message;
    if (obj.MISSING_MANAGE_SERVER === reason) {
      const obj5 = { title: intl4.string(_modDef4370.qpffbI), body: str2, action: intl5.string(intl17.t.BddRzS) };
      intl4 = intl17.intl;
      if (str2 == null) {
        str2 = "";
      }
      intl5 = tmp6(1113).intl;
      return obj5;
    } else if (obj.MISSING_MANAGE_CHANNELS === reason) {
      obj = { title: intl.string(_modDef4370.qpffbI), body: str, action: intl2.string(tmp4(4370).dVtQRH), cancel: intl3.string(intl17.t["ETE/oC"]) };
      intl = intl17.intl;
      str = str2;
      tmp4 = importDefault;
      if (str2 == null) {
        str = "";
      }
      intl2 = tmp2(1113).intl;
      intl3 = tmp2(1113).intl;
      return obj;
    }
  }
}
