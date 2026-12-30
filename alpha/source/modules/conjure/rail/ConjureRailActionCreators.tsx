// Module ID: 8000
// Function ID: 8001
// Name: ConjureRailActionCreators
// Dependencies: [1234, 502, 7994, 1081, 7995, 5231, 572, 1100, 5556, 2]
// Exports: openConjurePinnedApp, pinConjureAppToRail, subscribeConjurePinnedAppBotChat, subscribeConjurePinnedAppEdit, unpinConjureAppFromRail

// Module 8000 (ConjureRailActionCreators)
import DispatcherDefault from "Dispatcher" /* 572 */;
import UserSettingsConstants from "UserSettingsConstants" /* 1081 */;
import router_utils from "router_utils" /* 1100 */;
import UserSettingsProtoActionCreators from "UserSettingsProtoActionCreators" /* 5231 */;
import conjurePageRoutes from "conjurePageRoutes" /* 5556 */;
import conjureLegacyPinnedApps from "conjureLegacyPinnedApps" /* 7995 */;
import UserSettingsProtoStore from "UserSettingsProtoStore" /* 1234 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;
import ConjurePinnedAppsStore from "ConjurePinnedAppsStore" /* 7994 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _null, _require;

function emit(arg0) {
  c1 = arg0;
  for (const item10006 of set1) {
    let item10006Result = item10006(arg0);
    continue;
  }
}
function clear(arg0) {
  const tmp = null != arg0 && c1 !== arg0;
  if (!tmp) {
    c1 = null;
  }
}
function subscribe(arg0, fn) {
  let closure_0;
  set1 = arg0;
  c1 = fn;
  if (null == arg0) {
    return () => {

    };
  } else {
    if (c1 === arg0) {
      c1 = null;
      fn();
    }
    function listener(arg0) {
      if (arg0 === closure_0) {
        _null = null;
        _null();
      }
    }
    set1.add(listener);
    return () => {
      set1.delete(listener);
    };
  }
}
const UserSettingsTypes = UserSettingsConstants.UserSettingsTypes;
let set = new Set();
let closure_7 = { emit, clear, subscribe };
let set1 = new Set();
let c1 = null;
let closure_8 = { emit, clear, subscribe };
let result = size.fileFinishedImporting("modules/conjure/rail/ConjureRailActionCreators.tsx");

export function pinConjureAppToRail(id) {
  _require = id;
  let tmp2 = dependencyMap;
  const obj = require("conjureLegacyPinnedApps");
  if (obj.isValidFixed64Id(id)) {
    if (UserSettingsProtoStore.hasLoaded(UserSettingsTypes.PRELOADED_USER_SETTINGS)) {
      let pinnedProjectIds = ConjurePinnedAppsStore.getPinnedProjectIds();
      let str = "already_pinned";
      if (!pinnedProjectIds.includes(id)) {
        let str2 = "limit_reached";
        if (pinnedProjectIds.length < require("conjureLegacyPinnedApps").MAX_PINNED_CONJURE_APPS) {
          const PreloadedUserSettingsActionCreators = tmp(5231).PreloadedUserSettingsActionCreators;
          PreloadedUserSettingsActionCreators.updateAsync("conjure", async (pinnedProjectIds) => {
            pinnedProjectIds = pinnedProjectIds.pinnedProjectIds;
            const tmp2 = id;
            if (!pinnedProjectIds.includes(id)) {
              if (pinnedProjectIds.pinnedProjectIds.length < conjureLegacyPinnedApps.MAX_PINNED_CONJURE_APPS) {
                const items = [];
                items[HermesBuiltin.arraySpread(items, pinnedProjectIds.pinnedProjectIds, 0)] = tmp2;
                pinnedProjectIds.pinnedProjectIds = items;
              }
            }
            return false;
          }, require("UserSettingsProtoActionCreators").UserSettingsDelay.INFREQUENT_USER_ACTION);
          str2 = "pinned";
        }
        str = str2;
      }
      return str;
    }
  }
  return "unavailable";
}
export function unpinConjureAppFromRail(item) {
  let closure_0 = item;
  const id = AuthenticationStore.getId();
  let result = null != id;
  if (result) {
    const _Set = Set;
    const items = [item];
    const self = this;
    const self2 = this;
    const removeLegacyPinnedProjectIds = conjureLegacyPinnedApps.removeLegacyPinnedProjectIds;
    conjureLegacyPinnedApps;
    set = new Set(items);
    result = removeLegacyPinnedProjectIds(id, set);
  }
  if (result) {
    const obj = DispatcherDefault;
    obj.dispatch({ type: "CONJURE_RAIL_LEGACY_PINS_UPDATED" });
  }
  const obj2 = conjureLegacyPinnedApps;
  const isValidFixed64IdResult = obj2.isValidFixed64Id(item) && UserSettingsProtoStore.hasLoaded(UserSettingsTypes.PRELOADED_USER_SETTINGS);
  if (isValidFixed64IdResult) {
    const PreloadedUserSettingsActionCreators = tmp13(5231).PreloadedUserSettingsActionCreators;
    PreloadedUserSettingsActionCreators.updateAsync("conjure", async (pinnedProjectIds) => {
      pinnedProjectIds = pinnedProjectIds.pinnedProjectIds;
      if (pinnedProjectIds.includes(closure_0)) {
        const pinnedProjectIds1 = pinnedProjectIds.pinnedProjectIds;
        pinnedProjectIds.pinnedProjectIds = pinnedProjectIds1.filter((item) => item !== closure_1_0);
      } else {
        return false;
      }
    }, UserSettingsProtoActionCreators.UserSettingsDelay.INFREQUENT_USER_ACTION);
  }
}
export function openConjurePinnedApp(arg0, edit) {
  edit = undefined;
  if (edit != null) {
    edit = edit.edit;
  }
  if (true === edit) {
    closure_8.clear();
    closure_7.emit(arg0);
  } else {
    closure_7.clear(arg0);
    let openBotChat;
    if (edit != null) {
      openBotChat = edit.openBotChat;
    }
    if (true === openBotChat) {
      closure_8.emit(arg0);
    } else {
      closure_8.clear(arg0);
    }
  }
  const transitionTo = router_utils.transitionTo;
  router_utils;
  const obj = conjurePageRoutes;
  transitionTo(obj.conjureAppRoute(arg0));
}
export function subscribeConjurePinnedAppEdit(arg0, arg1) {
  return closure_7.subscribe(arg0, arg1);
}
export function subscribeConjurePinnedAppBotChat(arg0, arg1) {
  return closure_8.subscribe(arg0, arg1);
}
