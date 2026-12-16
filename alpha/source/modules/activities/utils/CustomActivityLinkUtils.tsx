// Module ID: 15012
// Function ID: 15013
// Name: CustomActivityLinkUtils
// Dependencies: [5, 15013, 1071, 15015, 1288, 572, 13197, 5429, 2]
// Exports: getCustomActivityLinkParams, getCustomActivityLinkSession, getOrFetchCustomActivityLink

// Module 15012 (CustomActivityLinkUtils)
import Constants from "Constants" /* 1071 */;
import utils_FunctionUtils from "utils/FunctionUtils" /* 5429 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import CustomActivityLinksStore from "CustomActivityLinksStore" /* 15013 */;
import Dispatcher from "Dispatcher" /* 572 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, c2, c3, c4, closure_4, customId, dependencyMap;

function fetchCustomActivityLink() {
  return obj(...arguments);
}
let obj = function _fetchCustomActivityLink() {
  obj = _asyncToGenerator(async (arg0, value, arg2) => {
    let closure_2;
    let closure_0 = arg0;
    let closure_1 = value;
    signal = arg2;
    if (c3 === 2) {
      c3 = 3;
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
      try {
        c3 = 2;
        if (0 === c4) {
          if (arg0 === 1) {
            c3 = 3;
            throw value;
          } else if (arg0 === 2) {
            c3 = 3;
            const obj3 = { value, done: true };
            return obj3;
          } else {
            if (null != closure_0) {
              if (null != closure_1) {
                const obj13 = require("utils/CustomActivityLinkUtils");
                const result = obj13.decodeCustomActivityLink(tmp17);
                if (null == result) {
                  c3 = 3;
                  return { value: null, done: true };
                } else {
                  let obj5;
                  if (null != signal) {
                    const obj4 = { signal: signal.signal, failImmediatelyWhenRateLimited: true };
                    obj5 = obj4;
                  } else {
                    obj5 = {};
                  }
                  const type = result.type;
                  if (require("utils/CustomActivityLinkUtils").CustomLinkType.MANAGED === type) {
                    const HTTP2 = tmp20(tmp21[4]).HTTP;
                    const obj6 = { url: Endpoints.APPLICATION_MANAGED_ACTIVITY_LINK(closure_0, result.decodedLinkId), rejectWithError: false };
                    const get2 = HTTP2.get;
                    const merged = Object.assign(obj5);
                    c4 = 1;
                    c3 = 1;
                    const obj7 = { value: get2(obj6), done: false };
                    return obj7;
                  } else if (require("utils/CustomActivityLinkUtils").CustomLinkType.QUICK === type) {
                    const HTTP = tmp20(tmp21[4]).HTTP;
                    const obj8 = { url: Endpoints.APPLICATION_QUICK_ACTIVITY_LINK(closure_0, result.decodedLinkId), rejectWithError: false };
                    const get = HTTP.get;
                    const merged1 = Object.assign(obj5);
                    c4 = 2;
                    c3 = 1;
                    const obj9 = { value: get(obj8), done: false };
                    return obj9;
                  } else {
                    const type2 = result.type;
                    c3 = 3;
                    return { value: null, done: true };
                  }
                }
              }
            }
            c3 = 3;
            return { value: null, done: true };
          }
        } else if (1 === tmp3) {
          if (arg0 === 1) {
            c3 = 3;
            throw value;
          } else if (arg0 === 2) {
            c3 = 3;
            const obj10 = { value, done: true };
            return obj10;
          } else {
            c3 = 3;
            const obj11 = { value: value.body, done: true };
            return obj11;
          }
        } else if (arg0 === 1) {
          c3 = 3;
          throw value;
        } else if (arg0 === 2) {
          c3 = 3;
          const obj12 = { value, done: true };
          return obj12;
        } else {
          c3 = 3;
          obj = { value: value.body, done: true };
          return obj;
        }
      } catch (tmp12) {
        c3 = 3;
        throw tmp12;
      }
    }
  });
  return obj(...arguments);
};
obj = function _getCustomActivityLinkParams() {
  obj = _asyncToGenerator(async (arg0, arg1, arg2) => {
    let custom_id = arg0;
    let closure_1 = arg1;
    let closure_2 = arg2;
    let c5 = 0;
    let c7 = 0;
    let c6 = 0;
    return (async (arg0, value, arg2) => {
      let tmp11;
      if (c7 === 2) {
        c7 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp2 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          return { value, done: true };
        } else {
          return { value: "IconComponent", done: "IconComponent" };
        }
      } else {
        try {
          c7 = 2;
          if (0 === c5) {
            if (arg0 === 1) {
              c7 = 3;
              throw value;
            } else if (arg0 === 2) {
              c7 = 3;
              return { value, done: true };
            } else {
              closure_4 = tmp11;
              custom_id = undefined;
              customId = closure_2;
              const tmp16 = custom_id;
              if (closure_2 == null) {
                customId = undefined;
              }
              if (null == closure_1) {
                c7 = 3;
                return { value: { customId }, done: true };
              } else if (null != customId) {
                c7 = 3;
                return { value: { customId }, done: true };
              } else {
                c6 = 1;
                c5 = 2;
                c7 = 1;
                const obj8 = { value: fetchCustomActivityLink(tmp16, closure_1), done: false };
                return obj8;
              }
            }
          } else if (1 === tmp3) {
            c6 = 0;
            c7 = 3;
            return { value: { customId: "fileBytes" }, done: true };
          } else if (arg0 === 1) {
            c7 = 3;
            throw value;
          } else if (arg0 === 2) {
            c6 = 0;
            c7 = 3;
            return { value, done: true };
          } else {
            custom_id = value;
            if (null == custom_id) {
              obj = { customId: "fileBytes" };
            } else {
              obj = { customId: custom_id.custom_id };
            }
            c6 = 0;
            c7 = 3;
            return { value: obj, done: true };
          }
        } catch (tmp10) {
          tmp11 = c6;
          if (0 === c6) {
            c7 = 3;
            throw tmp10;
          } else {
            c5 = 1;
          }
        }
      }
    })();
  });
  return obj(...arguments);
};
function loadCustomActivityLink(id, linkId) {
  let closure_2;
  _require = id;
  let closure_1 = linkId;
  if (null != id) {
    if (null != linkId) {
      let obj3 = require("utils/CustomActivityLinkUtils");
      const result = obj3.decodeCustomActivityLink(linkId);
      const tmp16 = _require;
      if (null != result) {
        if (regex.test(result.decodedLinkId)) {
          const tmp = globalThis;
          const _HermesInternal = HermesInternal;
          const combined = "" + id + ":" + result.type + ":" + result.decodedLinkId;
          obj = map;
          const value = map.get(combined);
          if (null != value) {
            return value;
          } else if (obj.size >= 100) {
            let _Error = Error;
            let self = this;
            let self2 = this;
            let error = new Error("Automatic activity link lookup limit reached");
            return reject(error);
          } else {
            dependencyMap = closure_11;
            const signal = abortController.signal;
            const tmp16Result = tmp16(13197);
            const result1 = tmp16Result.queueMessageLinkFetch(signal(function*(arg0, value) {
              let closure_1;
              if (c3 === 2) {
                c3 = 3;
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
                try {
                  let link;
                  c3 = 2;
                  if (0 === c2) {
                    if (arg0 === 1) {
                      c3 = 3;
                      throw value;
                    } else if (arg0 === 2) {
                      c3 = 3;
                      const obj3 = { value, done: true };
                      return obj3;
                    } else {
                      link = undefined;
                      const obj4 = { signal };
                      c2 = 1;
                      c3 = 1;
                      const obj5 = { value: fetchCustomActivityLink(link, tmp, obj4), done: false };
                      return obj5;
                    }
                  } else if (arg0 === 1) {
                    c3 = 3;
                    throw value;
                  } else if (arg0 === 2) {
                    c3 = 3;
                    const obj6 = { value, done: true };
                    return obj6;
                  } else {
                    link = value;
                    if (closure_129_2 === closure_1_11) {
                      if (null == link) {
                        const _Error = Error;
                        const self = this;
                        const self2 = this;
                        const error = new Error("Activity link unavailable");
                        throw error;
                      } else {
                        const obj7 = { type: "CUSTOM_ACTIVITY_LINK_FETCH_SUCCESS", applicationId: closure_129_0, link };
                        obj = tmp(c2[5]);
                        obj.dispatch(obj7);
                      }
                    }
                    c3 = 3;
                    return { value: "IconComponent", done: "IconComponent" };
                  }
                } catch (tmp21) {
                  c3 = 3;
                  throw tmp21;
                }
              }
            }), signal);
            const result2 = obj.set(combined, result1);
            return result1;
          }
        }
      }
      const _Error2 = Error;
      const self3 = this;
      const self4 = this;
      const reject2 = Promise.reject;
      const error1 = new Error("Invalid activity link");
      return reject2(error1);
    }
  }
  const reject3 = Promise.reject;
  const error2 = new Error("appId or linkId null");
  return reject3(error2);
}
const Endpoints = Constants.Endpoints;
const re9 = /^\d{1,20}$/;
const map = new Map();
let closure_11 = 0;
let abortController = new AbortController();
const subscription = Dispatcher.subscribe("LOGOUT", () => {
  closure_11 = closure_11 + 1;
  abortController.abort();
  abortController = new AbortController();
  map.clear();
});
let result = size.fileFinishedImporting("modules/activities/utils/CustomActivityLinkUtils.tsx");

export { fetchCustomActivityLink };
export function getCustomActivityLinkParams() {
  return obj(...arguments);
}
export function getCustomActivityLinkSession() {
  return closure_11;
}
export { loadCustomActivityLink };
export function getOrFetchCustomActivityLink(id, linkId) {
  let one = CustomActivityLinksStore.getOne(id, linkId);
  if (null == one) {
    obj = utils_FunctionUtils;
    obj.ignoreErrors(loadCustomActivityLink(id, linkId));
    one = null;
  }
  return one;
}
