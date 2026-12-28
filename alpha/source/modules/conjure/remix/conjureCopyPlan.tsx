// Module ID: 11322
// Function ID: 11323
// Name: conjureCopyPlan
// Dependencies: [8040, 1114, 4499, 11323, 11024, 11063, 11324, 11325, 2]
// Exports: conjureCopyAutoPublishes, conjureCopyChangesMaxLength, conjureCopyConversionMessage, conjureCopyKeepsUpdates, conjureCopySubmitLabel, sendConjureCopyFirstMessage

// Module 11322 (conjureCopyPlan)
import intl3 from "intl" /* 1114 */;
import _modDef4499 from "module_4499" /* 4499 */;
import ConjureConnectionStore from "ConjureConnectionStore" /* 8040 */;
import ConjureRemix from "ConjureRemix" /* 11024 */;
import useIsConjureProjectLive from "useIsConjureProjectLive" /* 11063 */;
import conjureUserMessageLimit from "conjureUserMessageLimit" /* 11323 */;
import conjureMoveSettling from "conjureMoveSettling" /* 11324 */;
import startConjureScopeMigration from "startConjureScopeMigration" /* 11325 */;
import size from "module_2" /* 2 */;

const sendUserMessage = ConjureConnectionStore.sendUserMessage;
let result = size.fileFinishedImporting("modules/conjure/remix/conjureCopyPlan.tsx");

