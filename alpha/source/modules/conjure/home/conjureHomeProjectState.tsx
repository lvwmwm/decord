// Module ID: 14626
// Function ID: 14627
// Name: conjureHomeProjectState
// Dependencies: [1233, 5432, 7807, 5423, 7827, 6184, 4381, 7820, 7821, 504, 10836, 2]
// Exports: conjureHomeProjectShowsDraft, conjureHomeProjectState, conjureProjectActivityTimeLabel, conjureProjectStatus, hasConjureUnpublishedChanges, useConjureHomeProjectState, useConjureProjectItemState

// Module 14626 (conjureHomeProjectState)
import _modDef4381 from "module_4381" /* 4381 */;
import getTimestampString from "getTimestampString" /* 6184 */;
import conjureUnread from "conjureUnread" /* 7820 */;
import ConjurePublishTypes from "ConjurePublishTypes" /* 10836 */;
import UserSettingsProtoStore from "UserSettingsProtoStore" /* 1233 */;
import ReadStateStore from "ReadStateStore" /* 5432 */;
import ConjureChatStore from "ConjureChatStore" /* 7807 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5423 */;
import ConjurePublishStatusStore from "ConjurePublishStatusStore" /* 7827 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
const getTimestampStringDefault = getTimestampString;
let _require, dependencyMap;

let tmp3;
const conjureProjectMute = tmp3(7821);
function getFullFormatterWithWeeks() {
  const obj = { weeks: _modDef4381["ArVv/D"] };
  const obj2 = getTimestampString;
  const merged = Object.assign(obj2.getFullFormatter());
  return obj;
}
function readConjureHomeProjectState(id) {
  const isProjectDeletingResult = ConjureProjectStore.isProjectDeleting(id);
  const isThinkingResult = ConjureChatStore.isThinking(id);
  const obj = conjureUnread;
  let result = obj.isConjureProjectUnread(id);
  if (result) {
    const tmp3Result = conjureProjectMute;
    result = !tmp3Result.isConjureProjectMuted(UserSettingsProtoStore.settings, id);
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
    if (!isThinkingResult) {
      let str3 = "unread";
      if (!result) {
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
let items = [ConjureProjectStore, ConjureChatStore, ReadStateStore, UserSettingsProtoStore, ConjurePublishStatusStore];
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
export function conjureProjectActivityTimeLabel(project, abbreviated) {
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
    if ("full" === abbreviated) {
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
  const obj = id(10836);
  const result = obj.conjureProjectHasBuild(project, null);
  dependencyMap = result;
  let obj2 = id(504);
  items = [id, tmp, result];
  return obj2.useStateFromStoresObject(items, () => {
    let tmp12;
    const publishStatus = ConjurePublishStatusStore.getPublishStatus(id);
    let publishState;
    if (publishStatus != null) {
      publishState = publishStatus.publishState;
    }
    if (publishState == null) {
      publishState = null;
    }
    let str = "in_progress";
    if (!ConjureChatStore.isThinking(id)) {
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
    const obj2 = { status: str, unread: dependencyMap, deleting: ConjureProjectStore.isProjectDeleting(id), started: tmp12 };
    const obj3 = conjureUnread;
    dependencyMap = obj3.isConjureProjectUnread(tmp);
    if (dependencyMap) {
      const tmp8Result = conjureProjectMute;
      dependencyMap = !tmp8Result.isConjureProjectMuted(UserSettingsProtoStore.settings, tmp);
    }
    if (null != publishState) {
      tmp12 = "nothing_built" !== publishState;
    } else {
      tmp12 = dependencyMap;
    }
    return obj2;
  }, items);
}
