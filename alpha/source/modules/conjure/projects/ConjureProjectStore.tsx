// Module ID: 5552
// Function ID: 5553
// Name: ConjureProjectStore
// Dependencies: [32, 1392, 5553, 504, 572, 2]
// Exports: canPublishProject, canRemixProject

// Module 5552 (ConjureProjectStore)
import get_initializedDefault from "get initialized" /* 504 */;
import DispatcherDefault from "Dispatcher" /* 572 */;
import ConjureProjectTypes from "ConjureProjectTypes" /* 5553 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import UserStore from "UserStore" /* 1392 */;
import size from "module_2" /* 2 */;

function isProjectOwner(project) {
  const owner_user_id = project.owner_user_id;
  const currentUser = UserStore.getCurrentUser();
  let id;
  if (currentUser != null) {
    id = currentUser.id;
  }
  return owner_user_id === id;
}
function hasCollaboratorProjectAccess(guild_id) {
  obj = ConjureProjectTypes;
  let result = obj.isProjectGuildCollaborationEnabled(guild_id);
  if (result) {
    result = null != guild_id.guild_id;
  }
  if (result) {
    const tmpResult = ConjureProjectTypes;
    result = tmpResult.isFullConjureProjectRecord(guild_id);
  }
  return result;
}
function requestedBeforeLastSave(id, savesCompletedAtRequest) {
  let tmp = null != savesCompletedAtRequest;
  if (tmp) {
    let num = map4.get(id);
    if (num == null) {
      num = 0;
    }
    tmp = savesCompletedAtRequest < num;
  }
  return tmp;
}
function requestedBeforeDelete(id, savesCompletedAtRequest) {
  let tmp = null != savesCompletedAtRequest;
  if (tmp) {
    let num = map5.get(id);
    if (num == null) {
      num = 0;
    }
    tmp = savesCompletedAtRequest < num;
  }
  return tmp;
}
function isRailProject(owner_user_id) {
  owner_user_id = owner_user_id.owner_user_id;
  const currentUser = UserStore.getCurrentUser();
  let id;
  if (currentUser != null) {
    id = currentUser.id;
  }
  const hasItem = owner_user_id === id || set2.has(owner_user_id.id);
  return hasItem;
}
function withNewerUpdatedAt(updated_at, updated_at2) {
  if (null == updated_at2) {
    return updated_at;
  } else {
    const _Date2 = Date;
    const parsed = Date.parse(updated_at2);
    const _Number3 = Number;
    if (Number.isNaN(parsed)) {
      return updated_at;
    } else {
      let _NaN;
      let tmp;
      if (null != updated_at.updated_at) {
        const _Date = Date;
        _NaN = Date.parse(updated_at.updated_at);
      } else {
        const _Number = Number;
        _NaN = Number.NaN;
      }
      const _Number2 = Number;
      if (Number.isNaN(_NaN)) {
        obj = { updated_at: updated_at2 };
        const merged = Object.assign(updated_at);
        tmp = obj;
      } else {
        tmp = updated_at;
      }
      return tmp;
    }
  }
}
const map = new Map();
const map1 = new Map();
const map2 = new Map();
let c9 = null;
const map3 = new Map();
let set = new Set();
let set1 = new Set();
const set2 = new Set();
const set3 = new Set();
let c15 = false;
let userId = null;
let c17 = 0;
const map4 = new Map();
const map5 = new Map();
let closure_22 = 0;
let c23 = false;
let maxProjects = null;
let c25 = false;
let obj = null;
const set4 = new Set();
const map6 = new Map();
let unattempted = "unattempted";
const Store = get_initializedDefault.Store;
class ConjureProjectStore extends Store {
  initialize() {
    this.waitFor(UserStore);
  }
  getOwnedProjects() {
    const arr = Array.from(map.values());
    return arr.filter(isProjectOwner);
  }
  getRailProjects() {
    const arr = Array.from(map.values());
    return arr.filter(isRailProject);
  }
  isRailProject(owner_user_id) {
    owner_user_id = owner_user_id.owner_user_id;
    const currentUser = UserStore.getCurrentUser();
    let id;
    if (currentUser != null) {
      id = currentUser.id;
    }
    const hasItem = owner_user_id === id || set2.has(owner_user_id.id);
    return hasItem;
  }
  getUnloadedParticipatingProjectIds() {
    const arr = Array.from(set2);
    return arr.filter((item) => !set.has(item));
  }
  isProjectRunning(id) {
    return set3.has(id);
  }
  hasFetchedOwnedProjects() {
    return c23;
  }
  isReconnectListPending() {
    return c15;
  }
  getSessionGeneration() {
    return closure_22;
  }
  getSavesCompleted() {
    return c17;
  }
  getMissingProjectsCheckedUserId() {
    return userId;
  }
  getMaxProjects() {
    return maxProjects;
  }
  hasFetchedProjectLimit() {
    return c25;
  }
  getProject(arg0) {
    let value = map.get(arg0);
    if (value == null) {
      value = null;
    }
    return value;
  }
  findProjectByApplicationId(prop) {
    const values = map.values();
    for (const item10009 of values) {
      obj.return();
      return item10009;
    }
    return null;
  }
  getSharedProjects(id) {
    const items = [];
    const values = map.values();
    const iter = values[Symbol.iterator]();
    const nextResult = iter.next();
    while (iter !== undefined) {
      let tmp3 = nextResult;
      let tmp5 = isProjectOwner(nextResult);
      let tmp6 = !tmp5;
      if (tmp6) {
        tmp6 = tmp3.guild_id === id;
      }
      if (tmp6) {
        tmp6 = hasCollaboratorProjectAccess(tmp3);
      }
      if (tmp6) {
        let arr = items.push(tmp3);
      }
      continue;
    }
    return items;
  }
  getSharedWithMeProjects() {
    const arr = Array.from(map.values());
    return arr.filter((owner_user_id) => {
      owner_user_id = owner_user_id.owner_user_id;
      currentUser = currentUser.getCurrentUser();
      let id;
      if (currentUser != null) {
        id = currentUser.id;
      }
      let tmp4 = owner_user_id !== id;
      if (tmp4) {
        obj = ConjureProjectTypes;
        let result = obj.isProjectGuildCollaborationEnabled(owner_user_id) && null != owner_user_id.guild_id;
        const tmp5 = require;
        const tmp6 = dependencyMap;
        if (result) {
          const tmp5Result = tmp5(tmp6[2]);
          result = tmp5Result.isFullConjureProjectRecord(owner_user_id);
        }
        tmp4 = result;
      }
      return tmp4;
    });
  }
  getIntegrationStatus(arg0) {
    let value = map1.get(arg0);
    if (value == null) {
      value = null;
    }
    return value;
  }
  isCreatedProjectPendingList(arg0) {
    return set1.has(arg0);
  }
  isProjectDeleting(id) {
    return set.has(id);
  }
  getSelectedProjectId(guildId) {
    let value = map2.get(guildId);
    if (value == null) {
      value = null;
    }
    return value;
  }
  getGlobalSelectedProjectId() {
    return c9;
  }
  getProjectLoadStatus(projectId1) {
    let value = map3.get(projectId1);
    if (value == null) {
      value = null;
    }
    return value;
  }
  getProjectsFetchState() {
    return obj;
  }
  hasFetchedGuildProjects(id) {
    return set4.has(id);
  }
  getGuildProjectsFetchState(guildId) {
    let str = map6.get(guildId);
    if (str == null) {
      str = "unattempted";
    }
    return str;
  }
  getOwnedProjectsFetchState() {
    return unattempted;
  }
  isConjureProjectApplication(applicationId) {
    let tmp = null != applicationId;
    if (tmp) {
      const self = this;
      tmp = null != this.findProjectByApplicationId(applicationId);
    }
    return tmp;
  }
}
const prototype = ConjureProjectStore.prototype;
obj = {
  LOGOUT: function handleLogout() {
    closure_22 = closure_22 + 1;
    obj = map;
    if (0 === map.size) {
      if (0 === map1.size) {
        if (0 === map2.size) {
          if (null == c9) {
            if (0 === map3.size) {
              if (0 === set.size) {
                if (0 === set2.size) {
                  if (0 === set3.size) {
                    const tmp4 = c15;
                    if (!tmp4) {
                      if (null == userId) {
                        if (0 === set4.size) {
                          if (null == obj) {
                            if (null == maxProjects) {
                              const tmp9 = c25;
                              if (!tmp9) {
                                if (0 === map4.size) {
                                  if (0 === map5.size) {
                                    return false;
                                  }
                                }
                              }
                            }
                          }
                        }
                      }
                    }
                  }
                }
              }
            }
          }
        }
      }
    }
    obj.clear();
    map1.clear();
    map2.clear();
    c9 = null;
    map3.clear();
    set.clear();
    set1.clear();
    set2.clear();
    set3.clear();
    c15 = false;
    userId = null;
    set4.clear();
    map6.clear();
    obj = null;
    c23 = false;
    unattempted = "unattempted";
    maxProjects = null;
    c25 = false;
    map4.clear();
    map5.clear();
  },
  CONJURE_PROJECTS_FETCH_START: function handleProjectsFetchStart(guildId) {
    guildId = guildId.guildId;
    if (null == guildId) {
      unattempted = "loading";
      c15 = false;
    } else {
      const result = map6.set(guildId, "loading");
    }
  },
  CONJURE_PROJECTS_FETCH_SUCCESS: function handleProjectsFetchSuccess(arg0) {
    let first;
    let guildId;
    let projects;
    let savesCompletedAtRequest;
    let tmp3;
    let tmp8;
    function syncRunning(projects) {
      const iter = projects[Symbol.iterator]();
      const nextResult = iter.next();
      while (iter !== undefined) {
        let tmp2 = nextResult;
        if (true === nextResult.running) {
          let addResult = set4.add(tmp2.id);
        } else {
          let deleteResult = set4.delete(tmp2.id);
        }
        continue;
      }
    }
    function pruneProjectScopedState() {
      const keys = set2.keys();
      for (const item10009 of keys) {
        let tmp2 = item10009;
        if (!set.has(item10009)) {
          let deleteResult = set2.delete(tmp2);
        }
        continue;
      }
      const tmp8 = set3[Symbol.iterator]();
      while (tmp8 !== undefined) {
        let tmp11 = _slicedToArray(tmp9, 2);
        let first = tmp11[0];
        if (!set.has(tmp11[1])) {
          let deleteResult1 = set3.delete(first);
        }
        continue;
      }
    }
    ({ projects, guildId, savesCompletedAtRequest } = arg0);
    set1 = new Set(projects.map((id) => id.id));
    let tmp2 = map[Symbol.iterator]();
    while (tmp2 !== undefined) {
      let tmp4 = _slicedToArray;
      [first, tmp8] = tmp3;
      let tmp7 = first;
      let hasItem = set1.has(first);
      if (!hasItem) {
        let tmp10 = set1;
        let tmp11 = first;
        hasItem = set1.has(tmp7);
      }
      if (!hasItem) {
        let tmp13 = tmp8;
        let tmp14 = isProjectOwner(tmp8);
        if (!tmp14) {
          let tmp15 = null != guildId;
          if (tmp15) {
            tmp15 = tmp8.guild_id === guildId;
          }
          tmp14 = tmp15;
        }
        if (tmp14) {
          let deleteResult = map.delete(tmp7);
          let deleteResult1 = set3.delete(tmp7);
        }
      }
      continue;
    }
    let iter = projects[Symbol.iterator]();
    let nextResult = iter.next();
    while (iter !== undefined) {
      let tmp24 = nextResult;
      if (!requestedBeforeDelete(nextResult.id, savesCompletedAtRequest)) {
        let tmp27 = map;
        let value = map.get(tmp24.id);
        let tmp30 = value;
        let tmp31 = null != value;
        if (tmp31) {
          tmp31 = requestedBeforeLastSave(tmp24.id, savesCompletedAtRequest);
        }
        if (!tmp31) {
          let updated_at;
          set = tmp27.set;
          let id = tmp24.id;
          let tmp36 = withNewerUpdatedAt;
          if (tmp30 != null) {
            updated_at = tmp30.updated_at;
          }
          let result = set(id, tmp36(tmp24, updated_at));
        }
        let deleteResult2 = set1.delete(tmp24.id);
      }
      continue;
    }
    syncRunning(projects);
    pruneProjectScopedState();
    if (null != guildId) {
      let addResult = set4.add(guildId);
      const result1 = map6.set(guildId, "success");
    } else {
      c23 = true;
      unattempted = "success";
      ({ type: "success", fetchedAt: Date.now() });
      const _Date = Date;
    }
  },
  CONJURE_PROJECTS_FETCH_FAIL: function handleProjectsFetchFail(guildId) {
    guildId = guildId.guildId;
    if (null == guildId) {
      unattempted = "error";
      ({ type: "error", fetchedAt: Date.now() });
      const _Date = Date;
    } else {
      const result = map6.set(guildId, "error");
    }
  },
  CONJURE_PARTICIPATING_PROJECTS_MARK: function handleParticipatingProjectsMark(arg0) {
    let flag = false;
    const iter = arg0.projectIds[Symbol.iterator]();
    const nextResult = iter.next();
    while (iter !== undefined) {
      let tmp2 = nextResult;
      let value = map.get(nextResult);
      let hasItem = null == value;
      if (!hasItem) {
        hasItem = isProjectOwner(tmp5);
      }
      if (!hasItem) {
        hasItem = set2.has(tmp2);
      }
      if (!hasItem) {
        let addResult = set2.add(tmp2);
        flag = true;
      }
      continue;
    }
    return flag;
  },
  CONJURE_MISSING_PROJECTS_CHECK_START: function handleMissingProjectsCheckStart(userId) {
    userId = userId.userId;
    if (userId === userId) {
      return false;
    }
  },
  CONJURE_PROJECT_UPDATE: function handleProjectUpdate(removed) {
    let project;
    let projectId;
    let running;
    let updatedAt;
    ({ projectId, running, project, updatedAt } = removed);
    if (removed.removed) {
      return false;
    } else {
      let flag;
      if (null != project) {
        const value = map.get(project.id);
        let updated_at;
        const id = project.id;
        set = map.set;
        if (value != null) {
          updated_at = value.updated_at;
        }
        let tmp10 = project;
        if (null != updated_at) {
          const _Date4 = Date;
          const parsed = Date.parse(updated_at);
          const _Number6 = Number;
          tmp10 = project;
          if (!Number.isNaN(parsed)) {
            let _NaN2;
            let tmp11;
            if (null != project.updated_at) {
              const _Date2 = Date;
              _NaN2 = Date.parse(project.updated_at);
            } else {
              const _Number3 = Number;
              _NaN2 = Number.NaN;
            }
            const _Number4 = Number;
            if (Number.isNaN(_NaN2)) {
              const obj2 = { updated_at };
              const merged = Object.assign(project);
              tmp11 = obj2;
            } else {
              tmp11 = project;
            }
            tmp10 = tmp11;
          }
        }
        const result = set(id, tmp10);
        flag = true;
      } else {
        const value2 = map.get(projectId);
        flag = false;
        const obj4 = map;
        if (null != value2) {
          let tmp2 = value2;
          if (null != updatedAt) {
            const _Date3 = Date;
            const parsed1 = Date.parse(updatedAt);
            const _Number5 = Number;
            tmp2 = value2;
            if (!Number.isNaN(parsed1)) {
              let _NaN;
              let tmp3;
              if (null != value2.updated_at) {
                const _Date = Date;
                _NaN = Date.parse(value2.updated_at);
              } else {
                const _Number = Number;
                _NaN = Number.NaN;
              }
              const _Number2 = Number;
              if (Number.isNaN(_NaN)) {
                obj = { updated_at: updatedAt };
                const merged1 = Object.assign(value2);
                tmp3 = obj;
              } else {
                tmp3 = value2;
              }
              tmp2 = tmp3;
            }
          }
          flag = false;
          if (tmp2 !== value2) {
            const result1 = obj4.set(projectId, tmp2);
            flag = true;
          }
        }
      }
      if (!flag) {
        if (set2.has(projectId)) {
          if (set3.has(projectId) === running) {
            return false;
          }
        }
      }
      set2.add(projectId);
      if (running) {
        set3.add(projectId);
      } else {
        set3.delete(projectId);
      }
    }
  },
  CONJURE_TURN_SETTLED: function handleTurnSettled(arg0) {
    let projectId;
    let updatedAt;
    ({ projectId, updatedAt } = arg0);
    let flag = false;
    obj = set2;
    if (!set2.has(projectId)) {
      obj.add(projectId);
      flag = true;
    }
    const value = map.get(projectId);
    let flag2 = flag;
    const obj2 = map;
    if (null != value) {
      let tmp7 = value;
      if (null != updatedAt) {
        const _Date2 = Date;
        const parsed = Date.parse(updatedAt);
        const _Number3 = Number;
        tmp7 = value;
        if (!Number.isNaN(parsed)) {
          let _NaN;
          let tmp3;
          if (null != value.updated_at) {
            const _Date = Date;
            _NaN = Date.parse(value.updated_at);
          } else {
            const _Number = Number;
            _NaN = Number.NaN;
          }
          const _Number2 = Number;
          if (Number.isNaN(_NaN)) {
            const obj3 = { updated_at: updatedAt };
            const merged = Object.assign(value);
            tmp3 = obj3;
          } else {
            tmp3 = value;
          }
          tmp7 = tmp3;
        }
      }
      flag2 = flag;
      if (tmp7 !== value) {
        const result = obj2.set(projectId, tmp7);
        flag2 = true;
      }
    }
    return flag2;
  },
  CONNECTION_OPEN: function handleConnectionOpen() {
    obj = set3;
    if (0 === set3.size) {
      return false;
    } else {
      obj.clear();
      const tmp2 = c23;
      if (tmp2) {
        c15 = true;
      }
    }
  },
  CONJURE_PROJECT_LIMIT_FETCH_SETTLE: function handleProjectLimitFetchSettle(maxProjects) {
    maxProjects = maxProjects.maxProjects;
    c25 = true;
  },
  CONJURE_PROJECT_CREATE_SUCCESS: function handleProjectCreateSuccess(project) {
    project = project.project;
    map5.delete(project.id);
    const result = map.set(project.id, project);
    set1.add(project.id);
  },
  CONJURE_PROJECT_UPDATE_SUCCESS: function handleProjectUpdateSuccess(saved) {
    let project;
    let savesCompletedAtRequest;
    ({ project, savesCompletedAtRequest } = saved);
    let tmp2 = null != savesCompletedAtRequest;
    saved = saved.saved;
    if (tmp2) {
      let num = map5.get(tmp);
      if (num == null) {
        num = 0;
      }
      tmp2 = savesCompletedAtRequest < num;
    }
    if (!tmp2) {
      let tmp5 = null != savesCompletedAtRequest;
      if (tmp5) {
        let num2 = map4.get(tmp4);
        if (num2 == null) {
          num2 = 0;
        }
        tmp5 = savesCompletedAtRequest < num2;
      }
      if (!tmp5) {
        const value = map.get(project.id);
        let updated_at;
        const id = project.id;
        set = map.set;
        if (value != null) {
          updated_at = value.updated_at;
        }
        let tmp10 = project;
        if (null != updated_at) {
          const _Date2 = Date;
          const parsed = Date.parse(updated_at);
          const _Number3 = Number;
          tmp10 = project;
          if (!Number.isNaN(parsed)) {
            let _NaN;
            let tmp11;
            if (null != project.updated_at) {
              const _Date = Date;
              _NaN = Date.parse(project.updated_at);
            } else {
              const _Number = Number;
              _NaN = Number.NaN;
            }
            const _Number2 = Number;
            if (Number.isNaN(_NaN)) {
              obj = { updated_at };
              const merged = Object.assign(project);
              tmp11 = obj;
            } else {
              tmp11 = project;
            }
            tmp10 = tmp11;
          }
        }
        const result = set(id, tmp10);
        if (true === saved) {
          const sum = c17 + 1;
          c17 = sum;
          const result1 = map4.set(project.id, sum);
        }
      }
    }
    return false;
  },
  CONJURE_PROJECT_INTEGRATION_STATUS_UPDATE: function handleProjectIntegrationStatusUpdate(projectId) {
    const result = map1.set(projectId.projectId, projectId.integrationStatus);
  },
  CONJURE_PROJECT_DELETE_START: function handleProjectDeleteStart(projectId) {
    set.add(projectId.projectId);
  },
  CONJURE_PROJECT_DELETE_SUCCESS: function handleProjectDeleteSuccess(projectId) {
    projectId = projectId.projectId;
    if (true !== projectId.forgotten) {
      const sum = c17 + 1;
      c17 = sum;
      const result = map5.set(projectId, sum);
    }
    set.delete(projectId);
    map.delete(projectId);
    set1.delete(projectId);
    map1.delete(projectId);
    const tmp10 = map2[Symbol.iterator]();
    while (tmp10 !== undefined) {
      let tmp13 = _slicedToArray(tmp11, 2);
      let first = tmp13[0];
      if (tmp13[1] === projectId) {
        let deleteResult4 = map2.delete(first);
      }
      continue;
    }
    if (c9 === projectId) {
      c9 = null;
    }
    map3.delete(projectId);
    set2.delete(projectId);
    set3.delete(projectId);
  },
  CONJURE_PROJECT_DELETE_FAIL: function handleProjectDeleteFail(projectId) {
    return set.delete(projectId.projectId);
  },
  CONJURE_PROJECT_ACCESS_REFUSED: function handleProjectAccessRefused(projectId) {
    projectId = projectId.projectId;
    const value = map.get(projectId);
    obj = map;
    if (null != value) {
      const owner_user_id = value.owner_user_id;
      const currentUser = UserStore.getCurrentUser();
      let id;
      if (currentUser != null) {
        id = currentUser.id;
      }
      if (owner_user_id !== id) {
        obj.delete(projectId);
        set3.delete(projectId);
        map1.delete(projectId);
      }
    }
    return false;
  },
  CONJURE_PROJECT_SELECT: function handleProjectSelect(arg0) {
    let guildId;
    let projectId;
    ({ guildId, projectId } = arg0);
    let value = map2.get(guildId);
    if (value == null) {
      value = null;
    }
    if (value === projectId) {
      return false;
    } else if (null == projectId) {
      map2.delete(guildId);
    } else {
      const result = obj.set(guildId, projectId);
    }
  },
  CONJURE_PROJECT_GLOBAL_SELECT: function handleProjectGlobalSelect(projectId) {
    projectId = projectId.projectId;
    if (c9 === projectId) {
      return false;
    } else {
      c9 = projectId;
    }
  },
  CONJURE_PROJECT_GLOBAL_CLEAR: function handleProjectGlobalClear(projectId) {
    if (c9 !== projectId.projectId) {
      return false;
    } else {
      c9 = null;
    }
  },
  CONJURE_PROJECT_LOAD_STATUS: function handleProjectLoadStatus(arg0) {
    let projectId;
    let status;
    ({ projectId, status } = arg0);
    let value = map3.get(projectId);
    if (value == null) {
      value = null;
    }
    if (value === status) {
      return false;
    } else if (null == status) {
      map3.delete(projectId);
    } else {
      const result = obj.set(projectId, status);
    }
  }
};
const conjureProjectStore = new ConjureProjectStore(DispatcherDefault, obj);
let result = size.fileFinishedImporting("modules/conjure/projects/ConjureProjectStore.tsx");

