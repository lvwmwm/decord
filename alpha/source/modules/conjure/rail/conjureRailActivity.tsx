// Module ID: 11555
// Function ID: 11556
// Name: conjureRailActivity
// Dependencies: [32, 19, 1234, 5577, 7981, 5552, 8006, 8066, 11552, 7999, 7998, 504, 2]
// Exports: isConjureProjectWorking, readConjureProjectPriority, useConjureRailTabActivity

// Module 11555 (conjureRailActivity)
import conjureUnread from "conjureUnread" /* 7998 */;
import conjureProjectMute from "conjureProjectMute" /* 7999 */;
import conjureHomeProjectOrder from "conjureHomeProjectOrder" /* 11552 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import UserSettingsProtoStore from "UserSettingsProtoStore" /* 1234 */;
import ReadStateStore from "ReadStateStore" /* 5577 */;
import ConjureChatStore from "ConjureChatStore" /* 7981 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5552 */;
import ConjurePublishStatusStore from "ConjurePublishStatusStore" /* 8006 */;
import ConjureRemixStore from "ConjureRemixStore" /* 8066 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require;

function readConjureRailActivity(id, arg1) {
  let flag = arg1;
  if (arg1 === undefined) {
    flag = false;
  }
  let tmp = null;
  if (!ConjureProjectStore.isProjectDeleting(id)) {
    tmp = null;
    const obj2 = conjureProjectMute;
    const tmp2 = require;
    if (!obj2.isConjureProjectMuted(UserSettingsProtoStore.settings, id)) {
      let flag3 = true;
      const obj3 = ConjureChatStore;
      if (!ConjureChatStore.isThinking(id)) {
        flag3 = true;
        if (!ConjureRemixStore.isCopying(id)) {
          flag3 = false;
          if (ConjureProjectStore.isProjectRunning(id)) {
            const project = obj.getProject(id);
            flag3 = null != project && ConjureProjectStore.isRailProject(project);
            null != project && ConjureProjectStore.isRailProject(project);
          }
        }
      }
      let str2 = "working";
      if (!flag3) {
        const publishStatus = ConjurePublishStatusStore.getPublishStatus(id);
        let publishing;
        if (publishStatus != null) {
          publishing = publishStatus.publishing;
        }
        str2 = "working";
        if (true !== publishing) {
          let str3 = "unread";
          const tmp2Result = tmp2(7998);
          if (!tmp2Result.isConjureProjectUnread(id)) {
            let str4 = null;
            if (flag) {
              str4 = null;
              if (null != obj3.getFinishedAt(id)) {
                str4 = "working";
              }
            }
            str3 = str4;
          }
          str2 = str3;
        }
      }
      tmp = str2;
    }
  }
  return tmp;
}
let items = [ConjureProjectStore, ConjureChatStore, ConjurePublishStatusStore, ConjureRemixStore, ReadStateStore, UserSettingsProtoStore];
const result = size.fileFinishedImporting("modules/conjure/rail/conjureRailActivity.tsx");

export const CONJURE_RAIL_ACTIVITY_STORES = items;
export function isConjureProjectWorking(id) {
  if (!ConjureChatStore.isThinking(id)) {
    if (!ConjureRemixStore.isCopying(id)) {
      if (ConjureProjectStore.isProjectRunning(id)) {
        const project = obj.getProject(id);
        const tmp4 = null != project && ConjureProjectStore.isRailProject(project);
        return tmp4;
      } else {
        return false;
      }
    }
  }
  return true;
}
export function readConjureProjectPriority(id) {
  if (!ConjureProjectStore.isProjectDeleting(id)) {
    let IDLE;
    const obj2 = conjureProjectMute;
    if (!obj2.isConjureProjectMuted(UserSettingsProtoStore.settings, id)) {
      const tmpResult = conjureUnread;
      if (tmpResult.isConjureProjectUnread(id)) {
        let UNREAD;
        const tmpResult2 = conjureUnread;
        if (tmpResult2.getConjureProjectMentionCount(id) > 0) {
          UNREAD = tmp(11552).ConjureProjectPriority.NEEDS_INPUT;
        } else {
          UNREAD = tmp(11552).ConjureProjectPriority.UNREAD;
        }
        IDLE = UNREAD;
      } else {
        let flag2 = true;
        if (!ConjureChatStore.isThinking(id)) {
          flag2 = true;
          if (!ConjureRemixStore.isCopying(id)) {
            flag2 = false;
            if (ConjureProjectStore.isProjectRunning(id)) {
              const project = obj.getProject(id);
              flag2 = null != project && ConjureProjectStore.isRailProject(project);
              null != project && ConjureProjectStore.isRailProject(project);
            }
          }
        }
        if (!flag2) {
          const publishStatus = ConjurePublishStatusStore.getPublishStatus(id);
          let publishing;
          if (publishStatus != null) {
            publishing = publishStatus.publishing;
          }
          if (true !== publishing) {
            IDLE = tmp(11552).ConjureProjectPriority.IDLE;
          }
        }
        IDLE = tmp(11552).ConjureProjectPriority.WORKING;
      }
    }
    return IDLE;
  }
  IDLE = conjureHomeProjectOrder.ConjureProjectPriority.IDLE;
}
export { readConjureRailActivity };
export function useConjureRailTabActivity(arg0) {
  let closure_0;
  let first;
  let tmp3;
  _require = arg0;
  [first, tmp3] = react.useState(false);
  items = [arg0, first];
  const obj = require("get initialized");
  const stateFromStores = obj.useStateFromStores(items, () => readConjureRailActivity(closure_0, first), items);
  if (first !== "working" === stateFromStores) {
    tmp3("working" === stateFromStores);
  }
  return stateFromStores;
}
