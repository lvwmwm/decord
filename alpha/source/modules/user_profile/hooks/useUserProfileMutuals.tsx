// Module ID: 11883
// Function ID: 11884
// Name: useUserProfileMutuals
// Dependencies: [32, 19, 8632, 6097, 7847, 12, 504, 9287, 2]
// Exports: default, sortMutualFriends, sortMutualGuilds

// Module 11883 (useUserProfileMutuals)
import _mod12 from "module_12" /* 12 */;
import react from "react" /* 19 */;
import reactDefault from "react" /* 9287 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import UserAffinitiesV2Store from "UserAffinitiesV2Store" /* 8632 */;
import SortedGuildStore from "SortedGuildStore" /* 6097 */;
import UserProfileStore from "UserProfileStore" /* 7847 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, dependencyMap, importDefault, length;

const f102586 = (item, index) => {
  const items = [item, index];
  return items;
};
const useMemo = react.useMemo;
const result = size.fileFinishedImporting("modules/user_profile/hooks/useUserProfileMutuals.tsx");

export default function useUserProfileMutuals(arg0) {
  let flattenedGuildIds;
  let stateFromStores;
  let tmp2;
  let tmp3;
  let user;
  let userAffinitiesMap;
  _require = arg0;
  let obj = require("get initialized");
  let items = [UserProfileStore];
  let tmp = stateFromStores(obj.useStateFromStoresArray(items, () => {
    const items = [UserProfileStore.getMutualFriendsCount(user.id), UserProfileStore.getMutualFriends(user.id), UserProfileStore.getMutualGuilds(user.id), UserProfileStore.isFetchingProfile(user.id), UserProfileStore.isFetchingFriends(user.id)];
    return items;
  }), 5);
  [tmp2, tmp3] = tmp;
  importDefault = tmp3;
  dependencyMap = tmp4;
  const items1 = [UserAffinitiesV2Store];
  const tmp5 = tmp[3];
  const tmp6 = tmp[4];
  const obj2 = require("get initialized");
  stateFromStores = obj2.useStateFromStores(items1, () => userAffinitiesMap.getUserAffinitiesMap());
  const items2 = [SortedGuildStore];
  const obj3 = require("get initialized");
  const stateFromStores1 = obj3.useStateFromStores(items2, () => flattenedGuildIds.getFlattenedGuildIds());
  const items3 = [tmp3, stateFromStores];
  let tmp9 = stateFromStores1(() => {
    let tmp = importDefault;
    if (null != importDefault) {
      let closure_0 = stateFromStores;
      let num = 2;
      let sortByResult = arr;
      if (importDefault.length >= 2) {
        const obj = _mod12;
        sortByResult = obj.sortBy(arr, (user) => {
          const value = closure_0.get(user.user.id);
          let num;
          if (value != null) {
            num = value.communicationProbability;
          }
          if (num == null) {
            num = -1;
          }
          return -1 * num;
        });
      }
      tmp = sortByResult;
    }
    return tmp;
  }, items3);
  const items4 = [tmp4, stateFromStores1];
  let tmp10 = stateFromStores1(() => {
    let tmp = length;
    if (null != length) {
      let closure_0 = stateFromStores1;
      let sortByResult = arr;
      const arr2 = stateFromStores1;
      if (length.length >= 2) {
        const _Object = Object;
        closure_1 = Object.fromEntries(arr2.map(f102586));
        const obj = _mod12;
        sortByResult = obj.sortBy(arr, (arg0) => {
          length = closure_1[arg0.guild.id];
          if (length == null) {
            length = length.length;
          }
          return length;
        });
      }
      tmp = sortByResult;
    }
    return tmp;
  }, items4);
  const tmp11 = reactDefault(tmp2);
  const tmp12 = reactDefault(tmp9);
  const tmp13 = reactDefault(tmp10);
  const obj4 = { mutualFriendsCount: tmp2, mutualFriends: tmp9, mutualGuilds: tmp10, isFetching: tmp5, isFetchingFriends: tmp6 };
  if (tmp9 == null) {
    tmp9 = tmp12;
  }
  if (tmp10 == null) {
    tmp10 = tmp13;
  }
  return obj4;
};
export function sortMutualFriends(items, userAffinitiesMap) {
  let closure_0 = userAffinitiesMap;
  let sortByResult = items;
  if (items.length >= 2) {
    const obj = _mod12;
    sortByResult = obj.sortBy(items, (user) => {
      const value = closure_0.get(user.user.id);
      let num;
      if (value != null) {
        num = value.communicationProbability;
      }
      if (num == null) {
        num = -1;
      }
      return -1 * num;
    });
  }
  return sortByResult;
}
export function sortMutualGuilds(mutualGuilds, flattenedGuildIds) {
  let closure_0 = flattenedGuildIds;
  if (mutualGuilds.length < 2) {
    return mutualGuilds;
  } else {
    const _Object = Object;
    let closure_1 = Object.fromEntries(flattenedGuildIds.map(f102586));
    const obj = _mod12;
    return obj.sortBy(mutualGuilds, (arg0) => {
      length = closure_1[arg0.guild.id];
      if (length == null) {
        length = length.length;
      }
      return length;
    });
  }
}
