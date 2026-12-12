// Module ID: 10854
// Function ID: 10855
// Name: conjurePublishBlockedReason
// Dependencies: [1113, 4381, 2]
// Exports: getConjurePublishBlockedCopy

// Module 10854 (conjurePublishBlockedReason)
import intl21 from "intl" /* 1113 */;
import _modDef4381 from "module_4381" /* 4381 */;
import size from "module_2" /* 2 */;

const ConjurePublishBlockedReason = { PUBLISH_APPROVAL_REQUIRED: "publish-approval-required", PUBLISH_ENROLL_APPROVAL_REQUIRED: "publish-enroll-approval-required", PUBLISH_LINK_APPROVAL_REQUIRED: "publish-link-approval-required", NO_PREVIEW: "no-preview", MISSING_MANAGE_SERVER: "missing-manage-server", MISSING_MANAGE_CHANNELS: "missing-manage-channels" };
const result = size.fileFinishedImporting("modules/conjure/publish/conjurePublishBlockedReason.tsx");

export { ConjurePublishBlockedReason };
export function getConjurePublishBlockedCopy(reason, override) {
  let body;
  let body1;
  let body2;
  let intl;
  let intl11;
  let intl12;
  let intl15;
  let intl16;
  let intl19;
  let intl2;
  let intl20;
  let intl3;
  let intl4;
  let intl5;
  let intl6;
  let intl7;
  let intl8;
  let obj;
  let str;
  let str2;
  let tmp4;
  if (obj.PUBLISH_APPROVAL_REQUIRED === reason) {
    let title;
    if (override != null) {
      title = override.title;
    }
    if (title == null) {
      const intl17 = intl21.intl;
      title = intl17.string(_modDef4381["5qiUbF"]);
    }
    const obj2 = { title, body, action: intl19.string(_modDef4381.z25acw), cancel: intl20.string(intl21.t["ETE/oC"]) };
    body = undefined;
    if (override != null) {
      body = override.body;
    }
    if (body == null) {
      const intl18 = intl21.intl;
      body = intl18.string(_modDef4381["8kdvyn"]);
    }
    intl19 = intl21.intl;
    intl20 = intl21.intl;
    return obj2;
  } else if (obj.PUBLISH_ENROLL_APPROVAL_REQUIRED === reason) {
    let title1;
    if (override != null) {
      title1 = override.title;
    }
    if (title1 == null) {
      const intl13 = intl21.intl;
      title1 = intl13.string(_modDef4381.UO6m21);
    }
    const obj3 = { title: title1, body: body1, action: intl15.string(_modDef4381.z25acw), cancel: intl16.string(intl21.t["ETE/oC"]) };
    body1 = undefined;
    if (override != null) {
      body1 = override.body;
    }
    if (body1 == null) {
      const intl14 = intl21.intl;
      body1 = intl14.string(_modDef4381.THVBXs);
    }
    intl15 = intl21.intl;
    intl16 = intl21.intl;
    return obj3;
  } else if (obj.PUBLISH_LINK_APPROVAL_REQUIRED === reason) {
    let title2;
    if (override != null) {
      title2 = override.title;
    }
    if (title2 == null) {
      const intl9 = intl21.intl;
      title2 = intl9.string(_modDef4381["6yJrna"]);
    }
    const obj4 = { title: title2, body: body2, action: intl11.string(_modDef4381.z25acw), cancel: intl12.string(intl21.t["ETE/oC"]) };
    body2 = undefined;
    if (override != null) {
      body2 = override.body;
    }
    if (body2 == null) {
      const intl10 = intl21.intl;
      body2 = intl10.string(_modDef4381.XFjPBA);
    }
    intl11 = intl21.intl;
    intl12 = intl21.intl;
    return obj4;
  } else if (obj.NO_PREVIEW === reason) {
    const obj5 = { title: intl6.string(_modDef4381.ZNGLFE), body: intl7.string(_modDef4381.ffxKGK), action: intl8.string(_modDef4381["/omTNx"]) };
    intl6 = intl21.intl;
    intl7 = intl21.intl;
    intl8 = intl21.intl;
    return obj5;
  } else if (obj.MISSING_MANAGE_SERVER === reason) {
    const obj6 = { title: intl4.string(_modDef4381.qpffbI), body: str2, action: intl5.string(intl21.t.BddRzS) };
    intl4 = intl21.intl;
    str2 = undefined;
    if (override != null) {
      str2 = override.body;
    }
    if (str2 == null) {
      str2 = "";
    }
    intl5 = tmp6(1113).intl;
    return obj6;
  } else if (obj.MISSING_MANAGE_CHANNELS === reason) {
    obj = { title: intl.string(_modDef4381.qpffbI), body: str, action: intl2.string(tmp4(4381).dVtQRH), cancel: intl3.string(intl21.t["ETE/oC"]) };
    intl = intl21.intl;
    str = undefined;
    tmp4 = importDefault;
    if (override != null) {
      str = override.body;
    }
    if (str == null) {
      str = "";
    }
    intl2 = tmp2(1113).intl;
    intl3 = tmp2(1113).intl;
    return obj;
  }
}
