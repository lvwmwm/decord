// Module ID: 7994
// Function ID: 7995
// Name: ConjurePinnedAppsStore
// Dependencies: [1234, 502, 7995, 504, 572, 2]

// Module 7994 (ConjurePinnedAppsStore)
import get_initializedDefault from "get initialized" /* 504 */;
import DispatcherDefault from "Dispatcher" /* 572 */;
import conjureLegacyPinnedApps from "conjureLegacyPinnedApps" /* 7995 */;
import UserSettingsProtoStore from "UserSettingsProtoStore" /* 1234 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;
import size from "module_2" /* 2 */;

let id;

function computePinnedProjectIds() {
  id = id.getId();
  if (null == id) {
    return closure_1_4;
  } else {
    const conjure = settings.settings.conjure;
    let pinnedProjectIds;
    if (conjure != null) {
      pinnedProjectIds = conjure.pinnedProjectIds;
    }
    if (pinnedProjectIds == null) {
      pinnedProjectIds = closure_1_4;
    }
    const obj = conjureLegacyPinnedApps;
    const legacyPinnedProjectIds = obj.getLegacyPinnedProjectIds(id);
    if (0 === legacyPinnedProjectIds.length) {
      return pinnedProjectIds;
    } else {
      items = [];
      HermesBuiltin.arraySpread(items, pinnedProjectIds, 0);
      for (const item10018 of legacyPinnedProjectIds) {
        let tmp9 = item10018;
        let tmp11 = require;
        let tmp13 = dependencyMap;
        if (items.length >= conjureLegacyPinnedApps.MAX_PINNED_CONJURE_APPS) {
          obj3.return();
          break;
        } else {
          let tmp11Result = tmp11(tmp13[2]);
          let isValidFixed64IdResult = tmp11Result.isValidFixed64Id(tmp9);
          if (isValidFixed64IdResult) {
            isValidFixed64IdResult = !items.includes(tmp9);
          }
          if (isValidFixed64IdResult) {
            arr = items.push(tmp9);
          }
          continue;
        }
        return items;
      }
    }
  }
}
function refreshSnapshot() {
  arr = computePinnedProjectIds();
  let flag = true;
  if (arr !== arr) {
    flag = false;
    if (arr.length === arr.length) {
      let num2 = 0;
      flag = true;
      if (0 < arr.length) {
        flag = false;
        while (arr[num2] === arr[num2]) {
          let sum = num2 + 1;
          num2 = sum;
          flag = true;
          if (sum >= arr2.length) {
            break;
          }
        }
      }
    }
  }
  return !flag && true;
}
let items = [];
let arr = items;
const Store = get_initializedDefault.Store;
class ConjurePinnedAppsStore extends Store {
  initialize() {
    let settings;
    this.waitFor(AuthenticationStore, UserSettingsProtoStore);
    arr = computePinnedProjectIds();
    if (arr !== arr) {
      if (arr.length === arr.length) {
        let num2 = 0;
        if (0 < arr.length) {
          while (arr[num2] === arr[num2]) {
            let sum = num2 + 1;
            num2 = sum;
            let flag = true;
            if (sum >= arr2.length) {
              break;
            }
          }
        }
      }
    }
  }
  getPinnedProjectIds() {
    return arr;
  }
  isPinned(arg0) {
    const hasItem = null != arg0 && arr.includes(arg0);
    return hasItem;
  }
}
const prototype = ConjurePinnedAppsStore.prototype;
ConjurePinnedAppsStore.displayName = "ConjurePinnedAppsStore";
let obj = { CACHE_LOADED: refreshSnapshot, CONJURE_RAIL_LEGACY_PINS_UPDATED: refreshSnapshot, CONNECTION_OPEN: refreshSnapshot, LOGOUT: refreshSnapshot, OVERLAY_INITIALIZE: refreshSnapshot, USER_SETTINGS_PROTO_ENQUEUE_UPDATE: refreshSnapshot, USER_SETTINGS_PROTO_UPDATE: refreshSnapshot };
const conjurePinnedAppsStore = new ConjurePinnedAppsStore(DispatcherDefault, obj);
const result = size.fileFinishedImporting("modules/conjure/rail/ConjurePinnedAppsStore.tsx");

export default conjurePinnedAppsStore;
export const MAX_PINNED_CONJURE_APPS = conjureLegacyPinnedApps.MAX_PINNED_CONJURE_APPS;
