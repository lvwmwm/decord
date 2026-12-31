// Module ID: 11046
// Function ID: 11047
// Name: conjurePinnedAppUnread
// Dependencies: [2174, 5250, 5577, 5552, 7994, 8040, 504, 2]
// Exports: getPinnedConjureAppDmChannelIds, useConjurePinnedAppDmState

// Module 11046 (conjurePinnedAppUnread)
import conjureAppInServer from "conjureAppInServer" /* 8040 */;
import ApplicationStore from "ApplicationStore" /* 2174 */;
import ChannelStore from "ChannelStore" /* 5250 */;
import ReadStateStore from "ReadStateStore" /* 5577 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5552 */;
import ConjurePinnedAppsStore from "ConjurePinnedAppsStore" /* 7994 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, set;

function getConjurePersonalBotDmChannelId(project) {
  if (null != project) {
    if ("user" === project.install_scope) {
      const obj = conjureAppInServer;
      let dMFromUserId = ChannelStore.getDMFromUserId(obj.conjureProductionBotUserId(project));
      if (dMFromUserId == null) {
        dMFromUserId = null;
      }
      return dMFromUserId;
    }
  }
  return null;
}
const result = size.fileFinishedImporting("modules/conjure/rail/conjurePinnedAppUnread.tsx");

export { getConjurePersonalBotDmChannelId };
export function getPinnedConjureAppDmChannelIds() {
  set = new Set();
  const pinnedProjectIds = ConjurePinnedAppsStore.getPinnedProjectIds();
  const tmp2 = pinnedProjectIds[Symbol.iterator]();
  while (tmp2 !== undefined) {
    let tmp6 = getConjurePersonalBotDmChannelId(ConjureProjectStore.getProject(tmp3));
    if (null != tmp6) {
      let addResult = set.add(tmp7);
    }
    continue;
  }
  return set;
}
export function useConjurePinnedAppDmState(project) {
  _require = project;
  const items = [ChannelStore, ReadStateStore, ApplicationStore];
  const items1 = [project];
  const obj = require("get initialized");
  return obj.useStateFromStoresObject(items, () => {
    if (null != project) {
      if ("user" === project.install_scope) {
        const application = ApplicationStore.getApplication(tmp.application_id);
        let id;
        if (application != null) {
          const bot = application.bot;
          if (bot != null) {
            id = bot.id;
          }
        }
        if (id == null) {
          id = tmp.application_id;
        }
        let dMFromUserId = ChannelStore.getDMFromUserId(id);
        if (dMFromUserId == null) {
          dMFromUserId = null;
        }
        if (null == dMFromUserId) {
          return { dmChannelId: null, hasUnread: false, mentionCount: 0 };
        } else {
          const mentionCount = ReadStateStore.getMentionCount(dMFromUserId);
          const obj2 = { dmChannelId: dMFromUserId, hasUnread: mentionCount > 0 || ReadStateStore.hasUnread(dMFromUserId), mentionCount };
          mentionCount > 0 || ReadStateStore.hasUnread(dMFromUserId);
          return obj2;
        }
      }
    }
    return { dmChannelId: null, hasUnread: false, mentionCount: 0 };
  }, items1);
}
