// Module ID: 7906
// Function ID: 7907
// Name: EmbeddedAppCSPActionCreators
// Dependencies: [5, 1288, 7907, 572, 1245, 2]
// Exports: fetchEmbeddedAppCSP, isEmbeddedAppCSPReadInFlight

// Module 7906 (EmbeddedAppCSPActionCreators)
import HTTPUtils from "HTTPUtils" /* 1288 */;
import withTraceGrant from "withTraceGrant" /* 7907 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import size from "module_2" /* 2 */;

let closure_1, closure_2, closure_3;

function getEmbeddedAppCSPURL(applicationRouterOrigin) {
  return "" + applicationRouterOrigin + "/.discord/csp.json";
}
let obj = function _readPolicy() {
  obj = _asyncToGenerator(async (routerOrigin) => {
    let c5 = 0;
    let c6 = 0;
    let c4 = 0;
    return (async (arg0, value) => {
      let obj9;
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
          let body;
          c6 = 2;
          if (0 === c5) {
            if (arg0 === 1) {
              c6 = 3;
              throw value;
            } else if (arg0 === 2) {
              c6 = 3;
              return { value, done: true };
            } else {
              closure_2 = tmp;
              closure_1 = tmp4;
              body = undefined;
              c4 = 2;
              const HTTP = HTTPUtils.HTTP;
              const get = HTTP.get;
              const obj5 = { url: obj9.withTraceGrant(getEmbeddedAppCSPURL(routerOrigin)), rejectWithError: true, timeout: 5000 };
              c5 = 3;
              c6 = 1;
              obj9 = withTraceGrant;
              const obj6 = { value: get(obj5), done: false };
              return obj6;
            }
          } else if (1 === c5) {
            c4 = 0;
            closure_130_4.delete(routerOrigin);
            throw closure_3;
          } else if (2 === c5) {
            c4 = 1;
            closure_2 = closure_3;
            const obj4 = closure_130_1(closure_130_2[4]);
            obj4.captureException(closure_2);
            throw closure_2;
          } else if (arg0 === 1) {
            c6 = 3;
            throw value;
          } else if (arg0 === 2) {
            c4 = 0;
            closure_130_4.delete(routerOrigin);
            c6 = 3;
            return { value, done: true };
          } else {
            body = value.body;
            const obj8 = { type: "EMBEDDED_APP_CSP_FETCH_SUCCESS", routerOrigin, policy: body };
            obj = closure_130_1(closure_130_2[3]);
            obj.dispatch(obj8);
            c4 = 0;
            closure_130_4.delete(routerOrigin);
            c6 = 3;
            return { value: "IconComponent", done: "IconComponent" };
          }
        } catch (tmp38) {
          closure_3 = tmp38;
          if (0 === c4) {
            c6 = 3;
            throw tmp38;
          } else if (1 === tmp40) {
            c5 = 1;
          } else {
            c5 = 2;
          }
        }
      }
    })();
  });
  return obj(...arguments);
};
const map = new Map();
let result = size.fileFinishedImporting("modules/embedded_apps/csp/EmbeddedAppCSPActionCreators.tsx");

export const EMBEDDED_APP_CSP_READ_TIMEOUT_MS = 5000;
export { getEmbeddedAppCSPURL };
export function isEmbeddedAppCSPReadInFlight(applicationRouterOrigin) {
  return map.has(applicationRouterOrigin);
}
export function fetchEmbeddedAppCSP(arg0) {
  function readPolicy() {
    return obj(...arguments);
  }
  obj = map;
  let value = map.get(arg0);
  if (null == value) {
    const tmp2 = readPolicy(arg0);
    const result = obj.set(arg0, tmp2);
    value = tmp2;
  }
  return value;
}
