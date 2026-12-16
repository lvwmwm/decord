// Module ID: 7903
// Function ID: 7904
// Name: loadEmbeddedAppCSPForLaunch
// Dependencies: [5, 7904, 7905, 7906, 7911, 5504, 2]
// Exports: default, getLaunchCSPURL, prefetchEmbeddedAppCSPOnHover

// Module 7903 (loadEmbeddedAppCSPForLaunch)
import getURLForApplication from "getURLForApplication" /* 5504 */;
import EmbeddedAppFramePolicyExperiment from "EmbeddedAppFramePolicyExperiment" /* 7905 */;
import EmbeddedAppCSPActionCreators from "EmbeddedAppCSPActionCreators" /* 7906 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import EmbeddedAppCSPStore from "EmbeddedAppCSPStore" /* 7904 */;
import size from "module_2" /* 2 */;

const getURLForApplicationDefault = getURLForApplication;
let c2, c5, c6;

let obj = function _readForHover() {
  obj = _asyncToGenerator(async (arg0, value) => {
    let obj2;
    let closure_0 = arg0;
    if (c6 === 2) {
      c6 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp3 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj3 = { value, done: true };
        return obj3;
      } else {
        return { value: "IconComponent", done: "IconComponent" };
      }
    } else {
      let c4;
      try {
        c6 = 2;
        if (0 === c5) {
          if (arg0 === 1) {
            c6 = 3;
            throw value;
          } else if (arg0 === 2) {
            c6 = 3;
            const obj4 = { value, done: true };
            return obj4;
          } else {
            let closure_2 = tmp;
            let closure_1 = tmp4;
            set.add(closure_0);
            c4 = 2;
            c5 = 3;
            c6 = 1;
            const obj5 = { value: obj2.fetchEmbeddedAppCSP(closure_0), done: false };
            obj2 = EmbeddedAppCSPActionCreators;
            return obj5;
          }
        } else if (1 === c5) {
          c4 = 0;
          closure_130_7.delete(closure_0);
          throw closure_3;
        } else {
          if (2 === c5) {
            c4 = 1;
            closure_130_6.delete(closure_0);
          } else if (arg0 === 1) {
            c6 = 3;
            throw value;
          } else if (arg0 === 2) {
            c4 = 0;
            closure_130_7.delete(closure_0);
            c6 = 3;
            obj = { value, done: true };
            return obj;
          } else {
            c4 = 1;
          }
          c4 = 0;
          closure_130_7.delete(closure_0);
          c6 = 3;
          return { value: "IconComponent", done: "IconComponent" };
        }
      } catch (tmp32) {
        closure_3 = tmp32;
        if (0 === c4) {
          c6 = 3;
          throw tmp32;
        } else if (1 === tmp34) {
          c5 = 1;
        } else {
          c5 = 2;
        }
      }
    }
  });
  return obj(...arguments);
};
obj = function _loadEmbeddedAppCSPForLaunch() {
  let constants;
  let policy;
  obj = _asyncToGenerator(async (arg0, value) => {
    let closure_0 = arg0;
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
      let closure_3;
      try {
        let c1;
        let closure_2;
        let closure_4;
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
            let closure_1 = tmp23;
            closure_0 = undefined;
            c1 = undefined;
            closure_2 = undefined;
            closure_3 = undefined;
            closure_4 = undefined;
            const obj14 = EmbeddedAppFramePolicyExperiment;
            const tmp43 = closure_0;
            if (obj14.getIsEmbeddedAppFramePolicyEnabled("loadEmbeddedAppCSPForLaunch")) {
              const tmp29 = getLaunchRouterOrigin(tmp43);
              closure_0 = tmp29;
              if (null == tmp29) {
                c6 = 3;
                const obj4 = { value: constants.SKIPPED, done: true };
                return obj4;
              } else {
                const deleteResult = set.delete(tmp29);
                c1 = deleteResult;
                if (null != policy.getPolicy(tmp29)) {
                  let CACHED;
                  if (deleteResult) {
                    CACHED = tmp34.HOVER_PREFETCHED;
                  } else {
                    CACHED = tmp34.CACHED;
                  }
                  c6 = 3;
                  const obj6 = { value: CACHED, done: true };
                  return obj6;
                } else {
                  const obj8 = EmbeddedAppCSPActionCreators;
                  closure_2 = obj8.isEmbeddedAppCSPReadInFlight(tmp29);
                  closure_3 = set2.has(tmp29);
                  c4 = 1;
                  c5 = 2;
                  c6 = 1;
                  const obj7 = { value: readPolicyForLaunch(tmp29), done: false };
                  return obj7;
                }
              }
            } else {
              c6 = 3;
              const obj9 = { value: constants.SKIPPED, done: true };
              return obj9;
            }
          }
        } else if (1 === c5) {
          c4 = 0;
          let closure_5 = closure_3;
          const tmp19 = closure_3;
          if (tmp19) {
            const obj5 = closure_130_0(closure_130_2[3]);
            closure_4 = obj5.isEmbeddedAppCSPReadInFlight(closure_0);
            c5 = 3;
            c6 = 1;
            const obj10 = { value: closure_130_11(closure_0), done: false };
            return obj10;
          } else {
            throw tmp17;
          }
        } else if (2 === c5) {
          if (arg0 === 1) {
            c6 = 3;
            throw value;
          } else if (arg0 === 2) {
            c4 = 0;
            c6 = 3;
            const obj11 = { value, done: true };
            return obj11;
          } else {
            let FETCHED2;
            c4 = 0;
            const tmp10 = closure_2;
            if (tmp10) {
              let IN_FLIGHT;
              if (c1) {
                IN_FLIGHT = tmp15.HOVER_IN_FLIGHT;
              } else {
                IN_FLIGHT = tmp15.IN_FLIGHT;
              }
              FETCHED2 = IN_FLIGHT;
            } else {
              FETCHED2 = closure_130_5.FETCHED;
            }
            c6 = 3;
            const obj12 = { value: FETCHED2, done: true };
            return obj12;
          }
        } else if (arg0 === 1) {
          c6 = 3;
          throw value;
        } else if (arg0 === 2) {
          c6 = 3;
          const obj13 = { value, done: true };
          return obj13;
        } else {
          let FETCHED;
          if (closure_4) {
            FETCHED = tmp8.IN_FLIGHT;
          } else {
            FETCHED = tmp8.FETCHED;
          }
          c6 = 3;
          obj = { value: FETCHED, done: true };
          return obj;
        }
      } catch (tmp36) {
        closure_3 = tmp36;
        if (0 === c4) {
          c6 = 3;
          throw tmp36;
        } else {
          c5 = 1;
        }
      }
    }
  });
  return obj(...arguments);
};
function readPolicyForLaunch() {
  return obj(...arguments);
}
obj = function _readPolicyForLaunch() {
  obj = _asyncToGenerator(async function(arg0, value) {
    let obj2;
    let closure_0 = arg0;
    if (c4 === 2) {
      c4 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp3 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj3 = { value, done: true };
        return obj3;
      } else {
        return { value: "IconComponent", done: "IconComponent" };
      }
    } else {
      let c3;
      try {
        c4 = 2;
        if (0 === c2) {
          if (arg0 === 1) {
            c4 = 3;
            throw value;
          } else if (arg0 === 2) {
            c4 = 3;
            const obj4 = { value, done: true };
            return obj4;
          } else {
            let closure_1 = tmp;
            c3 = 1;
            c2 = 2;
            c4 = 1;
            const obj5 = { value: obj2.fetchEmbeddedAppCSP(closure_0), done: false };
            obj2 = EmbeddedAppCSPActionCreators;
            return obj5;
          }
        } else if (1 === tmp4) {
          c3 = 0;
          const self = this;
          const self2 = this;
          const tmp8 = closure_129_1(closure_129_2[4]);
          const tmp82 = new tmp8(closure_129_1(closure_129_2[4]).Reasons.CSP_UNAVAILABLE);
          throw tmp82;
        } else if (arg0 === 1) {
          c4 = 3;
          throw value;
        } else if (arg0 === 2) {
          c3 = 0;
          c4 = 3;
          obj = { value, done: true };
          return obj;
        } else {
          c3 = 0;
          c4 = 3;
          return { value: "IconComponent", done: "IconComponent" };
        }
      } catch (tmp15) {
        if (0 === c3) {
          c4 = 3;
          throw tmp15;
        } else {
          c2 = 1;
        }
      }
    }
  });
  return obj(...arguments);
};
function getLaunchRouterOrigin(arg0) {
  const tmp2 = getURLForApplicationDefault(arg0);
  let applicationRouterOrigin = null;
  if (null != tmp2) {
    obj = getURLForApplication;
    applicationRouterOrigin = obj.getApplicationRouterOrigin(tmp2);
  }
  return applicationRouterOrigin;
}
obj = { SKIPPED: "skipped", CACHED: "cached", IN_FLIGHT: "in_flight", FETCHED: "fetched", HOVER_PREFETCHED: "hover_prefetched", HOVER_IN_FLIGHT: "hover_in_flight" };
const set = new Set();
new Set();
const set2 = new Set();
let result = size.fileFinishedImporting("modules/embedded_apps/csp/loadEmbeddedAppCSPForLaunch.tsx");

