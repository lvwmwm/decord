// Module ID: 15905
// Function ID: 15906
// Name: ConjurePinnedAppsStore
// Dependencies: [32, 502, 504, 572, 2]

// Module 15905 (ConjurePinnedAppsStore)
import get_initializedDefault from "get initialized" /* 504 */;
import DispatcherDefault from "Dispatcher" /* 572 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;
import size from "module_2" /* 2 */;

let set;

function handleProjectUpdate(project) {
  project = project.project;
  let tmp = null != project && "user" !== project.install_scope;
  if (tmp) {
    const id = project.id;
    let id1 = AuthenticationStore.getId();
    if (id1 == null) {
      id1 = null;
    }
    let flag = false;
    if (null != id1) {
      flag = false;
      if (null != obj2.projectIdsByUser[id1]) {
        flag = false;
        if (obj2.projectIdsByUser[id1].includes(id)) {
          const found = arr.filter((item) => item !== projectId);
          projectIdsByUser = {};
          const merged = Object.assign(obj2.projectIdsByUser);
          if (found.length > 0) {
            projectIdsByUser[id1] = found;
          } else {
            delete projectIdsByUser[tmp3];
          }
          obj2 = { projectIdsByUser };
          flag = true;
        }
      }
    }
    tmp = flag;
  }
  return tmp;
}
function handleAuthChange() {
  return true;
}
let closure_2 = [];
let projectIdsByUser = { projectIdsByUser: {} };
let obj2 = projectIdsByUser;
const PersistedStore = get_initializedDefault.PersistedStore;
class ConjurePinnedAppsStore extends PersistedStore {
  initialize(projectIdsByUser) {
    let tmp12;
    let tmp13;
    this.waitFor(AuthenticationStore);
    projectIdsByUser = undefined;
    if (projectIdsByUser != null) {
      projectIdsByUser = projectIdsByUser.projectIdsByUser;
    }
    if (null != projectIdsByUser) {
      if (typeof projectIdsByUser === "object") {
        projectIdsByUser = {};
        const _Object = Object;
        const entries = Object.entries(projectIdsByUser);
        const tmp6 = entries[Symbol.iterator]();
        while (tmp6 !== undefined) {
          let tmp11 = _slicedToArray(tmp8, 2);
          [tmp12, tmp13] = tmp11;
          let arr = tmp13;
          let _Array = Array;
          if (Array.isArray(tmp13)) {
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
              projectIdsByUser[tmp12] = tmp19;
            }
          }
          continue;
        }
      }
    }
  }
  getState() {
    return obj2;
  }
  getPinnedProjectIds() {
    let tmp3;
    let id = AuthenticationStore.getId();
    if (id == null) {
      id = null;
    }
    if (null == id) {
      tmp3 = closure_2;
    } else {
      tmp3 = obj2.projectIdsByUser[id];
      if (tmp3 == null) {
        tmp3 = closure_2;
      }
    }
    return tmp3;
  }
  isPinned(arg0) {
    let hasItem = null != arg0;
    if (hasItem) {
      let obj;
      let id = AuthenticationStore.getId();
      if (id == null) {
        id = null;
      }
      if (null == id) {
        obj = closure_2;
      } else {
        obj = obj2.projectIdsByUser[id];
        if (obj == null) {
          obj = closure_2;
        }
      }
      hasItem = obj.includes(arg0);
    }
    return hasItem;
  }
}
const prototype = ConjurePinnedAppsStore.prototype;
ConjurePinnedAppsStore.displayName = "ConjurePinnedAppsStore";
ConjurePinnedAppsStore.persistKey = "ConjurePinnedApps";
obj2 = {
  CONJURE_RAIL_APP_PIN: function handlePin(projectId) {
    projectId = projectId.projectId;
    let id = AuthenticationStore.getId();
    if (id == null) {
      id = null;
    }
    if (null == id) {
      return false;
    } else {
      let items = obj2.projectIdsByUser[id];
      if (items == null) {
        items = [];
      }
      const hasItem = items.includes(projectId);
      let flag = !hasItem;
      if (flag) {
        const obj = { projectIdsByUser: obj2 };
        obj2 = {};
        const merged = Object.assign(obj2.projectIdsByUser);
        const items1 = [];
        items1[HermesBuiltin.arraySpread(items1, tmp5, 0)] = projectId;
        obj2[id] = items1;
        obj2 = obj;
        flag = true;
      }
      return flag;
    }
  },
  CONJURE_RAIL_APP_UNPIN: function handleUnpin(projectId) {
    projectId = projectId.projectId;
    let id = AuthenticationStore.getId();
    if (id == null) {
      id = null;
    }
    let flag = false;
    if (null != id) {
      flag = false;
      if (null != obj2.projectIdsByUser[id]) {
        flag = false;
        if (obj2.projectIdsByUser[id].includes(projectId)) {
          const found = arr.filter((item) => item !== projectId);
          projectIdsByUser = {};
          const merged = Object.assign(obj2.projectIdsByUser);
          if (found.length > 0) {
            projectIdsByUser[id] = found;
          } else {
            delete projectIdsByUser[tmp];
          }
          obj2 = { projectIdsByUser };
          flag = true;
        }
      }
    }
    return flag;
  },
  CONJURE_PROJECT_DELETE_SUCCESS: function handleProjectDelete(projectId) {
    projectId = projectId.projectId;
    let id = AuthenticationStore.getId();
    if (id == null) {
      id = null;
    }
    let flag = false;
    if (null != id) {
      flag = false;
      if (null != obj2.projectIdsByUser[id]) {
        flag = false;
        if (obj2.projectIdsByUser[id].includes(projectId)) {
          const found = arr.filter((item) => item !== projectId);
          projectIdsByUser = {};
          const merged = Object.assign(obj2.projectIdsByUser);
          if (found.length > 0) {
            projectIdsByUser[id] = found;
          } else {
            delete projectIdsByUser[tmp];
          }
          obj2 = { projectIdsByUser };
          flag = true;
        }
      }
    }
    return flag;
  },
  CONJURE_PROJECT_UPDATE: handleProjectUpdate,
  CONJURE_PROJECT_UPDATE_SUCCESS: handleProjectUpdate,
  CONNECTION_OPEN: handleAuthChange,
  LOGOUT: handleAuthChange
};
const conjurePinnedAppsStore = new ConjurePinnedAppsStore(DispatcherDefault, obj2);
const result = size.fileFinishedImporting("modules/conjure/rail/ConjurePinnedAppsStore.tsx");

export default conjurePinnedAppsStore;
