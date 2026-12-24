// Module ID: 11046
// Function ID: 11047
// Name: conjurePublishBlockedReason
// Dependencies: [1114, 4497, 2]
// Exports: getConjurePublishBlockedCopy

// Module 11046 (conjurePublishBlockedReason)
import intl24 from "intl" /* 1114 */;
import _modDef4497 from "module_4497" /* 4497 */;
import size from "module_2" /* 2 */;

const ConjurePublishBlockedReason = { PUBLISH_APPROVAL_REQUIRED: "publish-approval-required", PUBLISH_ENROLL_APPROVAL_REQUIRED: "publish-enroll-approval-required", PUBLISH_LINK_APPROVAL_REQUIRED: "publish-link-approval-required", NO_PREVIEW: "no-preview", MISSING_MANAGE_SERVER: "missing-manage-server", MISSING_MANAGE_CHANNELS: "missing-manage-channels", PUBLISH_FAILED: "publish-failed" };
const result = size.fileFinishedImporting("modules/conjure/publish/conjurePublishBlockedReason.tsx");

export { ConjurePublishBlockedReason };
export function getConjurePublishBlockedCopy(reason, override) {
  let body;
  let body1;
  let body2;
  let body3;
  let intl;
  let intl10;
  let intl11;
  let intl14;
  let intl15;
  let intl18;
  let intl19;
  let intl22;
  let intl23;
  let intl3;
  let intl4;
  let intl5;
  let intl6;
  let intl7;
  let intl8;
  let intl9;
  let obj;
  let str;
  let str2;
  let tmp9;
  if (obj.PUBLISH_APPROVAL_REQUIRED === reason) {
    let title;
    if (override != null) {
      title = override.title;
    }
    if (title == null) {
      const intl20 = intl24.intl;
      title = intl20.string(_modDef4497["5qiUbF"]);
    }
    const obj2 = { title, body, action: intl22.string(_modDef4497.z25acw), cancel: intl23.string(intl24.t["ETE/oC"]) };
    body = undefined;
    if (override != null) {
      body = override.body;
    }
    if (body == null) {
      const intl21 = intl24.intl;
      body = intl21.string(_modDef4497["8kdvyn"]);
    }
    intl22 = intl24.intl;
    intl23 = intl24.intl;
    return obj2;
  } else if (obj.PUBLISH_ENROLL_APPROVAL_REQUIRED === reason) {
    let title1;
    if (override != null) {
      title1 = override.title;
    }
    if (title1 == null) {
      const intl16 = intl24.intl;
      title1 = intl16.string(_modDef4497.UO6m21);
    }
    const obj3 = { title: title1, body: body1, action: intl18.string(_modDef4497.z25acw), cancel: intl19.string(intl24.t["ETE/oC"]) };
    body1 = undefined;
    if (override != null) {
      body1 = override.body;
    }
    if (body1 == null) {
      const intl17 = intl24.intl;
      body1 = intl17.string(_modDef4497.THVBXs);
    }
    intl18 = intl24.intl;
    intl19 = intl24.intl;
    return obj3;
  } else if (obj.PUBLISH_LINK_APPROVAL_REQUIRED === reason) {
    let title2;
    if (override != null) {
      title2 = override.title;
    }
    if (title2 == null) {
      const intl12 = intl24.intl;
      title2 = intl12.string(_modDef4497["6yJrna"]);
    }
    const obj4 = { title: title2, body: body2, action: intl14.string(_modDef4497.z25acw), cancel: intl15.string(intl24.t["ETE/oC"]) };
    body2 = undefined;
    if (override != null) {
      body2 = override.body;
    }
    if (body2 == null) {
      const intl13 = intl24.intl;
      body2 = intl13.string(_modDef4497.XFjPBA);
    }
    intl14 = intl24.intl;
    intl15 = intl24.intl;
    return obj4;
  } else if (obj.NO_PREVIEW === reason) {
    const obj5 = { title: intl9.string(_modDef4497.ZNGLFE), body: intl10.string(_modDef4497.ffxKGK), action: intl11.string(_modDef4497["/omTNx"]) };
    intl9 = intl24.intl;
    intl10 = intl24.intl;
    intl11 = intl24.intl;
    return obj5;
  } else if (obj.MISSING_MANAGE_SERVER === reason) {
    const obj6 = { title: intl7.string(_modDef4497.qpffbI), body: str2, action: intl8.string(intl24.t.BddRzS) };
    intl7 = intl24.intl;
    str2 = undefined;
    if (override != null) {
      str2 = override.body;
    }
    if (str2 == null) {
      str2 = "";
    }
    intl8 = tmp11(1114).intl;
    return obj6;
  } else if (obj.MISSING_MANAGE_CHANNELS === reason) {
    const obj7 = { title: intl4.string(_modDef4497.qpffbI), body: str, action: intl5.string(tmp9(4497).dVtQRH), cancel: intl6.string(intl24.t["ETE/oC"]) };
    intl4 = intl24.intl;
    str = undefined;
    tmp9 = importDefault;
    if (override != null) {
      str = override.body;
    }
    if (str == null) {
      str = "";
    }
    intl5 = tmp7(1114).intl;
    intl6 = tmp7(1114).intl;
    return obj7;
  } else if (obj.PUBLISH_FAILED === reason) {
    obj = { title: intl.string(_modDef4497["9fmb/7"]), body: body3, action: intl3.string(intl24.t.BddRzS) };
    intl = intl24.intl;
    body3 = undefined;
    const tmp4 = importDefault;
    if (override != null) {
      body3 = override.body;
    }
    if (body3 == null) {
      const intl2 = tmp2(1114).intl;
      body3 = intl2.string(tmp4(4497).gMWZeG);
    }
    intl3 = tmp2(1114).intl;
    return obj;
  }
}
