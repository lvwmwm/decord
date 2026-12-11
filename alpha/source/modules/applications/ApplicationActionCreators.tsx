// Module ID: 7667
// Function ID: 7668
// Name: ApplicationActionCreators
// Dependencies: [5, 7668, 2148, 2171, 1071, 572, 1287, 504, 2]
// Exports: useApplication, useApplicationWithLoggedOutContext

// Module 7667 (ApplicationActionCreators)
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import ApplicationDirectoryApplicationsStore from "ApplicationDirectoryApplicationsStore" /* 7668 */;
import ApplicationRecord from "ApplicationRecord" /* 2148 */;
import ApplicationStore from "ApplicationStore" /* 2171 */;
import Constants from "Constants" /* 1071 */;
import get_initialized_mod from "get initialized" /* 504 */;
import Dispatcher_mod from "Dispatcher" /* 572 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, c0, c1, c4, c5, c9, closure_3, constants;

let QueryIds;
let metroImportAll;
let metroImportDefault;
const f128332 = async function(arg0, value) {
  let closure_0;
  let closure_5;
  let obj5;
  let settled;
  let str;
  if (c9 === 2) {
    c9 = 3;
    throw new TypeError("Generator functions may not be called on executing generators");
  } else if (tmp5 === 3) {
    if (arg0 === 1) {
      throw value;
    } else if (arg0 === 2) {
      obj3 = { value, done: true };
      return obj3;
    } else {
      return { value: "IconComponent", done: "IconComponent" };
    }
  } else {
    while (true) {
      let sessionGeneration;
      let unsentIds;
      let body;
      let unknownApplicationIds;
      let status;
      let retryAfter;
      let num5;
      let isWithinBudget;
      let closure_11;
      let closure_12;
      let closure_14;
      let closure_15;
      let c17;
      let found1;
      c9 = 2;
      let tmp6 = c8;
      if (0 === c8) {
        if (arg0 === 1) {
          c9 = 3;
          throw value;
        } else if (arg0 === 2) {
          c9 = 3;
          let obj4 = { value, done: true };
          return obj4;
        } else {
          let closure_4 = tmp2;
          sessionGeneration = undefined;
          unsentIds = undefined;
          body = undefined;
          set = undefined;
          unknownApplicationIds = undefined;
          status = undefined;
          retryAfter = undefined;
          num5 = undefined;
          isWithinBudget = undefined;
          closure_11 = undefined;
          closure_12 = undefined;
          c13 = undefined;
          closure_14 = undefined;
          closure_15 = undefined;
          closure_16 = undefined;
          c17 = undefined;
          obj.batchTimeoutId = null;
          let unsentIds1 = obj.unsentIds;
          let substr = unsentIds1.slice(0, 25);
          let unsentIds2 = obj.unsentIds;
          obj.unsentIds = unsentIds2.slice(25);
          let found = substr.filter((item) => {
            const isSettledResult = settled.isSettled(item) || unknownApplicationIds.isFetchingApplication(item);
            return isSettledResult;
          });
          let settleResult = obj.settle(found);
          found1 = substr.filter((item) => !settled.includes(item));
          if (0 !== found1.length) {
            sessionGeneration = obj.sessionGeneration;
            obj.isBatchInFlight = true;
            let otherFetchIds5 = obj.otherFetchIds;
            let clearResult = otherFetchIds5.clear();
            let _performance3 = performance;
            obj.nextRequestAtMs = performance.now() + 5000;
            obj.isDispatchingOwnFetch = true;
            let obj2 = closure_1(closure_2[5]);
            let obj6 = { type: "APPLICATIONS_FETCH", applicationIds: found1 };
            let dispatchResult = obj2.dispatch(obj6);
            obj.isDispatchingOwnFetch = false;
            constants = 2;
            let HTTP = settled(closure_2[6]).HTTP;
            let request = { url: constants.APPLICATIONS_PUBLIC, query: str.toString(), timeout: 30000, oldFormErrors: true, rejectWithError: obj5.rejectWithMigratedError() };
            let _URLSearchParams = URLSearchParams;
            let get = HTTP.get;
            let self = this;
            let self2 = this;
            str = new URLSearchParams(found1.map((item) => {
              const items = ["application_ids", item];
              return items;
            }));
            obj5 = settled(closure_2[6]);
            c8 = 3;
            c9 = 1;
            let obj7 = { value: get(request), done: false };
            return obj7;
          } else {
            let scheduleBatchResult = obj.scheduleBatch();
          }
        }
      } else if (1 === tmp6) {
        constants = 0;
        let tmp127 = ApplicationStore;
        if (sessionGeneration === closure_133_0.sessionGeneration) {
          closure_133_0.isBatchInFlight = false;
          let otherFetchIds4 = closure_133_0.otherFetchIds;
          let clearResult1 = otherFetchIds4.clear();
          let scheduleBatchResult1 = closure_133_0.scheduleBatch();
        }
        throw tmp127;
      } else {
        if (2 === tmp6) {
          constants = 1;
          let closure_18 = ApplicationStore;
          if (sessionGeneration !== closure_133_0.sessionGeneration) {
            constants = 0;
            if (sessionGeneration === closure_133_0.sessionGeneration) {
              closure_133_0.isBatchInFlight = false;
              let otherFetchIds3 = closure_133_0.otherFetchIds;
              let clearResult2 = otherFetchIds3.clear();
              let scheduleBatchResult2 = closure_133_0.scheduleBatch();
            }
            c9 = 3;
            return { value: "IconComponent", done: "IconComponent" };
          } else {
            status = undefined;
            if (closure_18 != null) {
              status = closure_18.status;
            }
            if (429 === status) {
              retryAfter = closure_18.retryAfter;
              num5 = 5000;
              if (typeof retryAfter === "number") {
                num5 = 5000;
                if (retryAfter > 0) {
                  num5 = 1000 * retryAfter;
                }
              }
              let _Math = Math;
              let _performance = performance;
              closure_133_0.nextRequestAtMs = Math.max(closure_133_0.nextRequestAtMs, performance.now() + num5);
              let _Math2 = Math;
              let _performance2 = performance;
              closure_133_0.rateLimitedUntilMs = Math.max(closure_133_0.rateLimitedUntilMs, performance.now() + num5);
              isWithinBudget = function isWithinBudget(pendingLoads) {
                let tmp = null != pendingLoads;
                if (tmp) {
                  pendingLoads.rateLimitWaitMs = pendingLoads.rateLimitWaitMs + num5;
                  tmp = pendingLoads.rateLimitWaitMs <= closure_3_13;
                }
                return tmp;
              };
              closure_11 = [];
              closure_12 = [];
              closure_1 = found1;
              settled = found1[Symbol.iterator]();
              while (settled !== undefined) {
                constants = 3;
                c13 = tmp63;
                let pendingLoads2 = closure_133_0.pendingLoads;
                closure_14 = pendingLoads2.get(c13);
                if (isWithinBudget(closure_14)) {
                  if (closure_14.rateLimitRetries < 3) {
                    closure_14.rateLimitRetries = closure_14.rateLimitRetries + 1;
                    let arr2 = closure_11.push(c13);
                    constants = 1;
                    continue;
                  }
                }
                let arr3 = closure_12.push(c13);
              }
              closure_15 = [];
              closure_16 = [];
              unsentIds = closure_133_0.unsentIds;
              closure_2 = unsentIds[Symbol.iterator]();
              while (closure_2 !== undefined) {
                let arr;
                constants = 4;
                c17 = tmp81;
                let pendingLoads = closure_133_0.pendingLoads;
                if (isWithinBudget(pendingLoads.get(c17))) {
                  arr = closure_15;
                } else {
                  arr = closure_16;
                }
                let arr4 = arr.push(c17);
                constants = 1;
                continue;
              }
              let settleResult1 = closure_133_0.settle(closure_16, closure_18);
              let items = [];
              let arraySpreadResult = HermesBuiltin.arraySpread(items, closure_15, HermesBuiltin.arraySpread(items, closure_11, 0));
              closure_133_0.unsentIds = items;
              let releaseFetchingMarksResult = closure_133_0.releaseFetchingMarks(closure_11);
              let failResult = closure_133_0.fail(closure_12, closure_18);
            } else {
              let failResult1 = closure_133_0.fail(found1, closure_18);
            }
          }
        } else if (3 === tmp6) {
          if (arg0 === 1) {
            c9 = 3;
            throw value;
          } else if (arg0 === 2) {
            constants = 0;
            if (sessionGeneration === closure_133_0.sessionGeneration) {
              closure_133_0.isBatchInFlight = false;
              let otherFetchIds2 = closure_133_0.otherFetchIds;
              let clearResult3 = otherFetchIds2.clear();
              let scheduleBatchResult3 = closure_133_0.scheduleBatch();
            }
            c9 = 3;
            obj = { value, done: true };
            return obj;
          } else {
            unsentIds = value;
            if (sessionGeneration !== closure_133_0.sessionGeneration) {
              constants = 0;
              if (sessionGeneration === closure_133_0.sessionGeneration) {
                closure_133_0.isBatchInFlight = false;
                let otherFetchIds = closure_133_0.otherFetchIds;
                let clearResult4 = otherFetchIds.clear();
                let scheduleBatchResult4 = closure_133_0.scheduleBatch();
              }
              c9 = 3;
              return { value: "IconComponent", done: "IconComponent" };
            } else {
              body = unsentIds.body;
              let _Set = Set;
              let self3 = this;
              let self4 = this;
              set = new Set(body.map((id) => id.id));
              unknownApplicationIds = found1.filter((item) => !set.has(item));
              let item = unknownApplicationIds.forEach((item) => {
                const notFoundIds = settled.notFoundIds;
                return notFoundIds.add(item);
              });
              let obj9 = closure_1(closure_2[5]);
              let obj8 = { type: "APPLICATIONS_FETCH_SUCCESS", applications: body, unknownApplicationIds, isHydrated: true };
              let dispatchResult1 = obj9.dispatch(obj8);
              let settleResult2 = closure_133_0.settle(found1);
              constants = 1;
            }
          }
        } else if (4 === tmp6) {
          constants = 1;
          settled.return();
          throw ApplicationStore;
        } else {
          constants = 1;
          closure_2.return();
          throw ApplicationStore;
        }
        constants = 0;
        if (sessionGeneration === closure_133_0.sessionGeneration) {
          closure_133_0.isBatchInFlight = false;
          let otherFetchIds6 = closure_133_0.otherFetchIds;
          let clearResult5 = otherFetchIds6.clear();
          let scheduleBatchResult5 = closure_133_0.scheduleBatch();
        }
      }
      c9 = 3;
      return { value: "IconComponent", done: "IconComponent" };
    }
  }
};
function fetchApplication() {
  return obj(...arguments);
}
let obj = function _fetchApplication() {
  obj = _asyncToGenerator(async (applicationId, arg1, signal) => {
    let closure_1 = arg1;
    let c7 = 0;
    let c8 = 0;
    let c6 = 0;
    const iter = (async (arg0, value) => {
      let obj16;
      let obj8;
      function fetchApplicationOpportunistically() {
        return closure_1_18(...arguments);
      }
      if (c8 === 2) {
        c8 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp3 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          return { value, done: true };
        } else {
          return { value: "IconComponent", done: "IconComponent" };
        }
      } else {
        try {
          let flag;
          c8 = 2;
          if (0 === c7) {
            if (arg0 === 1) {
              c8 = 3;
              throw value;
            } else if (arg0 === 2) {
              c8 = 3;
              return { value, done: true };
            } else {
              closure_4 = tmp;
              closure_3 = tmp4;
              signal = undefined;
              flag = closure_1;
              if (closure_1 === undefined) {
                flag = false;
              }
              closure_3 = undefined;
              c7 = 1;
              c8 = 1;
              return { value: "format", done: null };
            }
          } else if (1 === c7) {
            if (arg0 === 1) {
              c8 = 3;
              throw value;
            } else if (arg0 === 2) {
              c8 = 3;
              return { value, done: true };
            } else if (typeof flag === "object") {
              c8 = 3;
              const obj6 = { value: fetchApplicationOpportunistically(applicationId), done: true };
              return obj6;
            } else {
              const obj7 = { type: "APPLICATION_FETCH", applicationId };
              const obj12 = closure_132_1(closure_132_2[5]);
              obj12.dispatch(obj7);
              c6 = 1;
              const HTTP = closure_132_0(closure_132_2[6]).HTTP;
              const request = { url: closure_132_7.APPLICATION_PUBLIC(applicationId), query: obj8, oldFormErrors: true, signal, rejectWithError: obj16.rejectWithMigratedError() };
              const get = HTTP.get;
              obj8 = { with_guild: flag };
              c7 = 3;
              c8 = 1;
              obj16 = closure_132_0(closure_132_2[6]);
              const obj9 = { value: get(request), done: false };
              return obj9;
            }
          } else if (2 === c7) {
            c6 = 0;
            closure_4 = closure_5;
            const obj10 = { type: "APPLICATION_FETCH_FAIL", applicationId };
            const obj5 = closure_132_1(closure_132_2[5]);
            obj5.dispatch(obj10);
            throw closure_4;
          } else if (arg0 === 1) {
            c8 = 3;
            throw value;
          } else if (arg0 === 2) {
            c6 = 0;
            c8 = 3;
            return { value, done: true };
          } else {
            closure_3 = value;
            const obj13 = { type: "APPLICATION_FETCH_SUCCESS", application: closure_3.body, isHydrated: true };
            obj = closure_132_1(closure_132_2[5]);
            obj.dispatch(obj13);
            c6 = 0;
            c8 = 3;
            return { value: closure_3.body, done: true };
          }
        } catch (tmp24) {
          closure_5 = tmp24;
          if (0 === c6) {
            c8 = 3;
            throw tmp24;
          } else {
            c7 = 2;
          }
        }
      }
    })();
    iter.next();
    return iter;
  });
  return obj(...arguments);
};
obj = function _fetchApplicationOpportunistically() {
  obj = _asyncToGenerator(async (arg0, value) => {
    let closure_1;
    function waitForApplicationFetch(application_id) {
      closure_0 = application_id;
      if (closure_6.isFetchingApplication(application_id)) {
        const value = map.get(application_id);
        obj = map;
        if (null != value) {
          return value.promise;
        } else {
          const self = this;
          const self2 = this;
          const promise = new Promise((arg0) => {
            closure_0 = arg0;
            function handleChange() {
              if (!closure_2_6.isFetchingApplication(closure_0)) {
                if (typeof e === "function") {
                  const _clearTimeout = clearTimeout;
                  clearTimeout(closure_129_2);
                  closure_2_6.removeChangeListener(closure_129_1);
                  set.delete(closure_0);
                  closure_129_0();
                } else {
                  throw new TypeError("Trying to call a non-function");
                }
              }
            }
            const timeout = setTimeout(() => {
              if (typeof e === "function") {
                const _clearTimeout = clearTimeout;
                clearTimeout(closure_129_2);
                closure_2_6.removeChangeListener(closure_129_1);
                set.delete(closure_0);
                closure_129_0();
              } else {
                throw new TypeError("Trying to call a non-function");
              }
            }, 30000);
            function e() {
              clearTimeout(closure_2);
              closure_3_6.removeChangeListener(e);
              map.delete(application_id);
              application_id();
            }
            closure_1_6.addChangeListener(handleChange);
          });
          const obj2 = { promise, finish };
          const result = obj.set(application_id, obj2);
          return promise;
        }
      } else {
        return Promise.resolve();
      }
    }
    let closure_0 = arg0;
    if (c4 === 2) {
      c4 = 3;
      const str = "Generator functions may not be called on executing generators";
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp3 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        let obj2 = { value, done: true };
        return obj2;
      } else {
        return { value: "IconComponent", done: "IconComponent" };
      }
    } else {
      try {
        c4 = 2;
        const tmp4 = c3;
        if (0 === c3) {
          if (arg0 === 1) {
            c4 = 3;
            throw value;
          } else if (arg0 === 2) {
            c4 = 3;
            obj3 = { value, done: true };
            return obj3;
          } else {
            let closure_2 = tmp4;
            const finish = tmp;
            const items = [closure_0];
            c3 = 1;
            c4 = 1;
            const obj4 = { value: closure_2_16.fetchMany(items), done: false };
            return obj4;
          }
        } else if (1 === tmp4) {
          if (arg0 === 1) {
            c4 = 3;
            throw value;
          } else if (arg0 === 2) {
            c4 = 3;
            const obj5 = { value, done: true };
            return obj5;
          } else {
            c3 = 2;
            c4 = 1;
            const obj6 = { value: closure_130_15.waitForPendingLoad(closure_0), done: false };
            return obj6;
          }
        } else if (2 === tmp4) {
          if (arg0 === 1) {
            c4 = 3;
            throw value;
          } else if (arg0 === 2) {
            c4 = 3;
            const obj7 = { value, done: true };
            return obj7;
          } else {
            c3 = 3;
            c4 = 1;
            const obj8 = { value: waitForApplicationFetch(closure_0), done: false };
            return obj8;
          }
        } else if (arg0 === 1) {
          c4 = 3;
          throw value;
        } else if (arg0 === 2) {
          c4 = 3;
          obj = { value, done: true };
          return obj;
        } else {
          c4 = 3;
          return { value: "IconComponent", done: "IconComponent" };
        }
      } catch (tmp13) {
        c4 = 3;
        throw tmp13;
      }
    }
  });
  return obj(...arguments);
};
function useApplication(applicationId, obj) {
  let tmp2;
  const tmp = typeof obj === "object" ? closure_16 : fetchStore;
  if (typeof obj !== "object") {
    tmp2 = obj;
  }
  return tmp(applicationId, tmp2);
}
({ Endpoints: metroImportDefault, NOOP: metroImportAll, QueryIds } = Constants);
obj = {
  createApplication(arg0) {
    let guild_id;
    let name;
    let require;
    let team_id;
    let type;
    ({ name: require, guildId: importDefault, type: dependencyMap, teamId: _asyncToGenerator } = arg0);
    return (async () => {
      let c2;
      let c3;
      let closure_0;
      let closure_1;
      let obj10;
      let obj4;
      const HTTP = tmp4(type[6]).HTTP;
      const request = { url: constants.APPLICATIONS, body: obj4, rejectWithError: obj10.rejectWithMigratedError() };
      obj4 = { name: require, type: dependencyMap, guild_id: importDefault, team_id: _asyncToGenerator };
      const post = HTTP.post;
      obj10 = tmp4(type[6]);
      await post(request);
      const body = arg1.body;
      const tmp7 = null != closure_129_1 && null != closure_129_2;
      if (tmp7) {
        const obj7 = { type: "APPLICATION_FETCH_SUCCESS", application: body };
        obj = tmp(type[5]);
        obj.dispatch(obj7);
      }
      return body;
    })();
  },
  getApplicationsForGuild(arg0, arg1) {
    let closure_0 = arg0;
    obj = arg1;
    if (arg1 === undefined) {
      obj = {};
    }
    const includeTeam = obj.includeTeam;
    let closure_2 = Object.assign(obj, Object.assign({ includeTeam: 0 }));
    return (async () => {
      let c3;
      let closure_1;
      let obj10;
      let obj4;
      const HTTP = tmp4(c2[6]).HTTP;
      const request = { url: closure_1_7.GUILD_APPLICATIONS(tmp4), query: obj4, rejectWithError: obj10.rejectWithMigratedError() };
      const get = HTTP.get;
      obj4 = { include_team: includeTeam };
      const merged = Object.assign(closure_2);
      obj10 = tmp4(c2[6]);
      await get(request);
      const body = arg1.body;
      const obj7 = { type: "APPLICATIONS_FETCH_SUCCESS", applications: body };
      obj = tmp(c2[5]);
      obj.dispatch(obj7);
      return body;
    })();
  },
  getEmbeddedApplicationsForGuild(arg0, arg1, channel_id) {
    let closure_0 = arg0;
    let closure_1 = arg1;
    return (async () => {
      let c3;
      let obj10;
      let obj4;
      const surface = tmp;
      const HTTP = tmp4(channel_id[6]).HTTP;
      const request = { url: closure_1_7.GUILD_EMBEDDED_APPLICATIONS(tmp4), query: obj4, rejectWithError: obj10.rejectWithMigratedError() };
      const get = HTTP.get;
      obj4 = { channel_id, surface };
      obj10 = tmp4(channel_id[6]);
      await get(request);
      const items = arg1.body.items;
      const obj7 = { type: "GUILD_EMBEDDED_APPLICATIONS_FETCH_SUCCESS", guildId: closure_129_0, surface: closure_129_1, items };
      obj = surface(channel_id[5]);
      obj.dispatch(obj7);
      return items;
    })();
  },
  transferApplication(arg0) {
    let require;
    let team_id;
    ({ applicationId: require, teamId: importDefault } = arg0);
    return (async () => {
      let c3;
      let closure_0;
      let closure_1;
      let obj10;
      let obj4;
      const HTTP = tmp4(c2[6]).HTTP;
      const request = { url: closure_1_7.APPLICATION_OWNER_TRANSFER(_require), body: obj4, rejectWithError: obj10.rejectWithMigratedError() };
      const post = HTTP.post;
      obj4 = { team_id: importDefault };
      obj10 = tmp4(c2[6]);
      await post(request);
      const body = arg1.body;
      const obj7 = { type: "APPLICATION_FETCH_SUCCESS", application: body };
      obj = tmp(c2[5]);
      obj.dispatch(obj7);
      return body;
    })();
  },
  fetchApplications(arg0) {
    let closure_0 = arg0;
    let flag = arg1;
    if (arg1 === undefined) {
      flag = true;
    }
    return (async function(arg0, value) {
      let closure_1;
      let obj7;
      let str;
      if (c5 === 2) {
        c5 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp3 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          obj3 = { value, done: true };
          return obj3;
        } else {
          return { value: "IconComponent", done: "IconComponent" };
        }
      } else {
        let c3;
        try {
          let tmp;
          let body;
          let unknownApplicationIds;
          let found;
          c5 = 2;
          if (0 === c4) {
            if (arg0 === 1) {
              c5 = 3;
              throw value;
            } else if (arg0 === 2) {
              c5 = 3;
              const obj5 = { value, done: true };
              return obj5;
            } else {
              tmp = undefined;
              body = undefined;
              set = undefined;
              unknownApplicationIds = undefined;
              found = closure_0;
              let arr = closure_0;
              const arr2 = closure_0;
              if (!flag) {
                found = arr2.filter(function shouldFetch(item) {
                  const tmp = null != application.getApplication(item) && application.isHydrated(item);
                  const tmp2 = !tmp && !obj.isFetchingApplication(item) && !obj.didFetchingApplicationFail(item) && item.length > 0;
                  return tmp2;
                });
                arr = found;
              }
              if (arr.length > 0) {
                const obj6 = { type: "APPLICATIONS_FETCH", applicationIds: arr };
                const obj4 = tmp(closure_2[5]);
                obj4.dispatch(obj6);
                c3 = 1;
                const HTTP = value(closure_2[6]).HTTP;
                const request = { url: constants.APPLICATIONS_PUBLIC, query: str.toString(), oldFormErrors: true, rejectWithError: obj7.rejectWithMigratedError() };
                const _URLSearchParams = URLSearchParams;
                const get = HTTP.get;
                const self = this;
                const self2 = this;
                str = new URLSearchParams(arr.map((item) => {
                  const items = ["application_ids", item];
                  return items;
                }));
                obj7 = value(closure_2[6]);
                value = get(request);
                c4 = 2;
                c5 = 1;
                const obj8 = { value, done: false };
                return obj8;
              }
            }
          } else if (1 === tmp4) {
            value = closure_2;
            c3 = 0;
            const status = closure_2;
            if (429 !== status.status) {
              const obj9 = { type: "APPLICATIONS_FETCH_FAIL", applicationIds: found };
              const obj2 = tmp(closure_2[5]);
              obj2.dispatch(obj9);
            }
            throw status;
          } else if (arg0 === 1) {
            c5 = 3;
            throw value;
          } else if (arg0 === 2) {
            c3 = 0;
            c5 = 3;
            obj = { value, done: true };
            return obj;
          } else {
            tmp = value;
            c3 = 0;
            body = tmp.body;
            const _Set = Set;
            const self3 = this;
            const self4 = this;
            set = new Set(body.map((id) => id.id));
            unknownApplicationIds = found.filter((item) => !set.has(item));
            const obj10 = { type: "APPLICATIONS_FETCH_SUCCESS", applications: tmp.body, unknownApplicationIds, isHydrated: true };
            const obj11 = tmp(closure_2[5]);
            obj11.dispatch(obj10);
          }
          c5 = 3;
          return { value: "IconComponent", done: "IconComponent" };
        } catch (tmp26) {
          closure_2 = tmp26;
          if (0 === c3) {
            c5 = 3;
            throw tmp26;
          } else {
            c4 = 1;
          }
        }
      }
    })();
  },
  fetchApplication
};
let get_initialized = get_initialized_mod;
let obj2 = {
  getQueryId: QueryIds.APPLICATIONS,
  get(application_id) {
    let flag = arg1;
    if (arg1 === undefined) {
      flag = false;
    }
    let tmp = null;
    if (null != application_id) {
      let tmp3;
      if (flag) {
        let application = ApplicationStore.getApplication(application_id);
        if (application == null) {
          application = null;
        }
        tmp3 = application;
      } else {
        tmp3 = null;
      }
      tmp = tmp3;
    }
    return tmp;
  },
  load(arg0) {
    let nextPromise;
    if (null != arg0) {
      const promise = fetchApplication(arg0, false);
      nextPromise = promise.then(metroImportAll);
    } else {
      nextPromise = Promise.resolve();
    }
    return nextPromise;
  },
  getIsLoading(application_id) {
    const result = null != application_id && ApplicationStore.isFetchingApplication(application_id);
    return result;
  }
};
const fetchStore = get_initialized.createFetchStore(ApplicationStore, obj2);
let c13 = 120000;
let c14 = "9223372036854775807";
class OpportunisticApplicationQueue {
  constructor() {
    obj = Object.create(new.target.prototype);
    obj.pendingLoads = new Map();
    new Map();
    set = new Set();
    obj.notFoundIds = set;
    obj.unsentIds = [];
    obj.batchTimeoutId = null;
    obj.isBatchInFlight = false;
    obj.nextRequestAtMs = 0;
    obj.rateLimitedUntilMs = 0;
    obj.otherFetchIds = new Set();
    obj.isDispatchingOwnFetch = false;
    obj.sessionGeneration = 0;
    new Set();
    obj.sendBatch = _asyncToGenerator(f128332);
    return obj;
  }
  isNotFound(application_id) {
    const notFoundIds = this.notFoundIds;
    return notFoundIds.has(application_id);
  }
  load(arg0) {
    const self = this;
    const pendingLoads = this.pendingLoads;
    const value = pendingLoads.get(arg0);
    if (null != value) {
      return value.promise;
    } else {
      let reject;
      const _performance = performance;
      if (self.nextRequestAtMs - performance.now() > c13) {
        const _Error = Error;
        const self2 = this;
        const self3 = this;
        reject = Promise.reject;
        const error = new Error("Opportunistic application loads are paused by a rate limit");
        return reject(error);
      } else {
        const self4 = this;
        const self5 = this;
        const promise = new Promise((arg0, arg1) => {
          let closure_1_0 = arg0;
          let closure_1_1 = arg1;
        });
        const _Math = Math;
        const _performance2 = performance;
        const pendingLoads2 = self.pendingLoads;
        obj = { promise, resolve, reject, rateLimitRetries: 0, rateLimitWaitMs: Math.max(0, self.rateLimitedUntilMs - performance.now()) };
        const result = pendingLoads2.set(arg0, obj);
        const unsentIds = self.unsentIds;
        unsentIds.push(arg0);
        self.scheduleBatch();
        return promise;
      }
    }
  }
  noteFetch(applicationIds) {
    const self = this;
    const tmp = this.isBatchInFlight && !this.isDispatchingOwnFetch;
    if (tmp) {
      const item = applicationIds.forEach((item) => {
        const otherFetchIds = self.otherFetchIds;
        return otherFetchIds.add(item);
      });
    }
  }
  waitForPendingLoad(arg0) {
    let closure_0 = arg0;
    const self = this;
    return (async (arg0, value) => {
      if (c0 === 2) {
        c0 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp2 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          const obj2 = { value, done: true };
          return obj2;
        } else {
          return { value: "IconComponent", done: "IconComponent" };
        }
      } else {
        let c2;
        try {
          c0 = 2;
          if (0 === c1) {
            if (arg0 === 1) {
              c0 = 3;
              throw value;
            } else if (arg0 === 2) {
              c0 = 3;
              obj3 = { value, done: true };
              return obj3;
            } else {
              c2 = 1;
              const pendingLoads = self.pendingLoads;
              value = pendingLoads.get(closure_0);
              let promise;
              if (value != null) {
                promise = value.promise;
              }
              c1 = 2;
              c0 = 1;
              const obj4 = { value: promise, done: false };
              return obj4;
            }
          } else {
            if (1 === tmp3) {
              c2 = 0;
            } else if (arg0 === 1) {
              c0 = 3;
              throw value;
            } else if (arg0 === 2) {
              c2 = 0;
              c0 = 3;
              obj = { value, done: true };
              return obj;
            } else {
              c2 = 0;
            }
            c0 = 3;
            return { value: "IconComponent", done: "IconComponent" };
          }
        } catch (tmp8) {
          if (0 === c2) {
            c0 = 3;
            throw tmp8;
          } else {
            c1 = 1;
          }
        }
      }
    })();
  }
  reset() {
    let pendingLoads;
    let settle;
    const self = this;
    this.sessionGeneration = this.sessionGeneration + 1;
    if (null != this.batchTimeoutId) {
      const _clearTimeout = clearTimeout;
      clearTimeout(self.batchTimeoutId);
      self.batchTimeoutId = null;
    }
    self.isBatchInFlight = false;
    self.nextRequestAtMs = 0;
    self.rateLimitedUntilMs = 0;
    const otherFetchIds = self.otherFetchIds;
    otherFetchIds.clear();
    self.unsentIds = [];
    const notFoundIds = self.notFoundIds;
    notFoundIds.clear();
    ({ pendingLoads, settle } = self);
    settle(Array.from(pendingLoads.keys()));
  }
  isSettled(application_id) {
    let isHydratedResult = ApplicationStore.isHydrated(application_id);
    if (!isHydratedResult) {
      const self = this;
      const notFoundIds = this.notFoundIds;
      isHydratedResult = notFoundIds.has(application_id);
    }
    return isHydratedResult;
  }
  settle(arg0, arg1) {
    const self = this;
    const iter = arg0[Symbol.iterator]();
    const nextResult = iter.next();
    while (iter !== undefined) {
      let pendingLoads = self.pendingLoads;
      let value = pendingLoads.get(nextResult);
      let pendingLoads2 = self.pendingLoads;
      let deleteResult = pendingLoads2.delete(nextResult);
      if (null != arg1) {
        if (value != null) {
          let rejectResult = value.reject(arg1);
        }
      } else if (value != null) {
        let resolveResult = value.resolve();
      }
      continue;
    }
  }
  releaseFetchingMarks(arr) {
    const self = this;
    const found = arr.filter((item) => {
      const otherFetchIds = self.otherFetchIds;
      return !otherFetchIds.has(item);
    });
    if (found.length > 0) {
      const obj2 = { type: "APPLICATIONS_FETCH_FAIL", applicationIds: found, isTransient: true };
      obj = Dispatcher;
      obj.dispatch(obj2);
    }
  }
  fail(arr, arg1) {
    this.releaseFetchingMarks(arr);
    this.settle(arr, arg1);
  }
  scheduleBatch() {
    const self = this;
    const tmp = null != this.batchTimeoutId || self.isBatchInFlight || 0 === self.unsentIds.length;
    if (!tmp) {
      const _setTimeout = setTimeout;
      const _Math = Math;
      const _performance = performance;
      self.batchTimeoutId = setTimeout(self.sendBatch, Math.max(100, self.nextRequestAtMs - performance.now()));
    }
  }
}
const prototype = OpportunisticApplicationQueue.prototype;
let obj3 = Object.create(OpportunisticApplicationQueue.prototype);
const map = new Map();
obj3.pendingLoads = map;
let set = new Set();
obj3.notFoundIds = set;
obj3.unsentIds = [];
obj3.batchTimeoutId = null;
obj3.isBatchInFlight = false;
obj3.nextRequestAtMs = 0;
obj3.rateLimitedUntilMs = 0;
const set1 = new Set();
obj3.otherFetchIds = set1;
obj3.isDispatchingOwnFetch = false;
obj3.sessionGeneration = 0;
obj3.sendBatch = _asyncToGenerator(f128332);
let Dispatcher = Dispatcher_mod;
const subscription = Dispatcher.subscribe("APPLICATION_FETCH", (applicationId) => {
  const items = [applicationId.applicationId];
  return obj3.noteFetch(items);
});
Dispatcher = Dispatcher_mod;
const subscription1 = Dispatcher.subscribe("APPLICATIONS_FETCH", (applicationIds) => obj3.noteFetch(applicationIds.applicationIds));
get_initialized = get_initialized_mod;
let obj4 = {
  getQueryId(arg0) {
    let APPLICATIONSResult = null;
    if (null != arg0) {
      obj = /^[1-9][0-9]{0,18}$/;
      let isMatch = obj.test(arg0);
      if (isMatch) {
        isMatch = arg0.length < 19 || arg0 <= c14;
        const tmp3 = arg0.length < 19 || arg0 <= c14;
      }
      APPLICATIONSResult = null;
      if (isMatch) {
        APPLICATIONSResult = QueryIds.APPLICATIONS(arg0);
      }
    }
    return APPLICATIONSResult;
  },
  get(application_id) {
    let tmp = null;
    if (null != application_id) {
      let NO_DATA;
      obj = ApplicationStore;
      if (ApplicationStore.isHydrated(application_id)) {
        let application = obj.getApplication(application_id);
        if (application == null) {
          application = null;
        }
        NO_DATA = application;
      } else {
        NO_DATA = null;
        if (obj3.isNotFound(application_id)) {
          NO_DATA = require("get initialized").NO_DATA;
        }
      }
      tmp = NO_DATA;
    }
    return tmp;
  },
  load(arg0) {
    let loadResult;
    if (null != arg0) {
      loadResult = obj3.load(arg0);
    } else {
      loadResult = Promise.resolve();
    }
    return loadResult;
  },
  getIsLoading(application_id) {
    const result = null != application_id && ApplicationStore.isFetchingApplication(application_id);
    return result;
  },
  retryConfig: {
    retryableErrors() {
      return false;
    }
  },
  failureStaleAfter: 60
};
let closure_16 = get_initialized.createFetchStore(ApplicationStore, obj4);
const map1 = new Map();
Dispatcher = Dispatcher_mod;
const subscription2 = Dispatcher.subscribe("LOGOUT", () => {
  obj3.reset();
  const arr = Array.from(map1.values());
  const item = arr.forEach((finish) => finish.finish());
});
({ refetch: useApplication.refetch, fetchMany: useApplication.fetchMany, refetchMany: useApplication.refetchMany } = fetchStore);
let result = size.fileFinishedImporting("modules/applications/ApplicationActionCreators.tsx");

export default obj;
export { fetchApplication };
export { useApplication };
export function useApplicationWithLoggedOutContext(arg0) {
  let closure_0;
  let isLoading;
  let items;
  let items1;
  let obj2;
  _require = arg0;
  let tmp = typeof undefined === "object" ? closure_16 : fetchStore(arg0, undefined);
  const data = tmp.data;
  const error = tmp.error;
  obj = {
    app: obj2.useStateFromStores(items, () => {
      const tmp = data;
      if (null == data) {
        const application = ApplicationDirectoryApplicationsStore.getApplication(closure_0);
        if (null != application) {
          return ApplicationRecord.createFromServer(application);
        }
      }
      return tmp;
    }, items1),
    isLoading,
    error
  };
  isLoading = tmp.isLoading;
  items = [ApplicationDirectoryApplicationsStore];
  items1 = [arg0, data];
  obj2 = require("get initialized");
  return obj;
}
