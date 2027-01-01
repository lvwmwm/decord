// Module ID: 15208
// Function ID: 15209
// Name: conjureHomeProjectState
// Dependencies: [1234, 5577, 7981, 5552, 8006, 8066, 6350, 4499, 11555, 7998, 7999, 504, 11061, 2]
// Exports: conjureHomeProjectShowsDraft, conjureHomeProjectState, conjureProjectActivityTimeLabel, conjureProjectStatus, hasConjureUnpublishedChanges, useConjureHomeProjectState, useConjureProjectItemState

// Module 15208 (conjureHomeProjectState)
import _modDef4499 from "module_4499" /* 4499 */;
import getTimestampString from "getTimestampString" /* 6350 */;
import conjureUnread from "conjureUnread" /* 7998 */;
import ConjureRemixStoreDefault from "ConjureRemixStore" /* 8066 */;
import ConjurePublishTypes from "ConjurePublishTypes" /* 11061 */;
import conjureRailActivity from "conjureRailActivity" /* 11555 */;
import UserSettingsProtoStore from "UserSettingsProtoStore" /* 1234 */;
import ReadStateStore from "ReadStateStore" /* 5577 */;
import ConjureChatStore from "ConjureChatStore" /* 7981 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5552 */;
import ConjurePublishStatusStore from "ConjurePublishStatusStore" /* 8006 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
const getTimestampStringDefault = getTimestampString;
let _require, dependencyMap;

let tmp2;
const conjureProjectMute = tmp2(7999);
function getFullFormatterWithWeeks() {
  const obj = { weeks: _modDef4499["ArVv/D"] };
  const obj2 = getTimestampString;
  const merged = Object.assign(obj2.getFullFormatter());
  return obj;
}
function readConjureHomeProjectState(id) {
  const isProjectDeletingResult = ConjureProjectStore.isProjectDeleting(id);
  const obj = conjureRailActivity;
  const result = obj.isConjureProjectWorking(id);
  const obj2 = conjureUnread;
  let result1 = obj2.isConjureProjectUnread(id);
  if (result1) {
    const tmp2Result = conjureProjectMute;
    result1 = !tmp2Result.isConjureProjectMuted(UserSettingsProtoStore.settings, id);
  }
  const publishStatus = ConjurePublishStatusStore.getPublishStatus(id);
  let publishState;
  if (publishStatus != null) {
    publishState = publishStatus.publishState;
  }
  if (publishState == null) {
    publishState = null;
  }
  let flag = isProjectDeletingResult;
  if (isProjectDeletingResult === undefined) {
    flag = false;
  }
  let str = "deleting";
  if (!flag) {
    let str2 = "in_progress";
    if (!result) {
      let str3 = "unread";
      if (!result1) {
        let str7 = "default";
        const tmp9 = "nothing_built" === publishState || "not_live" === publishState || "live_outdated" === publishState;
        if (tmp9) {
          str7 = "draft";
        }
        str3 = str7;
      }
      str2 = str3;
    }
    str = str2;
  }
  return str;
}
let items = [ConjureProjectStore, ConjureChatStore, ConjureRemixStoreDefault, ReadStateStore, UserSettingsProtoStore, ConjurePublishStatusStore];
let result = size.fileFinishedImporting("modules/conjure/home/conjureHomeProjectState.tsx");

export function hasConjureUnpublishedChanges(arg0) {
  return "nothing_built" === arg0 || "not_live" === arg0 || "live_outdated" === arg0;
}
export function conjureHomeProjectState(deleting) {
  let flag = deleting.deleting;
  if (flag === undefined) {
    flag = false;
  }
  const publishState = deleting.publishState;
  let str = "deleting";
  if (!flag) {
    let str2 = "in_progress";
    if (!tmp) {
      let str3 = "unread";
      if (!tmp2) {
        let str7 = "default";
        const tmp3 = "nothing_built" === publishState || "not_live" === publishState || "live_outdated" === publishState;
        if (tmp3) {
          str7 = "draft";
        }
        str3 = str7;
      }
      str2 = str3;
    }
    str = str2;
  }
  return str;
}
export function conjureHomeProjectShowsDraft(conjureHomeProjectState, stateFromStores) {
  let tmp = "in_progress" !== conjureHomeProjectState && "deleting" !== conjureHomeProjectState;
  if (tmp) {
    tmp = "nothing_built" === stateFromStores || "not_live" === stateFromStores || "live_outdated" === stateFromStores;
    const tmp3 = "nothing_built" === stateFromStores || "not_live" === stateFromStores || "live_outdated" === stateFromStores;
  }
  return tmp;
}
export function conjureProjectActivityTimeLabel(project, full) {
  let _NaN;
  let getAbbreviatedFormatter;
  if (null != project.updated_at) {
    const _Date = Date;
    _NaN = Date.parse(project.updated_at);
  } else {
    const _Number = Number;
    _NaN = Number.NaN;
  }
  let tmp7Result = null;
  if (!Number.isNaN(_NaN)) {
    const obj = { since: _NaN, getFormatter: getAbbreviatedFormatter, includeWeeks: true };
    const tmp7 = getTimestampStringDefault;
    if ("full" === full) {
      getAbbreviatedFormatter = getFullFormatterWithWeeks;
    } else {
      getAbbreviatedFormatter = getTimestampString.getAbbreviatedFormatter;
    }
    tmp7Result = tmp7(obj);
  }
  return tmp7Result;
}
export const CONJURE_HOME_PROJECT_STATE_STORES = items;
export { readConjureHomeProjectState };
export function useConjureHomeProjectState(id) {
  _require = id;
  items = [id];
  const obj = require("get initialized");
  return obj.useStateFromStores(items, () => readConjureHomeProjectState(id), items);
}
export function conjureProjectStatus(publishState) {
  publishState = publishState.publishState;
  let str = "in_progress";
  if (!publishState.thinking) {
    let str5;
    if (null == publishState) {
      if (null == publishState) {
        let str6 = "draft";
        str5 = str6;
      } else {
        ConjurePublishTypes;
      }
      str6 = "published";
    } else {
      str5 = "draft";
    }
    str = str5;
  }
  return str;
}
export function useConjureProjectItemState(project) {
  const id = project.id;
  const supported_surfaces = project.supported_surfaces;
  let num;
  if (supported_surfaces != null) {
    num = supported_surfaces.length;
  }
  if (num == null) {
    num = 0;
  }
  const tmp = num > 0;
  let closure_1 = tmp;
  let obj = id(11061);
  const result = obj.conjureProjectHasBuild(project, null);
  dependencyMap = result;
  let obj2 = id(504);
  items = [id, tmp, result];
  return obj2.useStateFromStoresObject(items, () => {
    let tmp10;
    const publishStatus = ConjurePublishStatusStore.getPublishStatus(id);
    let publishState;
    if (publishStatus != null) {
      publishState = publishStatus.publishState;
    }
    if (publishState == null) {
      publishState = null;
    }
    let str = "in_progress";
    const obj = conjureRailActivity;
    if (!obj.isConjureProjectWorking(id)) {
      let str5;
      if (null == publishState) {
        if (null == publishState) {
          let str6 = "draft";
          str5 = str6;
        } else {
          ConjurePublishTypes;
        }
        str6 = "published";
      } else {
        str5 = "draft";
      }
      str = str5;
    }
    const obj2 = { status: str, unread: dependencyMap, deleting: ConjureProjectStore.isProjectDeleting(id), started: tmp10 };
    const tmp4Result3 = conjureUnread;
    dependencyMap = tmp4Result3.isConjureProjectUnread(tmp);
    if (dependencyMap) {
      const tmp4Result4 = conjureProjectMute;
      dependencyMap = !tmp4Result4.isConjureProjectMuted(UserSettingsProtoStore.settings, tmp);
    }
    if (null != publishState) {
      tmp10 = "nothing_built" !== publishState;
    } else {
      tmp10 = dependencyMap;
    }
    return obj2;
  }, items);
}