export function conjureCopyConversionMessage(arg0, arg1) {
  let S7cmxq;
  let str = arg2;
  if (arg2 === undefined) {
    str = "";
  }
  let str2 = arg0;
  if (arg0 == null) {
    str2 = "";
  }
  const trimmed = str2.trim();
  let str3 = "this app";
  if ("" !== trimmed) {
    str3 = trimmed;
  }
  const intl = intl3.intl;
  const formatToPlainString = intl.formatToPlainString;
  if ("added" === arg1) {
    S7cmxq = _modDef4499.nN91Bk;
  } else {
    S7cmxq = _modDef4499.S7cmxq;
  }
  const formatToPlainStringResult = formatToPlainString(S7cmxq, { projectName: str3 });
  const trimmed1 = str.trim();
  let combined = formatToPlainStringResult;
  if ("" !== trimmed1) {
    const _HermesInternal = HermesInternal;
    combined = "" + formatToPlainStringResult + "\n\n" + trimmed1;
  }
  return combined;
}
export function conjureCopyChangesMaxLength() {
  let str = arg0;
  if (arg0 === undefined) {
    str = "";
  }
  let str2 = str;
  const _Math = Math;
  if (str == null) {
    str2 = "";
  }
  const trimmed = str2.trim();
  let str3 = "this app";
  let str4 = "this app";
  if ("" !== trimmed) {
    str4 = trimmed;
  }
  const intl = intl3.intl;
  const formatToPlainStringResult = intl.formatToPlainString(_modDef4499.nN91Bk, { projectName: str4 });
  const trimmed1 = "".trim();
  let combined = formatToPlainStringResult;
  if ("" !== trimmed1) {
    const _HermesInternal = HermesInternal;
    combined = "" + formatToPlainStringResult + "\n\n" + trimmed1;
  }
  const length = combined.length;
  if (str == null) {
    str = "";
  }
  const trimmed2 = str.trim();
  if ("" !== trimmed2) {
    str3 = trimmed2;
  }
  const intl2 = tmp2(1114).intl;
  const formatToPlainStringResult1 = intl2.formatToPlainString(_modDef4499.S7cmxq, { projectName: str3 });
  const trimmed3 = "".trim();
  let combined1 = formatToPlainStringResult1;
  if ("" !== trimmed3) {
    const _HermesInternal2 = HermesInternal;
    combined1 = "" + formatToPlainStringResult1 + "\n\n" + trimmed3;
  }
  const maxResult = max(length, combined1.length);
  return conjureUserMessageLimit.CONJURE_USER_MESSAGE_MAX_LENGTH - maxResult - 2;
}
export function conjureCopyKeepsUpdates(c0, c1, c4, c3) {
  let str = c3;
  if (c3 === undefined) {
    str = "";
  }
  let tmp = c4 && "" === str.trim();
  if (tmp) {
    const obj = ConjureRemix;
    tmp = !obj.conjureCopyChangesType(c0, c1);
  }
  return tmp;
}
export function conjureCopyAutoPublishes(c0, c1, c4, c3, arg4) {
  let str = c3;
  if (c3 === undefined) {
    str = "";
  }
  let isConjureProjectLiveResult = arg4;
  if (arg4 === undefined) {
    const obj = useIsConjureProjectLive;
    isConjureProjectLiveResult = obj.isConjureProjectLive(c0);
  }
  if (str === undefined) {
    str = "";
  }
  let tmp4 = c4 && "" === str.trim();
  if (tmp4) {
    const obj2 = ConjureRemix;
    tmp4 = !obj2.conjureCopyChangesType(c0, c1);
  }
  let tmp7 = tmp4;
  if (tmp7) {
    tmp7 = null == c1 || isConjureProjectLiveResult;
  }
  return tmp7;
}
export function conjureCopySubmitLabel(hasChanges) {
  let autoPublishes;
  let changesType;
  let keepsUpdates;
  let serverId;
  let stringResult;
  let flag = hasChanges.hasChanges;
  ({ autoPublishes, keepsUpdates, serverId, changesType } = hasChanges);
  if (flag === undefined) {
    flag = false;
  }
  const intl = intl3.intl;
  const string = intl.string;
  if (autoPublishes) {
    let HC4Z7C;
    if (null != serverId) {
      HC4Z7C = _modDef4499.eayJhs;
    } else {
      HC4Z7C = _modDef4499.HC4Z7C;
    }
    stringResult = string(HC4Z7C);
  } else if (keepsUpdates) {
    stringResult = string(_modDef4499.XWgAfc);
  } else {
    if (changesType) {
      let v9GD0lR;
      if (!flag) {
        v9GD0lR = _modDef4499["9GD0lR"];
      }
      stringResult = string(v9GD0lR);
    }
    v9GD0lR = _modDef4499["xMU5+Y"];
  }
  return stringResult;
}
export function sendConjureCopyFirstMessage(c0, projectId, c1, c3) {
  let str = c3;
  if (c3 === undefined) {
    str = "";
  }
  const trimmed = str.trim();
  const obj = ConjureRemix;
  if (obj.conjureCopyChangesType(c0, c1)) {
    let S7cmxq;
    let str3 = "removed";
    if (null != c1) {
      str3 = "added";
    }
    const tmp2Result = conjureMoveSettling;
    const result = tmp2Result.startConjureMoveSettling(projectId);
    let str4 = c0.name;
    let str5 = trimmed;
    const sendConjureCopyConversion = startConjureScopeMigration.sendConjureCopyConversion;
    startConjureScopeMigration;
    if (trimmed === undefined) {
      str5 = "";
    }
    if (str4 == null) {
      str4 = "";
    }
    const trimmed1 = str4.trim();
    let str6 = "this app";
    if ("" !== trimmed1) {
      str6 = trimmed1;
    }
    const intl = tmp2(1114).intl;
    const formatToPlainString = intl.formatToPlainString;
    if ("added" === str3) {
      S7cmxq = _modDef4499.nN91Bk;
    } else {
      S7cmxq = _modDef4499.S7cmxq;
    }
    const obj2 = { projectName: str6 };
    const formatToPlainStringResult = formatToPlainString(S7cmxq, obj2);
    const trimmed2 = str5.trim();
    let combined = formatToPlainStringResult;
    if ("" !== trimmed2) {
      const _HermesInternal = HermesInternal;
      combined = "" + formatToPlainStringResult + "\n\n" + trimmed2;
    }
    return sendConjureCopyConversion(projectId, trimmed, combined);
  } else {
    if ("" !== trimmed) {
      sendUserMessage(projectId, trimmed);
    }
    return Promise.resolve(true);
  }
}