export default conjureProjectStore;
export { isProjectOwner };
export function canPublishProject(project) {
  const owner_user_id = project.owner_user_id;
  const currentUser = UserStore.getCurrentUser();
  let id;
  if (currentUser != null) {
    id = currentUser.id;
  }
  let tmp3 = owner_user_id === id;
  if (!tmp3) {
    obj = ConjureProjectTypes;
    let result = obj.isProjectGuildCollaborationEnabled(project) && null != project.guild_id;
    const tmp4 = require;
    if (result) {
      const tmp4Result = tmp4(5553);
      result = tmp4Result.isFullConjureProjectRecord(project);
    }
    tmp3 = result;
  }
  return tmp3;
}
export function canRemixProject(project) {
  obj = ConjureProjectTypes;
  let tmp4 = !obj.isExternalAppProject(project);
  obj.isExternalAppProject(project);
  if (tmp4) {
    const owner_user_id = project.owner_user_id;
    const currentUser = UserStore.getCurrentUser();
    let id;
    if (currentUser != null) {
      id = currentUser.id;
    }
    let isProjectPublicResult = owner_user_id === id;
    if (!isProjectPublicResult) {
      const tmpResult = ConjureProjectTypes;
      let result = tmpResult.isProjectGuildCollaborationEnabled(project) && null != project.guild_id;
      if (result) {
        const tmpResult3 = ConjureProjectTypes;
        result = tmpResult3.isFullConjureProjectRecord(project);
      }
      isProjectPublicResult = result;
    }
    if (!isProjectPublicResult) {
      const tmpResult4 = ConjureProjectTypes;
      isProjectPublicResult = tmpResult4.isProjectPublic(project);
    }
    tmp4 = isProjectPublicResult;
  }
  return tmp4;
}