export default function loadEmbeddedAppCSPForLaunch() {
  return obj(...arguments);
};
export const EmbeddedAppCSPSource = obj;
export function prefetchEmbeddedAppCSPOnHover(applicationId) {
  function readForHover() {
    return obj(...arguments);
  }
  const tmp2 = getURLForApplicationDefault(applicationId);
  let applicationRouterOrigin = null;
  if (null != tmp2) {
    obj = getURLForApplication;
    applicationRouterOrigin = obj.getApplicationRouterOrigin(tmp2);
  }
  const hasItem = null == applicationRouterOrigin || set2.has(applicationRouterOrigin);
  if (!hasItem) {
    const obj2 = EmbeddedAppFramePolicyExperiment;
    const tmp7 = require;
    if (obj2.getIsEmbeddedAppFramePolicyEnabled("prefetchEmbeddedAppCSPOnHover", { autoTrackExposure: false })) {
      let result = null != EmbeddedAppCSPStore.getPolicy(applicationRouterOrigin);
      if (!result) {
        const tmp7Result = tmp7(7906);
        result = tmp7Result.isEmbeddedAppCSPReadInFlight(applicationRouterOrigin);
      }
      if (!result) {
        set2.add(applicationRouterOrigin);
        set.add(applicationRouterOrigin);
        readForHover(applicationRouterOrigin);
      }
    }
  }
}
export function getLaunchCSPURL(arg0) {
  const tmp2 = getURLForApplicationDefault(arg0);
  let applicationRouterOrigin = null;
  if (null != tmp2) {
    obj = getURLForApplication;
    applicationRouterOrigin = obj.getApplicationRouterOrigin(tmp2);
  }
  let embeddedAppCSPURL = null;
  if (null != applicationRouterOrigin) {
    const obj2 = EmbeddedAppCSPActionCreators;
    embeddedAppCSPURL = obj2.getEmbeddedAppCSPURL(applicationRouterOrigin);
  }
  return embeddedAppCSPURL;
}
