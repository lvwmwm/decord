// Module ID: 11151
// Function ID: 11152
// Name: captureConjureAppCover
// Dependencies: [5, 5552, 5553, 11152, 8034, 1500, 2]
// Exports: default

// Module 11151 (captureConjureAppCover)
import ConjureProjectTypes from "ConjureProjectTypes" /* 5553 */;
import conjurePreviewConnection from "conjurePreviewConnection" /* 11152 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5552 */;
import size from "module_2" /* 2 */;

let closure_4, closure_5, id, project, query;

let obj = function _captureConjureAppCover() {
  obj = _asyncToGenerator(async (arg0, arg1) => {
    let closure_0 = arg0;
    let refresh = arg1;
    let c6 = 0;
    let c7 = 0;
    return (async function(arg0, value) {
      let obj10;
      function projectHasFrameSurface(arg0) {
        let someResult;
        obj = project;
        project = project.getProject(arg0);
        let prop;
        if (project != null) {
          prop = project.preview_supported_surfaces;
        }
        if (prop == null) {
          prop = [];
        }
        const items = [...prop];
        let supported_surfaces;
        if (project != null) {
          supported_surfaces = project.supported_surfaces;
        }
        if (supported_surfaces == null) {
          supported_surfaces = [];
        }
        HermesBuiltin.arraySpread(items, supported_surfaces, tmp3);
        if (items.length > 0) {
          someResult = items.some((item) => set.has(item));
        } else {
          const integrationStatus = obj.getIntegrationStatus(arg0);
          let has_activity;
          if (integrationStatus != null) {
            has_activity = integrationStatus.has_activity;
          }
          someResult = true === has_activity;
        }
        return someResult;
      }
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
          let tmp16;
          let obj11;
          c7 = 2;
          if (0 === c6) {
            if (arg0 === 1) {
              c7 = 3;
              throw value;
            } else if (arg0 === 2) {
              c7 = 3;
              return { value, done: true };
            } else {
              closure_5 = tmp;
              id = undefined;
              query = undefined;
              closure_4 = undefined;
              tmp16 = null;
              const tmp52 = closure_0;
              if (projectHasFrameSurface(closure_0)) {
                let skipClientCapture;
                if (refresh != null) {
                  skipClientCapture = tmp53.skipClientCapture;
                }
                tmp16 = null;
                if (true !== skipClientCapture) {
                  c6 = 1;
                  c7 = 1;
                  const obj4 = { value: obj10.requestConjureCoverCapture(tmp52), done: false };
                  obj10 = conjurePreviewConnection;
                  return obj4;
                }
              }
            }
          } else if (1 === c6) {
            if (arg0 === 1) {
              c7 = 3;
              throw value;
            } else {
              tmp16 = value;
              if (arg0 === 2) {
                c7 = 3;
                return { value, done: true };
              }
            }
          } else {
            let readFileAsBase64;
            if (2 === c6) {
              if (arg0 === 1) {
                c7 = 3;
                throw value;
              } else if (arg0 === 2) {
                c7 = 3;
                return { value, done: true };
              } else {
                closure_4 = value;
                if (404 === closure_4.status) {
                  c7 = 3;
                  return { value: null, done: true };
                } else if (closure_4.ok) {
                  const tmp14 = closure_132_0(closure_132_1[5]);
                  query = tmp14;
                  readFileAsBase64 = tmp14.readFileAsBase64;
                  c6 = 3;
                  c7 = 1;
                  const obj7 = { value: closure_4.blob(), done: false };
                  return obj7;
                } else {
                  const _Error = Error;
                  const _HermesInternal = HermesInternal;
                  const self = this;
                  const self2 = this;
                  const error = new Error("cover screenshot failed (" + closure_4.status + ")");
                  throw error;
                }
              }
            } else if (arg0 === 1) {
              c7 = 3;
              throw value;
            } else if (arg0 === 2) {
              c7 = 3;
              return { value, done: true };
            } else {
              c7 = 3;
              obj = { value: readFileAsBase64(value), done: true };
              return obj;
            }
          }
          id = tmp16;
          query = {};
          if (null != id) {
            query.id = id;
          } else {
            refresh = undefined;
            if (refresh != null) {
              refresh = refresh.refresh;
            }
            if (true === refresh) {
              query.refresh = "1";
            }
          }
          const _Object = Object;
          const fetchConjureWorker = closure_132_0(closure_132_1[4]).fetchConjureWorker;
          closure_132_0(closure_132_1[4]);
          const tmp33 = closure_0;
          if (Object.keys(query).length > 0) {
            obj11 = { query };
            const obj9 = { query };
          } else {
            obj11 = {};
          }
          const obj12 = {};
          const merged = Object.assign(obj11);
          c6 = 2;
          c7 = 1;
          const obj13 = { value: fetchConjureWorker(tmp33, "/agent/cover-screenshot", obj12), done: false };
          return obj13;
        } catch (tmp43) {
          c7 = 3;
          throw tmp43;
        }
      }
    })();
  });
  return obj(...arguments);
};
let items = [ConjureProjectTypes.ConjureSupportedSurface.ACTIVITY, ConjureProjectTypes.ConjureSupportedSurface.APP_CHANNEL, ConjureProjectTypes.ConjureSupportedSurface.VOICE_CHANNEL];
const set = new Set(items);
const result = size.fileFinishedImporting("modules/conjure/identity/captureConjureAppCover.tsx");

export default function captureConjureAppCover() {
  return obj(...arguments);
};
