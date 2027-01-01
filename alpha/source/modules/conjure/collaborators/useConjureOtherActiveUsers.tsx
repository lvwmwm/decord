// Module ID: 11527
// Function ID: 11528
// Name: useConjureOtherActiveUsers
// Dependencies: [19, 1234, 1392, 7981, 5552, 8058, 11528, 5599, 1114, 4499, 504, 7999, 11529, 11028, 2]
// Exports: default, formatConjureActiveUsersAriaLabel, formatConjureActiveUsersLabel, useConjureOtherActiveUsersForProjects

// Module 11527 (useConjureOtherActiveUsers)
import intl2 from "intl" /* 1114 */;
import _modDef4499 from "module_4499" /* 4499 */;
import conjureProjectMute from "conjureProjectMute" /* 7999 */;
import ListUtils from "ListUtils" /* 11528 */;
import react from "react" /* 19 */;
import UserSettingsProtoStore from "UserSettingsProtoStore" /* 1234 */;
import UserStore from "UserStore" /* 1392 */;
import ConjureChatStore from "ConjureChatStore" /* 7981 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5552 */;
import ConjureActiveUsersStore from "ConjureActiveUsersStore" /* 8058 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, messages, project, set;

const f103984 = (item) => {
  const obj = require("UserUtils");
  return obj.getName(item);
};
const f103987 = () => {
  const currentUser = authStore.getCurrentUser();
  id = undefined;
  if (currentUser != null) {
    id = currentUser.id;
  }
  return id;
};
let items = [ConjureProjectStore, ConjureChatStore, UserStore, UserSettingsProtoStore];
const result = size.fileFinishedImporting("modules/conjure/collaborators/useConjureOtherActiveUsers.tsx");

export default function useConjureOtherActiveUsers(arg0, arg1, subscribePresence) {
  let closure_0;
  _require = arg0;
  let closure_1 = arg1;
  items = [arg0];
  const memo = react.useMemo(() => {
    items = [closure_0];
    return items;
  }, items);
  subscribePresence = undefined;
  if (subscribePresence != null) {
    subscribePresence = subscribePresence.subscribePresence;
  }
  _require = arg1;
  let closure_2 = tmp3;
  const items1 = [true === subscribePresence, arg1, memo];
  const obj2 = require("get initialized");
  const stateFromStoresArray = obj2.useStateFromStoresArray(items, function() {
    const tmp = closure_2;
    if (tmp) {
      if (null != closure_0) {
        if (0 !== length.length) {
          const currentUser = authStore.getCurrentUser();
          id = undefined;
          if (currentUser != null) {
            id = currentUser.id;
          }
          const _Set = Set;
          const self2 = this;
          const self = this;
          set = new Set();
          const iter = length[Symbol.iterator]();
          const nextResult = iter.next();
          const tmp6 = set;
          while (iter !== undefined) {
            let tmp11 = nextResult;
            let obj2 = closure_0(dependencyMap[11]);
            if (!obj2.isConjureProjectMuted(settings.settings, nextResult)) {
              project = project.getProject(tmp11);
              if (null != project) {
                let addResult = set.add(tmp18.owner_user_id);
              }
              messages = messages.getMessages(tmp11);
              for (const item10045 of messages) {
                let tmp26 = item10045;
                let tmp27 = "user" === item10045.role;
                if (tmp27) {
                  tmp27 = null != tmp26.user_id;
                }
                if (tmp27) {
                  let addResult1 = set.add(tmp26.user_id);
                }
                continue;
              }
            }
            continue;
          }
          if (null != id) {
            set.delete(id);
          }
          items = [];
          HermesBuiltin.arraySpread(items, tmp6, 0);
          return items.slice(0, 25);
        }
      }
    }
    return [];
  }, items1);
  const items2 = [arg1, stateFromStoresArray];
  const memo1 = obj.useMemo(() => {
    if (null != closure_0) {
      if (stateFromStoresArray.length > 0) {
        const obj = {};
        obj[tmp] = tmp2;
      }
      return {};
    }
  }, items2);
  const obj3 = require("subscribeGuildMembers");
  const subscribeGuildMembers = obj3.useSubscribeGuildMembers(memo1, "ConjureOtherActiveUsers");
  const items3 = [ConjureActiveUsersStore];
  const items4 = [arg0, arg1];
  const obj4 = require("get initialized");
  const stateFromStores = obj4.useStateFromStores(items3, () => ConjureActiveUsersStore.getActiveUserIds(closure_0, closure_1), items4);
  const items5 = [UserStore];
  const obj5 = require("get initialized");
  const stateFromStores1 = obj5.useStateFromStores(items5, f103987);
  const items6 = [stateFromStores, stateFromStores1];
  const effect = obj.useEffect(() => {
    for (const item10006 of stateFromStoresArray1) {
      if (item10006 !== stateFromStores) {
        let obj = stateFromStoresArray1(dependencyMap[13]);
        let messageAuthor = obj.requestMessageAuthor(tmp);
      }
      continue;
    }
  }, items6);
  const items7 = [UserStore];
  const items8 = [stateFromStores, stateFromStores1];
  const obj6 = require("get initialized");
  return obj6.useStateFromStoresArray(items7, () => {
    let user;
    const found = stateFromStoresArray1.filter((item) => item !== stateFromStores);
    const mapped = found.map((item) => user.getUser(item));
    return mapped.filter((item) => null != item);
  }, items8);
};
export function formatConjureActiveUsersLabel(users) {
  let listSummaryLabel = null;
  if (users.length > 0) {
    const obj = ListUtils;
    listSummaryLabel = obj.getListSummaryLabel(users.map(f103984), users.length);
  }
  return listSummaryLabel;
}
export function formatConjureActiveUsersAriaLabel(arr2) {
  let listSummaryLabel = null;
  if (arr2.length > 0) {
    let obj = ListUtils;
    listSummaryLabel = obj.getListSummaryLabel(arr2.map(f103984), arr2.length);
  }
  let combined = null;
  if (null != listSummaryLabel) {
    const intl = intl2.intl;
    const _HermesInternal = HermesInternal;
    combined = "" + intl.string(_modDef4499.pQZqMA) + ": " + listSummaryLabel;
  }
  return combined;
}
export function useConjureOtherActiveUsersForProjects(stateFromStoresArray, id, subscribePresence) {
  let settings;
  _require = stateFromStoresArray;
  let closure_1 = id;
  subscribePresence = undefined;
  if (subscribePresence != null) {
    subscribePresence = subscribePresence.subscribePresence;
  }
  let tmp2 = true === subscribePresence;
  _require = id;
  closure_1 = stateFromStoresArray;
  let closure_2 = tmp2;
  let obj = require("get initialized");
  items = [tmp2, id, stateFromStoresArray];
  stateFromStoresArray = obj.useStateFromStoresArray(items, function() {
    const tmp = closure_2;
    if (tmp) {
      if (null != closure_0) {
        if (0 !== length.length) {
          const currentUser = authStore.getCurrentUser();
          id = undefined;
          if (currentUser != null) {
            id = currentUser.id;
          }
          const _Set = Set;
          const self2 = this;
          const self = this;
          set = new Set();
          const iter = length[Symbol.iterator]();
          const nextResult = iter.next();
          const tmp6 = set;
          while (iter !== undefined) {
            let tmp11 = nextResult;
            let obj2 = closure_0(dependencyMap[11]);
            if (!obj2.isConjureProjectMuted(settings.settings, nextResult)) {
              project = project.getProject(tmp11);
              if (null != project) {
                let addResult = set.add(tmp18.owner_user_id);
              }
              messages = messages.getMessages(tmp11);
              for (const item10045 of messages) {
                let tmp26 = item10045;
                let tmp27 = "user" === item10045.role;
                if (tmp27) {
                  tmp27 = null != tmp26.user_id;
                }
                if (tmp27) {
                  let addResult1 = set.add(tmp26.user_id);
                }
                continue;
              }
            }
            continue;
          }
          if (null != id) {
            set.delete(id);
          }
          items = [];
          HermesBuiltin.arraySpread(items, tmp6, 0);
          return items.slice(0, 25);
        }
      }
    }
    return [];
  }, items);
  const items1 = [id, stateFromStoresArray];
  const memo = react.useMemo(() => {
    if (null != closure_0) {
      if (stateFromStoresArray.length > 0) {
        const obj = {};
        obj[tmp] = tmp2;
      }
      return {};
    }
  }, items1);
  let obj2 = require("subscribeGuildMembers");
  const subscribeGuildMembers = obj2.useSubscribeGuildMembers(memo, "ConjureOtherActiveUsers");
  const items2 = [ConjureActiveUsersStore, UserSettingsProtoStore];
  const items3 = [stateFromStoresArray, id];
  const obj3 = require("get initialized");
  const stateFromStoresArray1 = obj3.useStateFromStoresArray(items2, function() {
    if (0 === stateFromStoresArray.length) {
      return [];
    } else {
      const _Set = Set;
      const self2 = this;
      const self = this;
      set = new Set();
      const tmp18 = set;
      for (const item10006 of tmp) {
        let tmp3 = item10006;
        let obj = conjureProjectMute;
        if (!obj.isConjureProjectMuted(UserSettingsProtoStore.settings, item10006)) {
          let activeUserIds = ConjureActiveUsersStore.getActiveUserIds(tmp3, id);
          for (const item10025 of activeUserIds) {
            let addResult = set.add(item10025);
            continue;
          }
        }
        continue;
      }
      items = [];
      HermesBuiltin.arraySpread(items, tmp18, 0);
      return items;
    }
  }, items3);
  const items4 = [UserStore];
  const obj4 = require("get initialized");
  const stateFromStores = obj4.useStateFromStores(items4, f103987);
  const items5 = [stateFromStoresArray1, stateFromStores];
  const effect = react.useEffect(() => {
    for (const item10006 of stateFromStoresArray1) {
      if (item10006 !== stateFromStores) {
        let obj = stateFromStoresArray1(dependencyMap[13]);
        let messageAuthor = obj.requestMessageAuthor(tmp);
      }
      continue;
    }
  }, items5);
  const items6 = [UserStore];
  const items7 = [stateFromStoresArray1, stateFromStores];
  const obj5 = require("get initialized");
  return obj5.useStateFromStoresArray(items6, () => {
    let user;
    const found = stateFromStoresArray1.filter((item) => item !== stateFromStores);
    const mapped = found.map((item) => user.getUser(item));
    return mapped.filter((item) => null != item);
  }, items7);
}
