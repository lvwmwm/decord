// Module ID: 12334
// Function ID: 12335
// Name: ApexActionCreators
// Dependencies: [109, 5, 502, 1249, 1071, 1289, 572, 1459, 6030, 504, 2]
// Exports: fetchApexExperimentsMetadata, fetchInstallationExperiments, fetchUserExperimentAssignments

// Module 12334 (ApexActionCreators)
import DispatcherDefault from "Dispatcher" /* 572 */;
import Constants from "Constants" /* 1071 */;
import HTTPUtils from "HTTPUtils" /* 1289 */;
import experiment from "experiment" /* 6030 */;
import _objectWithoutProperties from "_objectWithoutProperties" /* 109 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;
import ApexExperimentStore from "ApexExperimentStore" /* 1249 */;
import size from "module_2" /* 2 */;

let c1, c2, installationForTracking;

let obj = function _fetchApexExperimentsMetadata() {
  let constants;
  obj = _asyncToGenerator(async (arg0, value) => {
    let closure_0;
    let obj5;
    if (c6 === 2) {
      c6 = 3;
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
      let c4;
      try {
        let experiments;
        c6 = 2;
        if (0 === c5) {
          if (arg0 === 1) {
            c6 = 3;
            throw value;
          } else if (arg0 === 2) {
            c6 = 3;
            const obj3 = { value, done: true };
            return obj3;
          } else {
            let closure_2 = tmp;
            let closure_1 = tmp4;
            experiments = undefined;
            c4 = 1;
            const HTTP = HTTPUtils.HTTP;
            const request = { url: constants.APEX_EXPERIMENTS_METADATA, query: obj5, rejectWithError: true };
            obj5 = { surface: experiments };
            c5 = 2;
            c6 = 1;
            const obj6 = { value: HTTP.get(request), done: false };
            return obj6;
          }
        } else {
          if (1 === c5) {
            c4 = 0;
            const obj4 = closure_130_1(closure_130_2[6]);
            obj4.dispatch({ type: "APEX_EXPERIMENTS_METADATA_FETCH_FAILURE" });
          } else if (arg0 === 1) {
            c6 = 3;
            throw value;
          } else if (arg0 === 2) {
            c4 = 0;
            c6 = 3;
            const obj7 = { value, done: true };
            return obj7;
          } else {
            experiments = value.body.experiments;
            experiments = experiments.map((id) => {
              let variants;
              obj = { id: id.id, name: id.name, title: id.title, revision: id.revision, unitType: id.unit_type, variants: variants.map((id) => ({ id: id.id, label: id.label, type: id.type })) };
              variants = id.variants;
              return obj;
            });
            obj = closure_130_1(closure_130_2[6]);
            const obj8 = { type: "APEX_EXPERIMENTS_METADATA_FETCH_SUCCESS", experiments };
            obj.dispatch(obj8);
            c4 = 0;
          }
          c6 = 3;
          return { value: "JSON", done: null };
        }
      } catch (tmp16) {
        closure_3 = tmp16;
        if (0 === c4) {
          c6 = 3;
          throw tmp16;
        } else {
          c5 = 1;
        }
      }
    }
  });
  return obj(...arguments);
};
obj = function _fetchUserExperimentAssignments() {
  let fetching;
  obj = _asyncToGenerator(async (arg0, value) => {
    let closure_0 = arg0;
    if (c1 === 2) {
      c1 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp2 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj3 = { value, done: true };
        return obj3;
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
            const obj4 = { value, done: true };
            return obj4;
          } else {
            let isFetchingResult = fetching.isFetching(closure_0);
            const obj2 = fetching;
            if (!isFetchingResult) {
              isFetchingResult = obj2.hasLoaded(tmp4);
            }
            if (!isFetchingResult) {
              c2 = 1;
              c1 = 1;
              const obj5 = { value: fetchAppExperimentAssignments(closure_0), done: false };
              return obj5;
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
      } catch (tmp7) {
        c1 = 3;
        throw tmp7;
      }
    }
  });
  return obj(...arguments);
};
obj = function _fetchInstallationExperiments() {
  obj = _asyncToGenerator(async (arg0, value) => {
    let closure_0 = arg0;
    let closure_1 = value;
    if (c5 === 2) {
      c5 = 3;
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
        let flag;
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
            closure_3 = tmp4;
            let closure_2 = tmp;
            flag = undefined;
            let obj4 = closure_1;
            if (closure_1 === undefined) {
              obj4 = {};
            }
            flag = obj4.refresh ?? false;
            c4 = 1;
            c5 = 1;
            return { value: "formatToPlainString", done: null };
          }
        } else {
          if (1 === c4) {
            if (arg0 === 1) {
              c5 = 3;
              throw value;
            } else if (arg0 === 2) {
              c5 = 3;
              const obj5 = { value, done: true };
              return obj5;
            } else {
              const hasLoadedResult = null != closure_0 && closure_131_7.hasLoaded(closure_0);
              if (!hasLoadedResult) {
                let tmp11 = flag;
                if (!tmp11) {
                  const isFetchingResult = closure_131_7.isFetching(closure_131_0(closure_131_2[7]).INSTALLATION_UNIT_ID);
                  const tmp17 = !isFetchingResult && !closure_131_7.hasLoaded(closure_131_0(closure_131_2[7]).INSTALLATION_UNIT_ID);
                  tmp11 = tmp17;
                }
                if (tmp11) {
                  c4 = 2;
                  c5 = 1;
                  const obj6 = { value: closure_131_12(closure_131_0(closure_131_2[7]).INSTALLATION_UNIT_ID), done: false };
                  return obj6;
                }
              }
            }
          } else if (arg0 === 1) {
            c5 = 3;
            throw value;
          } else if (arg0 === 2) {
            c5 = 3;
            obj = { value, done: true };
            return obj;
          }
          c5 = 3;
          return { value: "JSON", done: null };
        }
      } catch (tmp27) {
        c5 = 3;
        throw tmp27;
      }
    }
  });
  return obj(...arguments);
};
function fetchAppExperimentAssignments() {
  return obj(...arguments);
}
obj = function _fetchAppExperimentAssignments() {
  let constants;
  obj = _asyncToGenerator(async (unitId) => {
    let closure_1;
    let c5 = 0;
    let c6 = 0;
    let c4 = 0;
    return (async (arg0, value) => {
      let obj6;
      let obj8;
      let tmp;
      if (c6 === 2) {
        c6 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp3 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          let obj2 = { value, done: true };
          return obj2;
        } else {
          return { value: "JSON", done: null };
        }
      } else {
        let tmp39;
        try {
          let body2;
          let fetchRequest;
          let request;
          c6 = 2;
          const tmp4 = c5;
          if (0 === c5) {
            if (arg0 === 1) {
              c6 = 3;
              throw value;
            } else if (arg0 === 2) {
              c6 = 3;
              let obj3 = { value, done: true };
              return obj3;
            } else {
              let obj9;
              closure_2 = tmp;
              installationForTracking = undefined;
              tmp39 = undefined;
              body2 = undefined;
              let installation;
              let experiments;
              fetchRequest = ApexExperimentStore.createFetchRequest();
              let obj5 = { type: "APEX_EXPERIMENTS_FETCH_START", unitId, request: fetchRequest };
              const obj12 = DispatcherDefault;
              obj12.dispatch(obj5);
              c4 = 1;
              installationForTracking = installationForTracking.getInstallationForTracking();
              const HTTP = HTTPUtils.HTTP;
              request = { url: constants.APEX_EXPERIMENTS, query: obj6, rejectWithError: false };
              const get = HTTP.get;
              obj6 = { surface: experiment.Experiment_Surface.APP };
              if (null != installationForTracking) {
                const obj7 = { headers: obj8 };
                obj9 = obj7;
                obj8 = { "X-Installation-ID": installationForTracking };
              } else {
                obj9 = {};
              }
              let merged = Object.assign(obj9);
              c5 = 2;
              c6 = 1;
              const obj10 = { value: get(request), done: false };
              return obj10;
            }
          } else {
            if (1 === tmp4) {
              c4 = 0;
              let obj4 = closure_130_1(closure_130_2[6]);
              const obj11 = { type: "APEX_EXPERIMENTS_FETCH_FAILURE", unitId, request: fetchRequest };
              obj4.dispatch(obj11);
            } else if (arg0 === 1) {
              c6 = 3;
              throw value;
            } else if (arg0 === 2) {
              c4 = 0;
              c6 = 3;
              return { value, done: true };
            } else {
              tmp39 = value;
              let body;
              if (tmp39 != null) {
                body = tmp39.body;
              }
              if (null != body) {
                if (closure_130_7.isCurrentFetch(unitId, fetchRequest)) {
                  body2 = tmp39.body;
                  installation = body2.installation;
                  experiments = closure_130_4(body2, closure_130_3);
                  const Emitter = closure_130_1(closure_130_2[9]).Emitter;
                  Emitter.batched(() => {
                    let tmp = typeof installation === "string";
                    if (typeof installation === "string") {
                      tmp = installation.length > 0;
                    }
                    if (tmp) {
                      let obj3;
                      obj = { type: "INSTALLATION_ID", installation };
                      const dispatch = request(closure_2[6]).dispatch;
                      request(closure_2[6]);
                      if (null != closure_1_2) {
                        obj3 = { previousInstallation: tmp6 };
                        const obj2 = { previousInstallation: tmp6 };
                      } else {
                        obj3 = {};
                      }
                      const merged = Object.assign(obj3);
                      dispatch(obj);
                    }
                    const obj4 = request(closure_2[6]);
                    const obj5 = { type: "APEX_EXPERIMENTS_FETCH_SUCCESS", unitId, request, experiments };
                    obj4.dispatch(obj5);
                  });
                } else {
                  c4 = 0;
                  c6 = 3;
                  return { value: "JSON", done: null };
                }
              } else {
                const tmp6 = request;
                obj = closure_130_1(closure_130_2[6]);
                const obj14 = { type: "APEX_EXPERIMENTS_FETCH_FAILURE", unitId, request: fetchRequest };
                obj.dispatch(obj14);
              }
              c4 = 0;
            }
            c6 = 3;
            return { value: "JSON", done: null };
          }
        } catch (tmp39) {
          if (0 === c4) {
            c6 = 3;
            throw tmp39;
          } else {
            c5 = 1;
          }
        }
      }
    })();
  });
  return obj(...arguments);
};
let closure_3 = ["installation"];
const Endpoints = Constants.Endpoints;
const result = size.fileFinishedImporting("modules/experiments/apex/ApexActionCreators.tsx");

export function fetchApexExperimentsMetadata() {
  return obj(...arguments);
}
export function fetchUserExperimentAssignments() {
  return obj(...arguments);
}
export function fetchInstallationExperiments() {
  return obj(...arguments);
}
