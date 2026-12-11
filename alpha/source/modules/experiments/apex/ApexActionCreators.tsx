// Module ID: 11890
// Function ID: 11891
// Name: ApexActionCreators
// Dependencies: [109, 5, 1248, 1071, 1287, 572, 5868, 1456, 504, 2]
// Exports: fetchApexExperimentsMetadata, fetchInstallationExperiments, fetchUserExperimentAssignments

// Module 11890 (ApexActionCreators)
import DispatcherDefault from "Dispatcher" /* 572 */;
import Constants from "Constants" /* 1071 */;
import HTTPUtils from "HTTPUtils" /* 1287 */;
import apex_ApexTypes from "apex/ApexTypes" /* 1456 */;
import experiment from "experiment" /* 5868 */;
import _objectWithoutProperties from "_objectWithoutProperties" /* 109 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import ApexExperimentStore from "ApexExperimentStore" /* 1248 */;
import size from "module_2" /* 2 */;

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
        return { value: "IconComponent", done: "IconComponent" };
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
            const obj4 = closure_130_1(closure_130_2[5]);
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
            obj = closure_130_1(closure_130_2[5]);
            const obj8 = { type: "APEX_EXPERIMENTS_METADATA_FETCH_SUCCESS", experiments };
            obj.dispatch(obj8);
            c4 = 0;
          }
          c6 = 3;
          return { value: "IconComponent", done: "IconComponent" };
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
  let constants;
  let fetching;
  obj = _asyncToGenerator(async (unitId) => {
    let closure_2;
    let c5 = 0;
    let c6 = 0;
    let c4 = 0;
    return (async (arg0, value) => {
      let obj7;
      if (c6 === 2) {
        c6 = 3;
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
          let fetchRequest;
          let tmp;
          c6 = 2;
          if (0 === c5) {
            if (arg0 === 1) {
              c6 = 3;
              throw value;
            } else if (arg0 === 2) {
              c6 = 3;
              return { value, done: true };
            } else {
              closure_1 = tmp4;
              fetchRequest = undefined;
              tmp = undefined;
              if (!fetching.isFetching(unitId)) {
                if (!fetching.hasLoaded(unitId)) {
                  fetchRequest = obj15.createFetchRequest();
                  const obj5 = { type: "APEX_EXPERIMENTS_FETCH_START", unitId, request: fetchRequest };
                  const obj8 = DispatcherDefault;
                  obj8.dispatch(obj5);
                  c4 = 1;
                  const HTTP = HTTPUtils.HTTP;
                  const request = { url: constants.APEX_EXPERIMENTS, query: obj7, rejectWithError: false };
                  const get = HTTP.get;
                  c5 = 2;
                  c6 = 1;
                  obj7 = { surface: experiment.Experiment_Surface.APP };
                  const obj9 = { value: get(request), done: false };
                  return obj9;
                }
              }
            }
          } else if (1 === c5) {
            c4 = 0;
            const obj10 = { type: "APEX_EXPERIMENTS_FETCH_FAILURE", unitId, request: fetchRequest };
            const obj6 = closure_130_1(closure_130_2[5]);
            obj6.dispatch(obj10);
          } else if (arg0 === 1) {
            c6 = 3;
            throw value;
          } else if (arg0 === 2) {
            c4 = 0;
            c6 = 3;
            return { value, done: true };
          } else {
            tmp = value;
            if (null != tmp) {
              if (null != tmp.body) {
                const obj12 = { type: "APEX_EXPERIMENTS_FETCH_SUCCESS", unitId, request: fetchRequest, experiments: tmp.body };
                obj = closure_130_1(closure_130_2[5]);
                obj.dispatch(obj12);
              }
              c4 = 0;
            }
            const obj13 = { type: "APEX_EXPERIMENTS_FETCH_FAILURE", unitId, request: fetchRequest };
            const obj3 = closure_130_1(closure_130_2[5]);
            obj3.dispatch(obj13);
          }
          c6 = 3;
          return { value: "IconComponent", done: "IconComponent" };
        } catch (tmp38) {
          closure_3 = tmp38;
          if (0 === c4) {
            c6 = 3;
            throw tmp38;
          } else {
            c5 = 1;
          }
        }
      }
    })();
  });
  return obj(...arguments);
};
obj = function _fetchInstallationExperiments() {
  let constants;
  obj = _asyncToGenerator(async (arg0, value) => {
    let closure_0;
    let obj6;
    let request;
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
        return { value: "IconComponent", done: "IconComponent" };
      }
    } else {
      let c4;
      try {
        let fetchRequest;
        let closure_1;
        let body2;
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
            let closure_2 = tmp;
            fetchRequest = undefined;
            closure_1 = undefined;
            body2 = undefined;
            let installation;
            let experiments;
            if (null == request) {
              let obj4 = ApexExperimentStore;
              if (!ApexExperimentStore.isFetching(apex_ApexTypes.INSTALLATION_UNIT_ID)) {
                if (!obj4.hasLoaded(apex_ApexTypes.INSTALLATION_UNIT_ID)) {
                  fetchRequest = obj4.createFetchRequest();
                  const obj5 = { type: "APEX_EXPERIMENTS_FETCH_START", unitId: apex_ApexTypes.INSTALLATION_UNIT_ID, request: fetchRequest };
                  const dispatch3 = DispatcherDefault.dispatch;
                  dispatch3(obj5);
                  c4 = 1;
                  const HTTP = HTTPUtils.HTTP;
                  request = { url: constants.APEX_EXPERIMENTS, query: obj6, rejectWithError: false };
                  obj6 = { surface: experiment.Experiment_Surface.APP };
                  const get = HTTP.get;
                  c5 = 2;
                  c6 = 1;
                  const obj7 = { value: get(request), done: false };
                  return obj7;
                }
              }
            }
          }
        } else if (1 === tmp4) {
          c4 = 0;
          const obj8 = { type: "APEX_EXPERIMENTS_FETCH_FAILURE", unitId: closure_130_0(closure_130_2[7]).INSTALLATION_UNIT_ID, request: fetchRequest };
          const dispatch2 = closure_130_1(closure_130_2[5]).dispatch;
          const tmp30 = closure_130_1(closure_130_2[5]);
          dispatch2(obj8);
        } else if (arg0 === 1) {
          c6 = 3;
          throw value;
        } else if (arg0 === 2) {
          c4 = 0;
          c6 = 3;
          const obj9 = { value, done: true };
          return obj9;
        } else {
          closure_1 = value;
          let body;
          if (closure_1 != null) {
            body = closure_1.body;
          }
          if (null != body) {
            body2 = closure_1.body;
            installation = body2.installation;
            experiments = closure_130_4(body2, closure_130_3);
            const Emitter = closure_130_1(closure_130_2[8]).Emitter;
            Emitter.batched(() => {
              const tmp = installation;
              if (tmp) {
                const obj2 = { type: "INSTALLATION_ID", installation };
                obj = closure_1(closure_2[5]);
                obj.dispatch(obj2);
              }
              const obj3 = closure_1(closure_2[5]);
              const obj4 = { type: "APEX_EXPERIMENTS_FETCH_SUCCESS", unitId: request(closure_2[7]).INSTALLATION_UNIT_ID, request, experiments };
              obj3.dispatch(obj4);
            });
          } else {
            obj = { type: "APEX_EXPERIMENTS_FETCH_FAILURE", unitId: closure_130_0(closure_130_2[7]).INSTALLATION_UNIT_ID, request: fetchRequest };
            const dispatch = closure_130_1(closure_130_2[5]).dispatch;
            const tmp10 = closure_130_1(closure_130_2[5]);
            const dispatchResult = dispatch(obj);
          }
          c4 = 0;
        }
        c6 = 3;
        return { value: "IconComponent", done: "IconComponent" };
      } catch (tmp52) {
        installation = tmp52;
        if (0 === c4) {
          c6 = 3;
          throw tmp52;
        } else {
          c5 = 1;
        }
      }
    }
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
