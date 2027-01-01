// Module ID: 7996
// Function ID: 7997
// Name: conjureLegacyPinnedApps
// Dependencies: [32, 504, 510, 2]
// Exports: clearLegacyPinnedProjectIds, getLegacyPinnedProjectIds, isValidFixed64Id, removeLegacyPinnedProjectIds, writeLegacyPinnedAppsByUser

// Module 7996 (conjureLegacyPinnedApps)
import get_initializedDefault from "get initialized" /* 504 */;
import Storage3 from "Storage" /* 510 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import size from "module_2" /* 2 */;

function readLegacyPinnedAppsByUser() {
  let tmp7;
  let tmp8;
  const PersistedStore = get_initializedDefault.PersistedStore;
  const state = PersistedStore.migrateAndReadStoreState(ConjurePinnedApps, null).state;
  let projectIdsByUser;
  if (state != null) {
    projectIdsByUser = state.projectIdsByUser;
  }
  if (null != projectIdsByUser) {
    if (typeof projectIdsByUser === "object") {
      const obj = {};
      const _Object = Object;
      const entries = Object.entries(projectIdsByUser);
      const tmp20 = entries[Symbol.iterator]();
      while (tmp20 !== undefined) {
        let tmp6 = _slicedToArray(tmp3, 2);
        [tmp7, tmp8] = tmp6;
        let arr = tmp8;
        let _Array = Array;
        if (Array.isArray(tmp8)) {
          let _Set = Set;
          let self = this;
          let self2 = this;
          set = new Set(arr.filter((item) => {
            let tmp = typeof item === "string";
            if (typeof item === "string") {
              tmp = item.length > 0;
            }
            return tmp;
          }));
          let items = [];
          let arraySpreadResult = HermesBuiltin.arraySpread(items, set, 0);
          if (items.length > 0) {
            obj[tmp7] = tmp14;
          }
        }
        continue;
      }
      return obj;
    }
  }
  return {};
}
const ConjurePinnedApps = "ConjurePinnedApps";
const re5 = /^[1-9]\d{0,19}$/;
let closure_6 = BigInt("18446744073709551615");
let closure_7 = [];
let result = size.fileFinishedImporting("modules/conjure/rail/conjureLegacyPinnedApps.tsx");

export const MAX_PINNED_CONJURE_APPS = 50;
export const LEGACY_CONJURE_PINNED_APPS_KEY = "ConjurePinnedApps";
export function isValidFixed64Id(item) {
  let isMatch = typeof item === "string";
  if (typeof item === "string") {
    isMatch = re5.test(item);
  }
  if (isMatch) {
    const _BigInt = BigInt;
    isMatch = BigInt(item) <= closure_6;
  }
  return isMatch;
}
export { readLegacyPinnedAppsByUser };
export function writeLegacyPinnedAppsByUser(projectIdsByUser) {
  let obj2;
  if (0 === Object.keys(projectIdsByUser).length) {
    const Storage2 = Storage3.Storage;
    Storage2.remove(ConjurePinnedApps);
  } else {
    const Storage = Storage3.Storage;
    const obj = { _state: obj2, _version: 0 };
    obj2 = { projectIdsByUser };
    const result = Storage.set(ConjurePinnedApps, obj);
  }
}
export function getLegacyPinnedProjectIds(id) {
  let tmp = readLegacyPinnedAppsByUser()[id];
  if (tmp == null) {
    tmp = closure_7;
  }
  return tmp;
}
export function removeLegacyPinnedProjectIds(id, set) {
  let obj5;
  let closure_0 = set;
  const tmp2 = readLegacyPinnedAppsByUser();
  const tmp = id;
  if (null == tmp2[id]) {
    return false;
  } else {
    const found = arr.filter((item) => !set.has(item));
    if (found.length === tmp2[id].length) {
      return false;
    } else {
      const obj2 = {};
      const merged = Object.assign(tmp2);
      if (found.length > 0) {
        obj2[id] = found;
      } else {
        delete obj3[tmp];
      }
      const _Object = Object;
      if (0 === Object.keys(obj2).length) {
        const Storage2 = Storage3.Storage;
        Storage2.remove(ConjurePinnedApps);
      } else {
        const Storage = Storage3.Storage;
        const obj = { _state: obj5, _version: 0 };
        obj5 = { projectIdsByUser: obj2 };
        const result = Storage.set(ConjurePinnedApps, obj);
      }
      return true;
    }
  }
}
export function clearLegacyPinnedProjectIds(arg0) {
  let obj3;
  const tmp2 = readLegacyPinnedAppsByUser();
  const tmp = arg0;
  if (arg0 in tmp2) {
    const obj = {};
    const merged = Object.assign(tmp2);
    delete obj[tmp];
    const _Object = Object;
    if (0 === Object.keys(obj).length) {
      const Storage2 = Storage3.Storage;
      Storage2.remove(ConjurePinnedApps);
    } else {
      const Storage = Storage3.Storage;
      const obj2 = { _state: obj3, _version: 0 };
      obj3 = { projectIdsByUser: obj };
      const result = Storage.set(ConjurePinnedApps, obj2);
    }
    return true;
  } else {
    return false;
  }
}
