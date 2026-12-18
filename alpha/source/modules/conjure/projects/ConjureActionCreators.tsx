// Module ID: 7912
// Function ID: 7913
// Name: ConjureActionCreators
// Dependencies: [109, 5, 7913, 5191, 5506, 1391, 7914, 7917, 5481, 1071, 6196, 4, 572, 1288, 7918, 5535, 7920, 559, 7921, 7922, 7924, 7934, 7928, 5510, 5482, 7763, 7945, 7946, 7948, 5419, 7949, 7952, 1083, 7963, 2]
// Exports: applyPublishedPreview, applyRemixPreview, approveConjureBotPermissions, clearGlobalChatProject, createProject, createRemix, deleteProjectInBackground, fetchApplicationChannels, fetchMissingConjureProjectNow, fetchProjectLimit, grantConjureDiscordAccess, installConjureProjectForCollaborator, isConjureProjectReadDone, isConjureProjectUnavailable, listGuildProjects, loadMissingConjureProjects, makeConjureProjectPersonal, prefetchProject, refetchProjectsAfterReconnect, refreshPreviewApplication, selectGlobalChatProject, setConjureProjectServer, setSelectedProjectForGuild, takePrefetchedRead

// Module 7912 (ConjureActionCreators)
import logger_Logger from "logger/Logger" /* 4 */;
import BackoffDefault from "Backoff" /* 559 */;
import DispatcherDefault from "Dispatcher" /* 572 */;
import Constants from "Constants" /* 1071 */;
import BigFlagUtilsAll from "BigFlagUtils" /* 1083 */;
import EmbeddedSurfaceType from "EmbeddedSurfaceType" /* 5510 */;
import ReadStateConstants from "ReadStateConstants" /* 6196 */;
import conjureProjectSockets from "conjureProjectSockets" /* 7921 */;
import ConjureWorkerTickets from "ConjureWorkerTickets" /* 7922 */;
import prefetchConjurePreviewFrame from "prefetchConjurePreviewFrame" /* 7924 */;
import conjurePreviewSurface from "conjurePreviewSurface" /* 7928 */;
import createProxyTicket from "createProxyTicket" /* 7934 */;
import releaseConjurePreviewFrameDefault from "releaseConjurePreviewFrame" /* 7949 */;
import conjureAppInServer from "conjureAppInServer" /* 7952 */;
import _objectWithoutProperties from "_objectWithoutProperties" /* 109 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import ApplicationWidgetConfigStore from "ApplicationWidgetConfigStore" /* 7913 */;
import GuildStore from "GuildStore" /* 5191 */;
import ReadStateStore from "ReadStateStore" /* 5506 */;
import UserStore from "UserStore" /* 1391 */;
import ConjureTurnedOffBotPermissionsStore from "ConjureTurnedOffBotPermissionsStore" /* 7914 */;
import ConjureLastIntegrationStatusStore from "ConjureLastIntegrationStatusStore" /* 7917 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5481 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, closure_33, flags2, resourceIds;

let closure_12;
let map1;
function listMyProjects() {
  return obj(...arguments);
}
let obj = function _listMyProjects() {
  let constants;
  obj = _asyncToGenerator(async (arg0, value) => {
    function forgetMissingProjects() {
      return closure_1_23(...arguments);
    }
    if (c4 === 2) {
      c4 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp3 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj4 = { value, done: true };
        return obj4;
      } else {
        return { value: "JSON", done: null };
      }
    } else {
      let c2;
      try {
        let savesCompletedAtRequest;
        let body;
        c4 = 2;
        if (0 === c3) {
          if (arg0 === 1) {
            c4 = 3;
            throw value;
          } else if (arg0 === 2) {
            c4 = 3;
            const obj5 = { value, done: true };
            return obj5;
          } else {
            let closure_1 = tmp;
            savesCompletedAtRequest = undefined;
            body = undefined;
            if ("loading" !== ConjureProjectStore.getOwnedProjectsFetchState()) {
              const obj3 = DispatcherDefault;
              obj3.dispatch({ type: "CONJURE_PROJECTS_FETCH_START", guildId: null });
              savesCompletedAtRequest = ConjureProjectStore.getSavesCompleted();
              c2 = 1;
              const HTTP = require("HTTPUtils").HTTP;
              const obj6 = { url: constants.CONJURE_USER_PROJECTS, rejectWithError: true };
              c3 = 2;
              c4 = 1;
              const obj7 = { value: HTTP.get(obj6), done: false };
              return obj7;
            }
          }
        } else {
          if (1 === tmp4) {
            c2 = 0;
            const obj2 = closure_129_1(closure_129_3[12]);
            obj2.dispatch({ type: "CONJURE_PROJECTS_FETCH_FAIL", guildId: null });
          } else if (arg0 === 1) {
            c4 = 3;
            throw value;
          } else if (arg0 === 2) {
            c2 = 0;
            c4 = 3;
            obj = { value, done: true };
            return obj;
          } else {
            body = value.body;
            const obj9 = { type: "CONJURE_PROJECTS_FETCH_SUCCESS", projects: body, guildId: null, savesCompletedAtRequest };
            const obj8 = closure_129_1(closure_129_3[12]);
            obj8.dispatch(obj9);
            closure_129_22(body.map((id) => id.id));
            forgetMissingProjects();
            c2 = 0;
          }
          if (closure_129_15.isReconnectListPending()) {
            closure_129_19();
          }
        }
        c4 = 3;
        return { value: "JSON", done: null };
      } catch (tmp21) {
        if (0 === c2) {
          c4 = 3;
          throw tmp21;
        } else {
          c3 = 1;
        }
      }
    }
  });
  return obj(...arguments);
};
obj = function _listGuildProjects() {
  let constants;
  let guildProjectsFetchState;
  obj = _asyncToGenerator(async (guildId) => {
    let c4 = 0;
    let c5 = 0;
    let c3 = 0;
    return (async (arg0, value) => {
      let obj7;
      if (c5 === 2) {
        c5 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp3 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          return { value, done: true };
        } else {
          return { value: "JSON", done: null };
        }
      } else {
        try {
          let body;
          c5 = 2;
          if (0 === c4) {
            if (arg0 === 1) {
              c5 = 3;
              throw value;
            } else if (arg0 === 2) {
              c5 = 3;
              return { value, done: true };
            } else {
              closure_2 = tmp;
              savesCompletedAtRequest = undefined;
              body = undefined;
              const obj13 = guildProjectsFetchState;
              if ("loading" !== guildProjectsFetchState.getGuildProjectsFetchState(guildId)) {
                const obj5 = { type: "CONJURE_PROJECTS_FETCH_START", guildId };
                const obj6 = DispatcherDefault;
                obj6.dispatch(obj5);
                savesCompletedAtRequest = obj13.getSavesCompleted();
                c3 = 1;
                const HTTP = require("HTTPUtils").HTTP;
                const request = { url: constants.CONJURE_PROJECTS, query: obj7, rejectWithError: true };
                c4 = 2;
                c5 = 1;
                obj7 = { guild_id: guildId };
                const obj8 = { value: HTTP.get(request), done: false };
                return obj8;
              }
            }
          } else if (1 === tmp4) {
            c3 = 0;
            const obj9 = { type: "CONJURE_PROJECTS_FETCH_FAIL", guildId };
            const obj4 = closure_130_1(closure_130_3[12]);
            obj4.dispatch(obj9);
          } else if (arg0 === 1) {
            c5 = 3;
            throw value;
          } else if (arg0 === 2) {
            c3 = 0;
            c5 = 3;
            return { value, done: true };
          } else {
            body = value.body;
            const obj11 = { type: "CONJURE_PROJECTS_FETCH_SUCCESS", projects: body, guildId, savesCompletedAtRequest };
            obj = closure_130_1(closure_130_3[12]);
            obj.dispatch(obj11);
            closure_130_22(body.map((id) => id.id));
            c3 = 0;
          }
          c5 = 3;
          return { value: "JSON", done: null };
        } catch (tmp28) {
          if (0 === c3) {
            c5 = 3;
            throw tmp28;
          } else {
            c4 = 1;
          }
        }
      }
    })();
  });
  return obj(...arguments);
};
function markParticipatingProjects(arr) {
  set = new Set(ReadStateStore.getResourceIds(ReadStateTypes.CONJURING_PROJECT));
  const found = arr.filter((item) => set.has(item));
  if (found.length > 0) {
    const obj2 = { type: "CONJURE_PARTICIPATING_PROJECTS_MARK", projectIds: found };
    obj = DispatcherDefault;
    obj.dispatch(obj2);
  }
}
obj = function _forgetMissingProjects() {
  let constants;
  let missingProjectsCheckedUserId;
  obj = _asyncToGenerator(async (arg0, value) => {
    if (c7 === 2) {
      c7 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp4 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj3 = { value, done: true };
        return obj3;
      } else {
        return { value: "JSON", done: null };
      }
    } else {
      while (true) {
        let closure_3;
        let c1;
        let closure_2;
        let closure_0;
        c7 = 2;
        let tmp5 = c6;
        if (0 === c6) {
          if (arg0 === 1) {
            c7 = 3;
            throw value;
          } else if (arg0 === 2) {
            c7 = 3;
            let obj4 = { value, done: true };
            return obj4;
          } else {
            closure_3 = tmp;
            c1 = undefined;
            closure_2 = undefined;
            let tmp74 = currentSession();
            closure_0 = tmp74;
            let userId = tmp74.userId;
            if (null != userId) {
              if (missingProjectsCheckedUserId.getMissingProjectsCheckedUserId() !== userId) {
                let obj10 = DispatcherDefault;
                let obj7 = { type: "CONJURE_MISSING_PROJECTS_CHECK_START", userId };
                let dispatchResult = obj10.dispatch(obj7);
                resourceIds = resourceIds.getResourceIds(constants.CONJURING_PROJECT);
                closure_0 = resourceIds[Symbol.iterator]();
                if (closure_0 !== undefined) {
                  let c5 = 1;
                  c1 = tmp45;
                  if (null == closure_131_15.getProject(c1)) {
                    let obj5 = closure_131_0(closure_131_3[14]);
                    if (obj5.isConjureProjectUnread(c1)) {
                      let obj6 = closure_131_0(closure_131_3[15]);
                      let _Math = Math;
                      c6 = 2;
                      c7 = 1;
                      let obj8 = { value: obj6.sleep(5000 * Math.random()), done: false };
                      return obj8;
                    } else {
                      let tmp55 = closure_131_26(c1);
                    }
                  }
                }
              }
            }
            c7 = 3;
            return { value: "JSON", done: null };
          }
        } else if (1 === tmp5) {
          c5 = 0;
          closure_0.return();
          throw closure_1_4;
        } else if (2 === tmp5) {
          if (arg0 === 1) {
            c7 = 3;
            throw value;
          } else if (arg0 === 2) {
            c5 = 0;
            closure_0.return();
            c7 = 3;
            let obj9 = { value, done: true };
            return obj9;
          } else if (closure_131_25(closure_0)) {
            if (null == closure_131_15.getProject(c1)) {
              closure_2 = null;
              c5 = 2;
              c6 = 4;
              c7 = 1;
              let obj11 = { value: closure_131_43(c1, undefined, closure_0), done: false };
              return obj11;
            }
          } else {
            c5 = 0;
            closure_0.return();
            c7 = 3;
            return { value: "JSON", done: null };
          }
        } else {
          if (3 === tmp5) {
            c5 = 1;
            closure_3 = closure_1_4;
            let obj2 = closure_131_0(closure_131_3[16]);
            closure_2 = obj2.createFailureStatus(closure_3);
          } else if (arg0 === 1) {
            c7 = 3;
            throw value;
          } else if (arg0 === 2) {
            c5 = 0;
            closure_0.return();
            c7 = 3;
            obj = { value, done: true };
            return obj;
          } else {
            c5 = 1;
          }
          if (closure_131_25(closure_0)) {
            if (null == closure_2) {
              let items = [c1];
              let tmp33 = closure_131_22(items);
            } else {
              let tmp23 = 403 !== closure_2;
              if (tmp23) {
                tmp23 = 404 !== closure_2;
              }
              if (!tmp23) {
                let tmp28 = closure_131_26(c1);
              }
            }
          } else {
            c5 = 0;
            closure_0.return();
            c7 = 3;
            return { value: "JSON", done: null };
          }
        }
        c5 = 0;
      }
    }
  });
  return obj(...arguments);
};
function currentSession() {
  const currentUser = UserStore.getCurrentUser();
  let id;
  if (currentUser != null) {
    id = currentUser.id;
  }
  if (id == null) {
    id = null;
  }
  obj = { userId: id, generation: ConjureProjectStore.getSessionGeneration() };
  return obj;
}
function isCurrentSession(generation) {
  let tmp = generation.generation === ConjureProjectStore.getSessionGeneration();
  if (tmp) {
    const userId = generation.userId;
    const currentUser = UserStore.getCurrentUser();
    let id;
    if (currentUser != null) {
      id = currentUser.id;
    }
    if (id == null) {
      id = null;
    }
    tmp = userId === id;
  }
  return tmp;
}
function forgetProject(projectId) {
  obj = DispatcherDefault;
  const obj2 = { type: "CONJURE_PROJECT_DELETE_SUCCESS", projectId };
  obj.dispatch(obj2);
}
function resetMissingProjectsOnUserChange() {
  let tmp = null != obj;
  if (tmp) {
    let tmp4 = obj.generation === ConjureProjectStore.getSessionGeneration();
    const tmp2 = obj;
    if (tmp4) {
      const userId = tmp2.userId;
      const currentUser = UserStore.getCurrentUser();
      let id;
      if (currentUser != null) {
        id = currentUser.id;
      }
      if (id == null) {
        id = null;
      }
      tmp4 = userId === id;
    }
    tmp = tmp4;
  }
  if (!tmp) {
    const currentUser1 = UserStore.getCurrentUser();
    let id1;
    if (currentUser1 != null) {
      id1 = currentUser1.id;
    }
    if (id1 == null) {
      id1 = null;
    }
    obj = { userId: id1, generation: ConjureProjectStore.getSessionGeneration() };
    set.clear();
    set1.clear();
    set2.clear();
    closure_27.cancel();
  }
}
function fetchMissingProject() {
  return obj(...arguments);
}
obj = function _fetchMissingProject() {
  obj = _asyncToGenerator(async (arg0, value) => {
    let c1;
    let closure_1;
    let closure_0 = arg0;
    const tmp36 = currentSession();
    let closure_2 = tmp36;
    closure_33 = closure_0;
    await getProject(closure_0, undefined, tmp36);
    if (1 === c5) {
      let c4 = 0;
      const obj2 = closure_130_0(closure_130_3[16]);
      c1 = obj2.createFailureStatus(closure_3);
    } else if (arg0 === 1) {
      let c6 = 3;
      throw value;
    } else if (arg0 === 2) {
      c4 = 0;
      c6 = 3;
      obj = { value, done: true };
      return obj;
    } else {
      c1 = 200;
      c4 = 0;
    }
    const tmp16 = 200 === c1 || !closure_130_25(closure_2);
    let tmp19 = !tmp16;
    if (tmp19) {
      if (403 !== c1) {
        let flag;
        if (404 !== c1) {
          set.delete(closure_0);
          flag = true;
        }
        tmp19 = flag;
      }
      set2.add(closure_0);
      closure_130_26(closure_0);
      flag = false;
    }
    return tmp19;
  });
  return obj(...arguments);
};
obj = function _fetchMissingConjureProjectNow() {
  let projectLoadStatus;
  obj = _asyncToGenerator(async (projectId) => {
    let c3 = 0;
    let c4 = 0;
    return (async (arg0, value) => {
      let str;
      if (c4 === 2) {
        c4 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp4 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          return { value, done: true };
        } else {
          return { value: "JSON", done: null };
        }
      } else {
        try {
          c4 = 2;
          if (0 === c3) {
            if (arg0 === 1) {
              c4 = 3;
              throw value;
            } else if (arg0 === 2) {
              c4 = 3;
              return { value, done: true };
            } else {
              closure_2 = tmp;
              closure_1 = undefined;
              if ("loading" !== projectLoadStatus.getProjectLoadStatus(projectId)) {
                resetMissingProjectsOnUserChange();
                set2.delete(projectId);
                set.add(projectId);
                const obj5 = { type: "CONJURE_PROJECT_LOAD_STATUS", projectId, status: "loading" };
                const obj3 = DispatcherDefault;
                obj3.dispatch(obj5);
                c3 = 1;
                c4 = 1;
                const obj6 = { value: fetchMissingProject(projectId), done: false };
                return obj6;
              }
            }
          } else if (arg0 === 1) {
            c4 = 3;
            throw value;
          } else if (arg0 === 2) {
            c4 = 3;
            return { value, done: true };
          } else {
            closure_1 = value;
            obj = { type: "CONJURE_PROJECT_LOAD_STATUS", projectId, status: str };
            str = null;
            const dispatch = closure_130_1(closure_130_3[12]).dispatch;
            closure_130_1(closure_130_3[12]);
            if (closure_1) {
              str = "failed";
            }
            dispatch(obj);
          }
          c4 = 3;
          return { value: "JSON", done: null };
        } catch (tmp24) {
          c4 = 3;
          throw tmp24;
        }
      }
    })();
  });
  return obj(...arguments);
};
function drainMissingProjects() {
  return obj(...arguments);
}
obj = function _drainMissingProjects() {
  obj = _asyncToGenerator(async (arg0, value) => {
    let tmp;
    if (c8 === 2) {
      c8 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp4 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj2 = { value, done: true };
        return obj2;
      } else {
        return { value: "JSON", done: null };
      }
    } else {
      while (true) {
        let c1;
        let closure_0;
        let closure_2;
        c8 = 2;
        if (0 === c7) {
          if (arg0 === 1) {
            c8 = 3;
            throw value;
          } else if (arg0 === 2) {
            c8 = 3;
            let obj3 = { value, done: true };
            return obj3;
          } else {
            closure_4 = tmp;
            let closure_3 = tmp2;
            c1 = undefined;
            c32 = true;
            closure_0 = [];
            let closure_1 = set2;
            closure_0 = set2[Symbol.iterator]();
            if (closure_0 === undefined) {
              c32 = false;
              if (0 !== closure_0.length) {
                let failResult = closure_132_27.fail(() => {
                  for (const item10005 of closure_1_0) {
                    let addResult = set.add(item10005);
                    continue;
                  }
                  const tmp3 = closure_2_32;
                  if (!tmp3) {
                    closure_2_38();
                  }
                });
              } else {
                let succeedResult = closure_132_27.succeed();
              }
              c8 = 3;
              return { value: "JSON", done: null };
            } else {
              let c6 = 1;
              c1 = tmp12;
              let deleteResult = set2.delete(c1);
              if (!set.has(c1)) {
                let addResult = set.add(c1);
                let tmp20 = null == project.getProject(c1);
                closure_2 = tmp20;
                if (closure_2) {
                  c7 = 2;
                  c8 = 1;
                  let obj4 = { value: closure_132_35(c1), done: false };
                  return obj4;
                }
              }
              c6 = 0;
            }
          }
        } else if (1 === tmp5) {
          c6 = 0;
          closure_0.return();
          throw closure_1_5;
        } else if (arg0 === 1) {
          c8 = 3;
          throw value;
        } else if (arg0 === 2) {
          c6 = 0;
          closure_0.return();
          c8 = 3;
          obj = { value, done: true };
          return obj;
        } else {
          closure_2 = value;
        }
        let tmp21 = closure_2;
        if (tmp21) {
          let arr = closure_0.push(c1);
        }
      }
    }
  });
  return obj(...arguments);
};
obj = function _requestProjectLimit() {
  let constants;
  obj = _asyncToGenerator(async (arg0, value) => {
    let currentUser;
    let closure_0 = arg0;
    if (c5 === 2) {
      c5 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp3 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj3 = { value, done: true };
        return obj3;
      } else {
        return { value: "JSON", done: null };
      }
    } else {
      let c3;
      try {
        let max_projects;
        c5 = 2;
        if (0 === c4) {
          if (arg0 === 1) {
            c5 = 3;
            throw value;
          } else if (arg0 === 2) {
            c5 = 3;
            const obj4 = { value, done: true };
            return obj4;
          } else {
            let closure_2 = tmp;
            let closure_1 = tmp4;
            max_projects = null;
            c3 = 1;
            const HTTP = require("HTTPUtils").HTTP;
            const obj5 = { url: constants.CONJURE_PROJECT_LIMIT, rejectWithError: true };
            c4 = 2;
            c5 = 1;
            const obj6 = { value: HTTP.get(obj5), done: false };
            return obj6;
          }
        } else {
          if (1 === c4) {
            c3 = 0;
          } else if (arg0 === 1) {
            c5 = 3;
            throw value;
          } else if (arg0 === 2) {
            c3 = 0;
            c5 = 3;
            obj = { value, done: true };
            return obj;
          } else {
            max_projects = value.body.max_projects;
            c3 = 0;
          }
          let userId;
          if (userId != null) {
            userId = userId.userId;
          }
          if (userId === closure_0) {
            userId = null;
          }
          currentUser = currentUser.getCurrentUser();
          let id;
          if (currentUser != null) {
            id = currentUser.id;
          }
          if (id === closure_0) {
            const obj7 = { type: "CONJURE_PROJECT_LIMIT_FETCH_SETTLE", maxProjects: max_projects };
            const obj2 = closure_130_1(closure_130_3[12]);
            obj2.dispatch(obj7);
          }
          c5 = 3;
          return { value: "JSON", done: null };
        }
      } catch (tmp26) {
        if (0 === c3) {
          c5 = 3;
          throw tmp26;
        } else {
          c4 = 1;
        }
      }
    }
  });
  return obj(...arguments);
};
function getProject() {
  return obj(...arguments);
}
obj = function _getProject() {
  let savesCompleted;
  obj = _asyncToGenerator(async (arg0, arg1, arg2, arg3) => {
    let closure_0 = arg0;
    let aborted = arg1;
    let closure_2 = arg2;
    let closure_3 = arg3;
    let c6 = 0;
    let c7 = 0;
    return (async (arg0, value, arg2, arg3) => {
      let tmp33;
      if (c7 === 2) {
        c7 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp4 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          return { value, done: true };
        } else {
          return { value: "JSON", done: null };
        }
      } else {
        try {
          c7 = 2;
          if (0 === c6) {
            if (arg0 === 1) {
              c7 = 3;
              throw value;
            } else if (arg0 === 2) {
              c7 = 3;
              return { value, done: true };
            } else {
              let tmp24;
              closure_3 = undefined;
              body = undefined;
              const tmp35 = closure_3;
              closure_3 = startProjectRead(closure_0);
              savesCompletedAtRequest = savesCompleted.getSavesCompleted();
              const HTTP = require("HTTPUtils").HTTP;
              const request = { url: Endpoints.CONJURE_PROJECT(closure_0), query: tmp24, rejectWithError: false, signal: tmp33 };
              const get = HTTP.get;
              tmp33 = aborted;
              if (null != closure_3) {
                tmp24 = { ticket: tmp35 };
                const obj4 = { ticket: tmp35 };
              }
              c6 = 1;
              c7 = 1;
              const obj5 = { value: get(request), done: false };
              return obj5;
            }
          } else if (arg0 === 1) {
            c7 = 3;
            throw value;
          } else if (arg0 === 2) {
            c7 = 3;
            return { value, done: true };
          } else {
            body = value;
            if (null != closure_2) {
              let tmp11;
              if (!closure_133_25(closure_2)) {
                tmp11 = body;
              }
              c7 = 3;
              return { value: tmp11, done: true };
            }
            aborted = undefined;
            if (aborted != null) {
              aborted = aborted.aborted;
            }
            if (true !== aborted) {
              obj = { savesCompletedAtRequest };
              closure_133_47(closure_0, body.body, closure_3, obj);
            }
            tmp11 = body;
          }
        } catch (tmp25) {
          c7 = 3;
          throw tmp25;
        }
      }
    })();
  });
  return obj(...arguments);
};
function startProjectRead(arg0) {
  let obj1 = map1.get(arg0);
  obj = map1;
  if (obj1 == null) {
    obj1 = { started: 0, applied: 0 };
  }
  obj1.started = obj1.started + 1;
  const result = obj.set(arg0, obj1);
  return obj1.started;
}
function applyProjectRead(projectId, project, applied, arg3) {
  const value = map1.get(projectId);
  if (null != value) {
    if (applied >= value.applied) {
      value.applied = applied;
      const project1 = ConjureProjectStore.getProject(projectId);
      const obj2 = { type: "CONJURE_PROJECT_UPDATE_SUCCESS", project: project.project };
      const dispatch = DispatcherDefault.dispatch;
      DispatcherDefault;
      const merged = Object.assign(arg3);
      dispatch(obj2);
      const obj4 = ConjureProjectStore;
      if ("saved" in arg3) {
        project = project.project;
      } else {
        project = obj4.getProject(projectId);
      }
      if (null != project1) {
        if (null != project) {
          const preview_application_id = project1.preview_application_id;
          if (null != preview_application_id) {
            let guild_id = project1.preview_guild_id;
            if (guild_id == null) {
              guild_id = project1.guild_id;
            }
            let guild_id2 = project.preview_guild_id;
            if (guild_id2 == null) {
              guild_id2 = project.guild_id;
            }
            const tmp2 = preview_application_id === project.preview_application_id && guild_id === guild_id2;
            if (!tmp2) {
              releaseConjurePreviewFrameDefault(preview_application_id);
            }
          }
        }
      }
      obj = { bot_permissions_changed: null, integration_installed: null, preview_ready: null, has_activity: null, owner_authorization_revoked: null, test_app_authorization_missing: true === project.test_app_authorization_missing, preview_app_channels: null, approvable_bot_permissions: null, pending_bot_permissions: null, approved_bot_permissions: null, removed_bot_permissions: null, cover_image: null, preview_cover_image: null };
      ({ bot_permissions_changed: obj.bot_permissions_changed, integration_installed: obj.integration_installed, preview_ready: obj.preview_ready, has_activity: obj.has_activity, owner_authorization_revoked: obj.owner_authorization_revoked } = project);
      ({ preview_app_channels: obj.preview_app_channels, approvable_bot_permissions: obj.approvable_bot_permissions, pending_bot_permissions: obj.pending_bot_permissions, approved_bot_permissions: obj.approved_bot_permissions, removed_bot_permissions: obj.removed_bot_permissions, cover_image: obj.cover_image, preview_cover_image: obj.preview_cover_image } = project);
      const obj3 = { type: "CONJURE_PROJECT_INTEGRATION_STATUS_UPDATE", projectId, integrationStatus: obj, staleBotPermissions: "clearTimeout" };
      const tmp9Result = DispatcherDefault;
      tmp9Result.dispatch(obj3);
    }
  }
}
function applyProjectChange(arg0, arg1) {
  let obj1 = map1.get(arg0);
  obj = map1;
  const tmp = applyProjectRead;
  if (obj1 == null) {
    obj1 = { started: 0, applied: 0 };
  }
  obj1.started = obj1.started + 1;
  const result = obj.set(arg0, obj1);
  tmp(arg0, arg1, obj1.started, { saved: true });
}
obj = function _createProject() {
  obj = _asyncToGenerator(async (arg0) => {
    let c3;
    let c4;
    let closure_2;
    let closure_0 = arg0;
    closure_0 = await postProject(closure_0);
    const ws_ticket = closure_0.ws_ticket;
    const remix_preview = closure_0.remix_preview;
    const project = closure_130_6(closure_0, closure_130_4);
    const obj7 = { type: "CONJURE_PROJECT_CREATE_SUCCESS", project };
    const obj6 = closure_130_1(closure_130_3[12]);
    obj6.dispatch(obj7);
    return project.id;
  });
  return obj(...arguments);
};
obj = function _createRemix() {
  obj = _asyncToGenerator(async (value) => {
    let closure_2;
    let c3 = 0;
    let c4 = 0;
    return (async (arg0) => {
      value = await postProject(value);
      const ws_ticket = value.ws_ticket;
      const remix_preview = value.remix_preview;
      const remix_accepted = value.remix_accepted;
      project = closure_130_6(value, closure_130_5);
      const obj7 = { type: "CONJURE_PROJECT_CREATE_SUCCESS", project };
      const obj6 = closure_130_1(closure_130_3[12]);
      obj6.dispatch(obj7);
      return value;
    })();
  });
  return obj(...arguments);
};
function postProject() {
  return obj(...arguments);
}
obj = function _postProject() {
  let constants;
  obj = _asyncToGenerator(async (arg0) => {
    let flags = arg0;
    let c6 = 0;
    let c7 = 0;
    let c5 = 0;
    return (async function(arg0, value) {
      let obj6;
      if (c7 === 2) {
        c7 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp3 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          return { value, done: true };
        } else {
          return { value: "JSON", done: null };
        }
      } else {
        try {
          let body;
          c7 = 2;
          if (0 === c6) {
            if (arg0 === 1) {
              c7 = 3;
              throw value;
            } else if (arg0 === 2) {
              c7 = 3;
              return { value, done: true };
            } else {
              closure_3 = tmp;
              closure_2 = tmp4;
              body = undefined;
              c5 = 1;
              const HTTP = require("HTTPUtils").HTTP;
              const request = { url: constants.CONJURE_PROJECTS, body: obj6, rejectWithError: false };
              const post = HTTP.post;
              obj6 = { flags: flags2 };
              const merged = Object.assign(flags);
              flags = flags.flags;
              flags2 = flags;
              if (flags == null) {
                flags2 = require("ConjureProjectTypes").ConjureProjectFlags.GUILD_COLLABORATION | require("ConjureProjectTypes").ConjureProjectFlags.PUBLIC;
              }
              c6 = 2;
              c7 = 1;
              const obj7 = { value: post(request), done: false };
              return obj7;
            }
          } else if (1 === c6) {
            c5 = 0;
            flags2 = closure_4;
            const ConjureCreateError = closure_131_0(closure_131_3[16]).ConjureCreateError;
            const obj4 = closure_131_0(closure_131_3[16]);
            const result = obj4.classifyCreateFailure(flags2);
            const self = this;
            const self2 = this;
            const obj5 = closure_131_0(closure_131_3[16]);
            const conjureCreateError = new ConjureCreateError(result, obj5.createFailureStatus(flags2));
            throw conjureCreateError;
          } else if (arg0 === 1) {
            c7 = 3;
            throw value;
          } else if (arg0 === 2) {
            c5 = 0;
            c7 = 3;
            return { value, done: true };
          } else {
            body = value.body;
            if (null != body.ws_ticket) {
              obj = closure_131_0(closure_131_3[19]);
              const result1 = obj.rememberCreatedProjectTicket(body.id, body.ws_ticket);
            }
            c5 = 0;
            c7 = 3;
            return { value: body, done: true };
          }
        } catch (tmp36) {
          closure_4 = tmp36;
          if (0 === c5) {
            c7 = 3;
            throw tmp36;
          } else {
            c6 = 1;
          }
        }
      }
    })();
  });
  return obj(...arguments);
};
obj = function _patchProject() {
  obj = _asyncToGenerator(async (value, body) => {
    let closure_2;
    let closure_3;
    let c4 = 0;
    let c5 = 0;
    return (async (arg0, value) => {
      const HTTP = require("HTTPUtils").HTTP;
      const request = { url: Endpoints.CONJURE_PROJECT(value), body, rejectWithError: false };
      const patch = HTTP.patch;
      value = await patch(request);
      const obj6 = { type: "CONJURE_PROJECT_UPDATE_SUCCESS", project: value.body, saved: true };
      obj = closure_131_1(closure_131_3[12]);
      obj.dispatch(obj6);
      return value;
    })();
  });
  return obj(...arguments);
};
function fetchConjureApplication() {
  return obj(...arguments);
}
obj = function _fetchConjureApplication() {
  obj = _asyncToGenerator(async (arg0, value) => {
    let obj4;
    let closure_0 = arg0;
    if (c4 === 2) {
      c4 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp3 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj2 = { value, done: true };
        return obj2;
      } else {
        return { value: "JSON", done: null };
      }
    } else {
      try {
        let bot;
        c4 = 2;
        if (0 === c3) {
          if (arg0 === 1) {
            c4 = 3;
            throw value;
          } else if (arg0 === 2) {
            c4 = 3;
            const obj3 = { value, done: true };
            return obj3;
          } else {
            let closure_2 = tmp4;
            let closure_1 = tmp;
            bot = undefined;
            c3 = 1;
            c4 = 1;
            const obj5 = { value: obj4.fetchApplication(closure_0), done: false };
            obj4 = require("ApplicationActionCreators");
            return obj5;
          }
        } else if (arg0 === 1) {
          c4 = 3;
          throw value;
        } else if (arg0 === 2) {
          c4 = 3;
          const obj6 = { value, done: true };
          return obj6;
        } else {
          bot = value.bot;
          if (null != bot) {
            const obj7 = { type: "USER_UPDATE", user: bot };
            obj = closure_130_1(closure_130_3[12]);
            obj.dispatch(obj7);
          }
          c4 = 3;
          return { value: "JSON", done: null };
        }
      } catch (tmp17) {
        c4 = 3;
        throw tmp17;
      }
    }
  });
  return obj(...arguments);
};
function refreshPreviewWidgetBranding() {
  return obj(...arguments);
}
obj = function _refreshPreviewWidgetBranding() {
  let config;
  obj = _asyncToGenerator(async (arg0, value) => {
    let closure_0 = arg0;
    if (c2 === 2) {
      c2 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp3 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj4 = { value, done: true };
        return obj4;
      } else {
        return { value: "JSON", done: null };
      }
    } else {
      try {
        c2 = 2;
        if (0 === c3) {
          if (arg0 === 1) {
            c2 = 3;
            throw value;
          } else if (arg0 === 2) {
            c2 = 3;
            const obj5 = { value, done: true };
            return obj5;
          } else {
            const tmp20 = closure_0;
            if (null != config.getConfig(closure_0)) {
              let items2;
              currentUser = currentUser.getCurrentUser();
              let id;
              if (currentUser != null) {
                id = currentUser.id;
              }
              let closure_1 = 0;
              const items = [];
              const obj2 = require("ApplicationWidgetConfigActions");
              items[0] = obj2.fetchWidgetConfigs(tmp20, { force: true });
              closure_1 = closure_1 + 1;
              const tmp10 = dependencyMap;
              if (null != id) {
                const items1 = [];
                const obj3 = require("UserApplicationIdentityActionCreators");
                items1[0] = obj3.fetchUserApplicationIdentitiesWithProfiles(id);
                items2 = items1;
              } else {
                items2 = [];
              }
              closure_1 = HermesBuiltin.arraySpread(items, items2, closure_1);
              c3 = 1;
              c2 = 1;
              const obj6 = { value: allSettled(items), done: false };
              return obj6;
            }
          }
        } else if (arg0 === 1) {
          c2 = 3;
          throw value;
        } else if (arg0 === 2) {
          c2 = 3;
          obj = { value, done: true };
          return obj;
        }
        c2 = 3;
        return { value: "JSON", done: null };
      } catch (tmp16) {
        c2 = 3;
        throw tmp16;
      }
    }
  });
  return obj(...arguments);
};
obj = function _refreshPreviewApplication() {
  obj = _asyncToGenerator(async (arg0, value) => {
    let closure_0 = arg0;
    if (c1 === 2) {
      c1 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp2 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj2 = { value, done: true };
        return obj2;
      } else {
        return { value: "JSON", done: null };
      }
    } else {
      try {
        c1 = 2;
        if (0 === c2) {
          if (arg0 === 1) {
            c1 = 3;
            throw value;
          } else if (arg0 === 2) {
            c1 = 3;
            const obj3 = { value, done: true };
            return obj3;
          } else {
            project = project.getProject(closure_0);
            let prop;
            if (project != null) {
              prop = project.preview_application_id;
            }
            if (null != prop) {
              const items = [fetchConjureApplication(prop), refreshPreviewWidgetBranding(prop)];
              c2 = 1;
              c1 = 1;
              const obj4 = { value: all(items), done: false };
              return obj4;
            }
          }
        } else if (arg0 === 1) {
          c1 = 3;
          throw value;
        } else if (arg0 === 2) {
          c1 = 3;
          obj = { value, done: true };
          return obj;
        }
        c1 = 3;
        return { value: "JSON", done: null };
      } catch (tmp8) {
        c1 = 3;
        throw tmp8;
      }
    }
  });
  return obj(...arguments);
};
function updateProjectSettings() {
  return obj(...arguments);
}
obj = function _updateProjectSettings() {
  let project;
  obj = _asyncToGenerator(async (arg0, arg1) => {
    let closure_2;
    let closure_0 = arg0;
    const user = arg1;
    let c4 = 0;
    let c5 = 0;
    return (async (arg0, value) => {
      function patchProject() {
        return closure_1_53(...arguments);
      }
      const project2 = project.getProject(closure_0);
      value = await patchProject(closure_0, user);
      let isProjectPublicResult = null != user.flags;
      if (isProjectPublicResult) {
        obj = closure_131_0(closure_131_3[24]);
        isProjectPublicResult = obj.isProjectPublic(value.body);
      }
      if (isProjectPublicResult) {
        let tmp14 = null == project2;
        if (!tmp14) {
          const obj2 = closure_131_0(closure_131_3[24]);
          tmp14 = !obj2.isProjectPublic(project2);
        }
        isProjectPublicResult = tmp14;
      }
      let ok = value.ok;
      if (ok) {
        ok = c4 || true === user.share_links_enabled;
        const tmp23 = c4 || true === user.share_links_enabled;
      }
      if (ok) {
        const obj3 = closure_131_0(closure_131_3[28]);
        obj3.prepareShareDemo(closure_0);
      }
      const preview_application_id = value.body.preview_application_id;
      closure_131_66(project2, value.body);
      let tmp39 = null == preview_application_id;
      if (!tmp39) {
        tmp39 = null == user.name && null == user.icon && null == user.description && !("cover_image" in user);
        const tmp42 = null == user.name && null == user.icon && null == user.description && !("cover_image" in user);
      }
      if (!tmp39) {
        const promise = closure_131_54(preview_application_id);
        promise.catch(() => {

        });
        const tmp55 = null == user.name && null == user.icon;
        if (!tmp55) {
          const obj4 = closure_131_0(closure_131_3[29]);
          obj4.ignoreErrors(closure_131_56(preview_application_id));
        }
      }
      if ("cover_image" in user) {
        const obj5 = closure_131_0(closure_131_3[29]);
        obj5.ignoreErrors(closure_131_43(closure_0, undefined, closure_131_24()));
      }
      return value;
    })();
  });
  return obj(...arguments);
};
obj = function _setConjureProjectServer() {
  obj = _asyncToGenerator(async (arg0, value) => {
    let closure_1;
    let closure_0 = arg0;
    if (c5 === 2) {
      c5 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp4 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj2 = { value, done: true };
        return obj2;
      } else {
        return { value: "JSON", done: null };
      }
    } else {
      try {
        let preview_guild_id;
        c5 = 2;
        if (0 === c4) {
          if (arg0 === 1) {
            c5 = 3;
            throw value;
          } else if (arg0 === 2) {
            c5 = 3;
            const obj3 = { value, done: true };
            return obj3;
          } else {
            let closure_3 = tmp;
            let closure_2 = tmp2;
            preview_guild_id = undefined;
            const obj4 = { guild_id: preview_guild_id, preview_guild_id };
            c4 = 1;
            c5 = 1;
            const obj5 = { value: updateProjectSettings(closure_0, obj4), done: false };
            return obj5;
          }
        } else if (arg0 === 1) {
          c5 = 3;
          throw value;
        } else if (arg0 === 2) {
          c5 = 3;
          obj = { value, done: true };
          return obj;
        } else {
          preview_guild_id = closure_131_45.get(closure_0);
          if (null != preview_guild_id) {
            preview_guild_id.applied = closure_131_46(closure_0);
          }
          closure_131_71(closure_0);
          c5 = 3;
          return { value: "JSON", done: null };
        }
      } catch (tmp25) {
        c5 = 3;
        throw tmp25;
      }
    }
  });
  return obj(...arguments);
};
obj = function _fetchApplicationChannels() {
  obj = _asyncToGenerator(async (arg0, value) => {
    let closure_0 = arg0;
    if (c1 === 2) {
      c1 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp2 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj2 = { value, done: true };
        return obj2;
      } else {
        return { value: "JSON", done: null };
      }
    } else {
      let c3;
      try {
        c1 = 2;
        if (0 === c2) {
          if (arg0 === 1) {
            c1 = 3;
            throw value;
          } else if (arg0 === 2) {
            c1 = 3;
            const obj3 = { value, done: true };
            return obj3;
          } else {
            c3 = 1;
            const HTTP = require("HTTPUtils").HTTP;
            const obj4 = { url: Endpoints.CONJURE_APPLICATION_CHANNELS(closure_0), rejectWithError: true };
            const get = HTTP.get;
            c2 = 2;
            c1 = 1;
            const obj5 = { value: get(obj4), done: false };
            return obj5;
          }
        } else if (1 === tmp3) {
          c3 = 0;
          c1 = 3;
          const obj6 = { value: [], done: true };
          return obj6;
        } else if (arg0 === 1) {
          c1 = 3;
          throw value;
        } else if (arg0 === 2) {
          c3 = 0;
          c1 = 3;
          const obj7 = { value, done: true };
          return obj7;
        } else {
          c3 = 0;
          c1 = 3;
          obj = { value: value.body, done: true };
          return obj;
        }
      } catch (tmp8) {
        if (0 === c3) {
          c1 = 3;
          throw tmp8;
        } else {
          c2 = 1;
        }
      }
    }
  });
  return obj(...arguments);
};
function deleteProject() {
  return obj(...arguments);
}
obj = function _deleteProject() {
  obj = _asyncToGenerator(async (projectId) => {
    let c5 = 0;
    let c6 = 0;
    let c4 = 0;
    return (async (arg0, value) => {
      if (c6 === 2) {
        c6 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp3 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          return { value, done: true };
        } else {
          return { value: "JSON", done: null };
        }
      } else {
        try {
          c6 = 2;
          if (0 === c5) {
            if (arg0 === 1) {
              c6 = 3;
              throw value;
            } else if (arg0 === 2) {
              c6 = 3;
              return { value, done: true };
            } else {
              value = undefined;
              closure_2 = undefined;
              const obj4 = { type: "CONJURE_PROJECT_DELETE_START", projectId };
              const obj10 = DispatcherDefault;
              obj10.dispatch(obj4);
              c4 = 1;
              const HTTP = require("HTTPUtils").HTTP;
              const del = HTTP.del;
              c5 = 2;
              c6 = 1;
              const obj6 = { url: Endpoints.CONJURE_PROJECT(projectId), rejectWithError: false };
              const obj7 = { value: del(obj6), done: false };
              return obj7;
            }
          } else if (1 === c5) {
            c4 = 0;
            const obj8 = { type: "CONJURE_PROJECT_DELETE_FAIL", projectId };
            const obj5 = closure_130_1(closure_130_3[12]);
            obj5.dispatch(obj8);
            throw closure_3;
          } else if (arg0 === 1) {
            c6 = 3;
            throw value;
          } else if (arg0 === 2) {
            c4 = 0;
            c6 = 3;
            return { value, done: true };
          } else {
            c4 = 0;
            closure_2 = closure_130_45.get(projectId);
            if (null != closure_2) {
              closure_2.applied = closure_130_46(projectId);
            }
            const obj11 = { type: "CONJURE_PROJECT_DELETE_SUCCESS", projectId };
            obj = closure_130_1(closure_130_3[12]);
            obj.dispatch(obj11);
            closure_130_12(projectId);
            c6 = 3;
            return { value, done: true };
          }
        } catch (tmp28) {
          closure_3 = tmp28;
          if (0 === c4) {
            c6 = 3;
            throw tmp28;
          } else {
            c5 = 1;
          }
        }
      }
    })();
  });
  return obj(...arguments);
};
obj = function _makeConjureProjectPersonal() {
  obj = _asyncToGenerator(async (arg0, value) => {
    let closure_0 = arg0;
    if (c4 === 2) {
      c4 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp2 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj2 = { value, done: true };
        return obj2;
      } else {
        return { value: "JSON", done: null };
      }
    } else {
      try {
        let closure_2;
        let closure_1;
        c4 = 2;
        if (0 === c3) {
          if (arg0 === 1) {
            c4 = 3;
            throw value;
          } else if (arg0 === 2) {
            c4 = 3;
            const obj3 = { value, done: true };
            return obj3;
          } else {
            closure_2 = applyProjectChange;
            closure_1 = closure_0;
            const HTTP = require("HTTPUtils").HTTP;
            const obj4 = { url: "" + Endpoints.CONJURE_PROJECT(closure_0) + "/server", rejectWithError: true };
            const del = HTTP.del;
            const _HermesInternal = HermesInternal;
            c3 = 1;
            c4 = 1;
            const obj5 = { value: del(obj4), done: false };
            return obj5;
          }
        } else if (arg0 === 1) {
          c4 = 3;
          throw value;
        } else if (arg0 === 2) {
          c4 = 3;
          obj = { value, done: true };
          return obj;
        } else {
          closure_2(closure_1, value.body);
          c4 = 3;
          return { value: "JSON", done: null };
        }
      } catch (tmp7) {
        c4 = 3;
        throw tmp7;
      }
    }
  });
  return obj(...arguments);
};
function releaseReplacedPreviewFrame(preview_application_id, preview_guild_id) {
  if (null != preview_application_id) {
    if (null != preview_guild_id) {
      preview_application_id = preview_application_id.preview_application_id;
      if (null != preview_application_id) {
        let guild_id = preview_application_id.preview_guild_id;
        if (guild_id == null) {
          guild_id = preview_application_id.guild_id;
        }
        let guild_id2 = preview_guild_id.preview_guild_id;
        if (guild_id2 == null) {
          guild_id2 = preview_guild_id.guild_id;
        }
        const tmp2 = preview_application_id === preview_guild_id.preview_application_id && guild_id === guild_id2;
        if (!tmp2) {
          releaseConjurePreviewFrameDefault(preview_application_id);
        }
      }
    }
  }
}
obj = function _grantConjureDiscordAccess() {
  obj = _asyncToGenerator(async (arg0, value) => {
    let closure_0 = arg0;
    if (c4 === 2) {
      c4 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp2 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj2 = { value, done: true };
        return obj2;
      } else {
        return { value: "JSON", done: null };
      }
    } else {
      try {
        let closure_2;
        let closure_1;
        c4 = 2;
        if (0 === c3) {
          if (arg0 === 1) {
            c4 = 3;
            throw value;
          } else if (arg0 === 2) {
            c4 = 3;
            const obj3 = { value, done: true };
            return obj3;
          } else {
            closure_2 = applyProjectChange;
            closure_1 = closure_0;
            const HTTP = require("HTTPUtils").HTTP;
            const obj4 = { url: "" + Endpoints.CONJURE_PROJECT(closure_0) + "/discord-mcp-access", rejectWithError: true };
            const put = HTTP.put;
            const _HermesInternal = HermesInternal;
            c3 = 1;
            c4 = 1;
            const obj5 = { value: put(obj4), done: false };
            return obj5;
          }
        } else if (arg0 === 1) {
          c4 = 3;
          throw value;
        } else if (arg0 === 2) {
          c4 = 3;
          obj = { value, done: true };
          return obj;
        } else {
          closure_2(closure_1, value.body);
          c4 = 3;
          return { value: "JSON", done: null };
        }
      } catch (tmp7) {
        c4 = 3;
        throw tmp7;
      }
    }
  });
  return obj(...arguments);
};
obj = function _installConjureProjectForCollaborator() {
  obj = _asyncToGenerator(async (arg0, value) => {
    let closure_0 = arg0;
    if (c4 === 2) {
      c4 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp2 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj2 = { value, done: true };
        return obj2;
      } else {
        return { value: "JSON", done: null };
      }
    } else {
      try {
        let closure_2;
        let closure_1;
        c4 = 2;
        if (0 === c3) {
          if (arg0 === 1) {
            c4 = 3;
            throw value;
          } else if (arg0 === 2) {
            c4 = 3;
            const obj3 = { value, done: true };
            return obj3;
          } else {
            closure_2 = applyProjectChange;
            closure_1 = closure_0;
            const HTTP = require("HTTPUtils").HTTP;
            const obj4 = { url: "" + Endpoints.CONJURE_PROJECT(closure_0) + "/collaborator-install", rejectWithError: true };
            const put = HTTP.put;
            const _HermesInternal = HermesInternal;
            c3 = 1;
            c4 = 1;
            const obj5 = { value: put(obj4), done: false };
            return obj5;
          }
        } else if (arg0 === 1) {
          c4 = 3;
          throw value;
        } else if (arg0 === 2) {
          c4 = 3;
          obj = { value, done: true };
          return obj;
        } else {
          closure_2(closure_1, value.body);
          c4 = 3;
          return { value: "JSON", done: null };
        }
      } catch (tmp7) {
        c4 = 3;
        throw tmp7;
      }
    }
  });
  return obj(...arguments);
};
function updateConjureBotPermissions() {
  return obj(...arguments);
}
obj = function _updateConjureBotPermissions() {
  obj = _asyncToGenerator(async (arg0, arg1) => {
    let c6;
    let c7;
    let c8;
    let obj4;
    let prop;
    let str4;
    let closure_0 = arg0;
    let closure_1 = arg1;
    const deserialize3 = BigFlagUtilsAll.deserialize;
    integrationStatus = integrationStatus.getIntegrationStatus(closure_0);
    const tmp40 = closure_0;
    if (integrationStatus != null) {
      prop = integrationStatus.approved_bot_permissions;
    }
    let c2 = prop;
    if (prop == null) {
      c2 = "0";
    }
    const deserialize3Result = deserialize3(c2);
    const allow = tmp41.allow;
    let c3 = allow;
    const deserialize = BigFlagUtilsAll.deserialize;
    const tmp42Result = BigFlagUtilsAll;
    if (allow == null) {
      c3 = "0";
    }
    const deserializeResult = deserialize(c3);
    const deny = tmp41.deny;
    let c4 = deny;
    const deserialize2 = BigFlagUtilsAll.deserialize;
    const tmp42Result4 = BigFlagUtilsAll;
    if (deny == null) {
      c4 = "0";
    }
    const deserialize2Result = deserialize2(c4);
    const HTTP = require("HTTPUtils").HTTP;
    const request = { url: Endpoints.CONJURE_PROJECT(tmp40), body: obj4, rejectWithError: true };
    const patch = HTTP.patch;
    obj4 = { approved_bot_permissions: str4.toString() };
    const remove = BigFlagUtilsAll.remove;
    const tmp42Result5 = BigFlagUtilsAll;
    const tmp42Result6 = BigFlagUtilsAll;
    str4 = remove(tmp42Result6.add(deserialize3Result, deserializeResult), deserialize2Result);
    await patch(request);
    let closure_2 = closure_134_45.get(closure_0);
    if (null != closure_2) {
      closure_2.applied = closure_134_46(closure_0);
    }
    closure_134_13(closure_0, closure_1);
    await closure_134_43(closure_0);
    return arg1.body;
  });
  return obj(...arguments);
};
function refreshConjureInstallState(id) {
  let projectId;
  _require = id;
  const project = ConjureProjectStore.getProject(id);
  if (null != project) {
    const promise = getProject(id);
    promise.catch((error) => {
      obj = { projectId, err: error };
      return logger.warn("project refresh failed", obj);
    });
    const fetchProfile = require("UserActionCreators").fetchProfile;
    require("UserActionCreators");
    obj = require("conjureAppInServer");
    const profile = fetchProfile(obj.conjureProductionBotUserId(project), { withMutualGuilds: true });
    profile.catch((error) => {
      obj = { projectId, err: error };
      return logger.warn("bot server list refresh failed", obj);
    });
  }
}
let closure_4 = ["ws_ticket", "remix_preview"];
let closure_5 = ["ws_ticket", "remix_preview", "remix_accepted"];
({ clearConjureTurnedOffBotPermissions: closure_12, recordConjureBotPermissionsChange: map1 } = ConjureTurnedOffBotPermissionsStore);
const Endpoints = Constants.Endpoints;
const ReadStateTypes = ReadStateConstants.ReadStateTypes;
const logger = new logger_Logger.Logger("ConjureActionCreators");
let tmp4 = new BackoffDefault(30000, 300000);
let closure_27 = tmp4;
let set = new Set();
const set1 = new Set();
const set2 = new Set();
let c32 = false;
let c33 = null;
obj = null;
const map = new Map();
map1 = new Map();
let result = size.fileFinishedImporting("modules/conjure/projects/ConjureActionCreators.tsx");

export function applyPublishedPreview(projectId, project) {
  let botPermissionsChanged;
  let flag;
  let flag2;
  let hasActivity;
  let integrationInstalled;
  project = project.project;
  ({ hasActivity, integrationInstalled, botPermissionsChanged } = project);
  const project1 = ConjureProjectStore.getProject(projectId);
  let tmp2 = project;
  obj = ConjureProjectStore;
  if (null != project1) {
    const obj5 = {};
    const merged = Object.assign(project);
    ({ name: obj2.name, flags: obj2.flags, collaborator_role_ids: obj2.collaborator_role_ids, install_scope: obj2.install_scope, guild_id: obj2.guild_id } = project1);
    tmp2 = obj5;
  }
  const obj3 = DispatcherDefault;
  obj3.dispatch({ type: "CONJURE_PROJECT_UPDATE_SUCCESS", project: tmp2 });
  const value = map1.get(projectId);
  if (null != value) {
    let value2 = obj4.get(projectId);
    if (value2 == null) {
      value2 = { started: 0, applied: 0 };
    }
    value2.started = value2.started + 1;
    const result = obj4.set(projectId, value2);
    value.applied = value2.started;
  }
  if (null != project1) {
    if (null != tmp2) {
      const preview_application_id = project1.preview_application_id;
      if (null != preview_application_id) {
        let guild_id = project1.preview_guild_id;
        if (guild_id == null) {
          guild_id = project1.guild_id;
        }
        let guild_id2 = tmp2.preview_guild_id;
        if (guild_id2 == null) {
          guild_id2 = tmp2.guild_id;
        }
        const tmp11 = preview_application_id === tmp2.preview_application_id && guild_id === guild_id2;
        if (!tmp11) {
          releaseConjurePreviewFrameDefault(preview_application_id);
        }
      }
    }
  }
  let integrationStatus = obj.getIntegrationStatus(projectId);
  if (integrationStatus == null) {
    integrationStatus = ConjureLastIntegrationStatusStore.getIntegrationStatus(projectId);
  }
  const obj6 = { owner_authorization_revoked: flag, test_app_authorization_missing: flag2, preview_ready: true, has_activity: hasActivity, integration_installed: integrationInstalled, bot_permissions_changed: botPermissionsChanged };
  const merged1 = Object.assign(integrationStatus);
  flag = undefined;
  if (integrationStatus != null) {
    flag = integrationStatus.owner_authorization_revoked;
  }
  if (flag == null) {
    flag = false;
  }
  flag2 = undefined;
  if (integrationStatus != null) {
    flag2 = integrationStatus.test_app_authorization_missing;
  }
  if (flag2 == null) {
    flag2 = false;
  }
  const obj7 = { type: "CONJURE_PROJECT_INTEGRATION_STATUS_UPDATE", projectId, integrationStatus: obj6, staleBotPermissions: true };
  const tmp6Result = DispatcherDefault;
  tmp6Result.dispatch(obj7);
}
export { listMyProjects };
export function listGuildProjects() {
  return obj(...arguments);
}
export function refetchProjectsAfterReconnect() {
  let result = ConjureProjectStore.isReconnectListPending();
  obj = ConjureProjectStore;
  if (result) {
    result = "loading" !== obj.getOwnedProjectsFetchState();
  }
  if (result) {
    listMyProjects();
  }
}
export { currentSession };
export { isCurrentSession };
export function isConjureProjectUnavailable(projectId) {
  const hasItem = set1.has(projectId) && null == ConjureProjectStore.getProject(projectId);
  return hasItem;
}
export function isConjureProjectReadDone(arg0) {
  const hasItem = set.has(arg0) && c33 !== arg0;
  return hasItem;
}
export function loadMissingConjureProjects(items) {
  resetMissingProjectsOnUserChange();
  const iter = items[Symbol.iterator]();
  const nextResult = iter.next();
  while (iter !== undefined) {
    let tmp3 = nextResult;
    obj = set;
    let hasItem = set.has(nextResult);
    if (hasItem) {
      hasItem = !set1.has(tmp3);
    }
    if (hasItem) {
      hasItem = c33 !== tmp3;
    }
    if (hasItem) {
      hasItem = null == ConjureProjectStore.getProject(tmp3);
    }
    if (hasItem) {
      let deleteResult = obj.delete(tmp3);
    }
    if (!obj.has(tmp3)) {
      let addResult = set2.add(tmp3);
    }
    continue;
  }
  const pending = c32 || closure_27.pending;
  if (!pending) {
    drainMissingProjects();
  }
}
export function fetchMissingConjureProjectNow() {
  return obj(...arguments);
}
export function fetchProjectLimit() {
  function requestProjectLimit() {
    return obj(...arguments);
  }
  const currentUser = UserStore.getCurrentUser();
  let id;
  if (currentUser != null) {
    id = currentUser.id;
  }
  if (id == null) {
    id = null;
  }
  if (null != id) {
    if (!ConjureProjectStore.hasFetchedProjectLimit()) {
      let userId;
      if (obj != null) {
        userId = obj.userId;
      }
      if (userId === id) {
        return obj.settled;
      } else {
        const tmp5 = requestProjectLimit(id);
        obj = { userId: id, settled: tmp5 };
        return tmp5;
      }
    }
  }
  return Promise.resolve();
}
export function prefetchProject(projectId) {
  obj = conjureProjectSockets;
  if (null == obj.getConjureSocket(projectId)) {
    const tmpResult = ConjureWorkerTickets;
    tmpResult.prefetchWorkerTicket(projectId);
  }
  const currentUser = UserStore.getCurrentUser();
  let id;
  if (currentUser != null) {
    id = currentUser.id;
  }
  if (id == null) {
    id = null;
  }
  const obj2 = { userId: id, generation: ConjureProjectStore.getSessionGeneration() };
  const promise = getProject(projectId, undefined, obj2);
  promise.catch(() => {

  });
  const obj3 = { read: promise, at: Date.now(), session: obj2 };
  const result = map.set(projectId, obj3);
  const tmpResult2 = prefetchConjurePreviewFrame;
  const result1 = tmpResult2.prefetchConjurePreviewFrame(projectId);
}
export function takePrefetchedRead(arg0) {
  const value = map.get(arg0);
  map.delete(arg0);
  let read = null;
  if (null != value) {
    const session = value.session;
    let tmp5 = session.generation === ConjureProjectStore.getSessionGeneration();
    if (tmp5) {
      const userId = session.userId;
      const currentUser = UserStore.getCurrentUser();
      let id;
      if (currentUser != null) {
        id = currentUser.id;
      }
      if (id == null) {
        id = null;
      }
      tmp5 = userId === id;
    }
    read = null;
    if (tmp5) {
      const _Date = Date;
      read = null;
      if (Date.now() - value.at < 5000) {
        read = value.read;
      }
    }
  }
  return read;
}
export { getProject };
export function createProject() {
  return obj(...arguments);
}
export function createRemix() {
  return obj(...arguments);
}
export function applyRemixPreview(id, remix_preview) {
  let str;
  obj = DispatcherDefault;
  const obj2 = { type: "APPLICATION_FETCH_SUCCESS", application: remix_preview.application, isHydrated: true };
  obj.dispatch(obj2);
  if (null != remix_preview.proxy_ticket) {
    const proxy_ticket = remix_preview.proxy_ticket;
    const rememberProxyTicket = createProxyTicket.rememberProxyTicket;
    id = remix_preview.application.id;
    rememberProxyTicket(proxy_ticket, id, conjurePreviewSurface.CONJURE_UNKNOWN_CHANNEL, EmbeddedSurfaceType.EmbeddedSurfaceType.APP_CHANNEL);
  }
  const obj4 = { type: "CONJURE_PROJECT_INTEGRATION_STATUS_UPDATE", projectId: id, integrationStatus: { preview_ready: true, has_activity: remix_preview.has_activity, preview_app_channels: remix_preview.preview_app_channels, integration_installed: false, bot_permissions_changed: false, owner_authorization_revoked: false }, staleBotPermissions: "clearTimeout" };
  const tmpResult = DispatcherDefault;
  tmpResult.dispatch(obj4);
  const obj5 = { type: "CONJURE_PROJECT_PUBLISH_STATUS_UPDATE", projectId: id, publishState: "not_live", surface: str, previewAppChannels: remix_preview.preview_app_channels };
  str = null;
  const dispatch = DispatcherDefault.dispatch;
  DispatcherDefault;
  if (remix_preview.has_activity) {
    str = "activity";
  }
  dispatch(obj5);
}
export { fetchConjureApplication };
export function refreshPreviewApplication() {
  return obj(...arguments);
}
export { updateProjectSettings };
export function setConjureProjectServer() {
  return obj(...arguments);
}
export function fetchApplicationChannels() {
  return obj(...arguments);
}
export { deleteProject };
export function deleteProjectInBackground(id, arg1) {
  const promise = deleteProject(id);
  promise.then(() => {

  }, arg1);
}
export function makeConjureProjectPersonal() {
  return obj(...arguments);
}
export function grantConjureDiscordAccess() {
  return obj(...arguments);
}
export function installConjureProjectForCollaborator() {
  return obj(...arguments);
}
export function approveConjureBotPermissions(id, c4) {
  const project = ConjureProjectStore.getProject(id);
  let guild_id;
  if (project != null) {
    guild_id = project.guild_id;
  }
  let guild = null;
  if (null != guild_id) {
    guild = GuildStore.getGuild(project.guild_id);
  }
  if (null != project) {
    if (null != guild) {
      let rejectResult;
      obj = conjureAppInServer;
      const result = obj.conjureChangeableBotPermissions(project, guild, c4);
      if (null == result) {
        const _Error = Error;
        const self = this;
        const self2 = this;
        const error = new Error("The user can allow none of these permissions");
        rejectResult = reject(error);
      } else {
        const obj2 = { allow: result };
        rejectResult = updateConjureBotPermissions(id, obj2);
      }
      return rejectResult;
    }
  }
  const obj3 = { allow: c4 };
  return updateConjureBotPermissions(id, obj3);
}
export { updateConjureBotPermissions };
export { refreshConjureInstallState };
export function setSelectedProjectForGuild(guildId, projectId) {
  obj = DispatcherDefault;
  const obj2 = { type: "CONJURE_PROJECT_SELECT", guildId, projectId };
  obj.dispatch(obj2);
}
export function selectGlobalChatProject(projectId) {
  obj = DispatcherDefault;
  const obj2 = { type: "CONJURE_PROJECT_GLOBAL_SELECT", projectId };
  obj.dispatch(obj2);
}
export function clearGlobalChatProject(projectId) {
  obj = DispatcherDefault;
  const obj2 = { type: "CONJURE_PROJECT_GLOBAL_CLEAR", projectId };
  obj.dispatch(obj2);
}
