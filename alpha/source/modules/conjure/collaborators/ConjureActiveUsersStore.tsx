// Module ID: 8045
// Function ID: 8046
// Name: ConjureActiveUsersStore
// Dependencies: [5787, 1071, 5789, 504, 572, 2]

// Module 8045 (ConjureActiveUsersStore)
import get_initializedDefault from "get initialized" /* 504 */;
import DispatcherDefault from "Dispatcher" /* 572 */;
import Constants from "Constants" /* 1071 */;
import PresenceStore from "PresenceStore" /* 5787 */;
import size_mod from "module_2" /* 2 */;

const f96169 = (party) => {
  const obj = closure_1_0(closure_1_1[2]);
  let result = obj.isConjurePresenceActivity(party);
  if (result) {
    party = party.party;
    let id;
    if (party != null) {
      id = party.id;
    }
    result = null != id;
  }
  return result;
};
function invalidateProjectCache(value) {
  map3.delete(value);
  const arr = Array.from(map4.keys());
  const iter = arr[Symbol.iterator]();
  const nextResult = iter.next();
  while (iter !== undefined) {
    let _HermesInternal = HermesInternal;
    let tmp3 = nextResult;
    if (nextResult.startsWith("" + value + ":")) {
      let deleteResult1 = map4.delete(tmp3);
    }
    continue;
  }
}
function setPresenceUser(arg0, value) {
  value = map1.get(arg0);
  if (value == null) {
    value = null;
  }
  if (value === value) {
    let flag2 = null != value;
    if (flag2) {
      invalidateProjectCache(value);
      flag2 = true;
    }
    return flag2;
  } else {
    if (null != value) {
      map1.delete(arg0);
      const value3 = map2.get(value);
      const obj2 = map2;
      if (value3 != null) {
        value3.delete(arg0);
      }
      size = undefined;
      if (value3 != null) {
        size = value3.size;
      }
      if (0 === size) {
        obj2.delete(value);
      }
      invalidateProjectCache(value);
    }
    if (null != value) {
      const result = obj.set(arg0, value);
      let value4 = map2.get(value);
      const obj4 = map2;
      if (null == value4) {
        const _Set = Set;
        const self = this;
        const self2 = this;
        set = new Set();
        const result1 = obj4.set(value, set);
        value4 = set;
      }
      value4.add(arg0);
      invalidateProjectCache(value);
    }
    return true;
  }
}
function syncPresenceUser(arg0) {
  const unfilteredActivities = PresenceStore.getUnfilteredActivities(arg0);
  const found = unfilteredActivities.find(f96169);
  let id;
  const tmp = setPresenceUser;
  if (found != null) {
    const party = found.party;
    if (party != null) {
      id = party.id;
    }
  }
  if (id == null) {
    id = null;
  }
  return tmp(arg0, id);
}
function syncPresenceUsers(set) {
  let flag = false;
  const tmp = set[Symbol.iterator]();
  while (tmp !== undefined) {
    if (syncPresenceUser(tmp2)) {
      flag = true;
    }
    continue;
  }
  return flag;
}
function rebuildPresenceIndex() {
  set = new Set(PresenceStore.getUserIds());
  let flag = syncPresenceUsers(set);
  const arr = Array.from(map1.keys());
  const iter = arr[Symbol.iterator]();
  const nextResult = iter.next();
  while (iter !== undefined) {
    let tmp3 = nextResult;
    let hasItem = set.has(nextResult);
    let tmp5 = !hasItem;
    if (tmp5) {
      tmp5 = setPresenceUser(tmp3, null);
    }
    if (tmp5) {
      flag = true;
    }
    continue;
  }
  return flag;
}
const StatusTypes = Constants.StatusTypes;
let closure_4 = [];
const map = new Map();
const map1 = new Map();
const map2 = new Map();
const map3 = new Map();
const map4 = new Map();
const Store = get_initializedDefault.Store;
class ConjureActiveUsersStore extends Store {
  initialize() {
    this.waitFor(PresenceStore);
    rebuildPresenceIndex();
  }
  getActiveUserIds(arg0, arg1) {
    let closure_0 = arg0;
    let closure_1 = arg1;
    const value = map.get(arg0);
    if (null != value) {
      return value;
    } else {
      const value4 = map2.get(arg0);
      if (null != value4) {
        if (0 !== value4.size) {
          let value5 = map3.get(arg0);
          const obj2 = map3;
          if (null == value5) {
            const items = [];
            let tmp3 = items;
            HermesBuiltin.arraySpread(items, value4, 0);
            let result = obj2.set(arg0, items);
            value5 = items;
          }
          if (null == arg1) {
            return value5;
          } else {
            const _HermesInternal = HermesInternal;
            const combined = "" + arg0 + ":" + arg1;
            let obj = map4;
            const value6 = map4.get(combined);
            if (null != value6) {
              return value6;
            } else {
              let found = value5.filter((item) => {
                let obj = PresenceStore;
                let tmp3 = PresenceStore.getStatus(item, closure_1) === StatusTypes.OFFLINE;
                const tmp = closure_0;
                const tmp2 = closure_1;
                if (!tmp3) {
                  const unfilteredActivities = obj.getUnfilteredActivities(item, tmp2);
                  const found = unfilteredActivities.find(f96169);
                  let id;
                  if (found != null) {
                    let party = found.party;
                    if (party != null) {
                      id = party.id;
                    }
                  }
                  if (id == null) {
                    id = null;
                  }
                  tmp3 = id === tmp;
                }
                return tmp3;
              });
              if (0 === found.length) {
                found = closure_4;
              } else if (found.length === value5.length) {
                found = value5;
              }
              const result1 = obj.set(combined, found);
              return found;
            }
          }
        }
      }
      return closure_4;
    }
  }
}
const prototype = ConjureActiveUsersStore.prototype;
let obj = {
  CONJURE_ACTIVE_USERS_SET: function handleActiveUsersSet(projectId) {
    const result = map.set(projectId.projectId, projectId.userIds);
  },
  CONJURE_CHAT_CONN_STATE: function handleChatConnState(connState) {
    const deleteResult = "open" !== connState.connState && map.delete(tmp);
    return deleteResult;
  },
  CONNECTION_OPEN_SUPPLEMENTAL: rebuildPresenceIndex,
  OVERLAY_INITIALIZE: rebuildPresenceIndex,
  PRESENCES_REPLACE: rebuildPresenceIndex,
  GUILD_CREATE(guild) {
    let presences = guild.guild.presences;
    const tmp = syncPresenceUsers;
    if (presences == null) {
      presences = [];
    }
    return tmp(presences.map((user) => user.user.id));
  },
  GUILD_DELETE() {
    return syncPresenceUsers(Array.from(map1.keys()));
  },
  GUILD_MEMBER_REMOVE(user) {
    user = user.user;
    let hasItem = map1.has(user.id);
    if (hasItem) {
      const id = user.id;
      const unfilteredActivities = PresenceStore.getUnfilteredActivities(id);
      const found = unfilteredActivities.find(f96169);
      let id1;
      const tmp2 = setPresenceUser;
      if (found != null) {
        const party = found.party;
        if (party != null) {
          id1 = party.id;
        }
      }
      if (id1 == null) {
        id1 = null;
      }
      hasItem = tmp2(id, id1);
    }
    return hasItem;
  },
  PRESENCE_UPDATES(updates) {
    updates = updates.updates;
    return syncPresenceUsers(updates.map((user) => user.user.id));
  },
  THREAD_MEMBER_LIST_UPDATE(members) {
    members = members.members;
    const found = members.filter((presence) => null != presence.presence);
    return syncPresenceUsers(found.map((user_id) => user_id.user_id));
  },
  THREAD_MEMBERS_UPDATE(addedMembers) {
    addedMembers = addedMembers.addedMembers;
    let tmp = null != addedMembers;
    if (tmp) {
      const found = addedMembers.filter((presence) => null != presence.presence);
      tmp = syncPresenceUsers(found.map((userId) => userId.userId));
    }
    return tmp;
  },
  LOGOUT: function handleLogout() {
    let flag = 0 !== map.size;
    const obj = map;
    if (!flag) {
      flag = 0 !== map1.size;
    }
    if (flag) {
      obj.clear();
      map1.clear();
      map2.clear();
      map3.clear();
      map4.clear();
      flag = true;
    }
    return flag;
  }
};
const conjureActiveUsersStore = new ConjureActiveUsersStore(DispatcherDefault, obj);
let size = size_mod;
let result = size.fileFinishedImporting("modules/conjure/collaborators/ConjureActiveUsersStore.tsx");

export default conjureActiveUsersStore;
