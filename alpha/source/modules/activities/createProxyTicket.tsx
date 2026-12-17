// Module ID: 7930
// Function ID: 7931
// Name: createProxyTicket
// Dependencies: [5, 502, 1071, 7923, 5508, 1288, 7924, 5510, 5434, 7922, 2]
// Exports: createProxyTicket, getProxyTicketURL, prefetchProxyTicket, rememberProxyTicket

// Module 7930 (createProxyTicket)
import Constants from "Constants" /* 1071 */;
import HTTPUtils from "HTTPUtils" /* 1288 */;
import EmbeddedSurfaceType from "EmbeddedSurfaceType" /* 5508 */;
import getURLForApplicationDefault from "getURLForApplication" /* 5510 */;
import FrameTraceGrantConstants from "FrameTraceGrantConstants" /* 7923 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;
import size from "module_2" /* 2 */;

let c7, c8, channel_id, closure_5, closure_7, closure_8, set, share_ticket, surface, value2;

let obj = function _createProxyTicket() {
  obj = _asyncToGenerator(async (arg0, arg1, arg2, arg3) => {
    let c4;
    let c5;
    let closure_0 = arg0;
    let closure_1 = arg1;
    let closure_2 = arg2;
    let closure_3 = arg3;
    await takeProxyTicket(closure_0, closure_1, closure_2, closure_3);
    return arg1.ticket;
  });
  return obj(...arguments);
};
function takeProxyTicket() {
  return obj(...arguments);
}
obj = function _takeProxyTicket() {
  obj = _asyncToGenerator(async (arg0, arg1, arg2, ticket, arg4) => {
    let closure_0 = arg0;
    let closure_1 = arg1;
    let closure_2 = arg2;
    let closure_4 = arg4;
    let c10 = 0;
    let c11 = 0;
    let c9 = 0;
    return (async (arg0, value, arg2, arg3, arg4) => {
      if (c11 === 2) {
        c11 = 3;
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
          c11 = 2;
          if (0 === c10) {
            if (arg0 === 1) {
              c11 = 3;
              throw value;
            } else if (arg0 === 2) {
              c11 = 3;
              return { value, done: true };
            } else {
              closure_8 = tmp;
              closure_7 = tmp4;
              ticket = undefined;
              if (null == ticket) {
                if (closure_2 !== EmbeddedSurfaceType.EmbeddedSurfaceType.DEMO) {
                  const tmp40 = prefetchKey(closure_0, closure_1, closure_2);
                  value = map.get(tmp40);
                  map.delete(tmp40);
                  if (null != value) {
                    const _Date = Date;
                    if (value.expiresAt > Date.now()) {
                      c9 = 1;
                      c10 = 4;
                      c11 = 1;
                      return { value: value.ticket, done: false };
                    }
                  }
                }
              }
              value2 = {};
              c10 = 1;
              c11 = 1;
              const obj5 = { value: mintProxyTicket(closure_0, closure_1, closure_2, ticket, closure_4), done: false };
              return obj5;
            }
          } else if (1 === c10) {
            if (arg0 === 1) {
              c11 = 3;
              throw value;
            } else if (arg0 === 2) {
              c11 = 3;
              return { value, done: true };
            } else {
              value2.ticket = value;
              value2.prefetched = false;
              c11 = 3;
              return { value: value2, done: true };
            }
          } else if (2 === c10) {
            c9 = 0;
          } else if (3 === c10) {
            if (arg0 === 1) {
              c11 = 3;
              throw value;
            } else if (arg0 === 2) {
              c11 = 3;
              return { value, done: true };
            } else {
              value.ticket = value;
              value.prefetched = false;
              c11 = 3;
              return { value, done: true };
            }
          } else if (arg0 === 1) {
            c11 = 3;
            throw value;
          } else if (arg0 === 2) {
            c9 = 0;
            c11 = 3;
            return { value, done: true };
          } else {
            ticket = value;
            if (null != ticket) {
              c9 = 0;
              c11 = 3;
              return { value: { ticket, prefetched: true }, done: true };
            } else {
              c9 = 0;
            }
          }
          value = {};
          c10 = 3;
          c11 = 1;
          const obj12 = { value: closure_136_13(closure_0, closure_1, closure_2), done: false };
          return obj12;
        } catch (tmp25) {
          if (0 === c9) {
            c11 = 3;
            throw tmp25;
          } else {
            c10 = 2;
          }
        }
      }
    })();
  });
  return obj(...arguments);
};
obj = function _prefetchProxyTicket() {
  obj = _asyncToGenerator(async (arg0, value, arg2) => {
    let closure_0 = arg0;
    let closure_1 = value;
    let closure_2 = arg2;
    if (c8 === 2) {
      c8 = 3;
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
      let c6;
      try {
        let obj5;
        c8 = 2;
        if (0 === c7) {
          if (arg0 === 1) {
            c8 = 3;
            throw value;
          } else if (arg0 === 2) {
            c8 = 3;
            const obj3 = { value, done: true };
            return obj3;
          } else {
            let closure_4 = tmp;
            let closure_3 = tmp4;
            closure_0 = undefined;
            obj5 = undefined;
            const tmp35 = prefetchKey(closure_0, closure_1, closure_2);
            const tmp31 = closure_0;
            closure_0 = tmp35;
            value = map.get(tmp35);
            const tmp32 = closure_1;
            const tmp33 = closure_2;
            if (null != value) {
              const _Date = Date;
              if (value.expiresAt > Date.now()) {
                c8 = 3;
                const obj4 = { value: { alreadyPrefetched: true }, done: true };
                return obj4;
              }
            }
            const tmp20 = mintProxyTicket(tmp31, tmp32, tmp33);
            obj5 = { ticket: tmp20, expiresAt: Date.now() + 60000 };
            const _Date2 = Date;
            const result = map.set(tmp35, obj5);
            c6 = 1;
            c7 = 2;
            c8 = 1;
            const obj6 = { value: tmp20, done: false };
            return obj6;
          }
        } else if (1 === c7) {
          c6 = 0;
          closure_2 = closure_5;
          if (closure_132_7.get(closure_0) === obj5) {
            closure_132_7.delete(closure_0);
          }
          throw closure_2;
        } else if (arg0 === 1) {
          c8 = 3;
          throw value;
        } else if (arg0 === 2) {
          c6 = 0;
          c8 = 3;
          const obj7 = { value, done: true };
          return obj7;
        } else {
          c6 = 0;
          c8 = 3;
          obj = { value: { alreadyPrefetched: false }, done: true };
          return obj;
        }
      } catch (tmp23) {
        closure_5 = tmp23;
        if (0 === c6) {
          c8 = 3;
          throw tmp23;
        } else {
          c7 = 1;
        }
      }
    }
  });
  return obj(...arguments);
};
function prefetchKey(arg0, arg1, arg2) {
  let str = arg1;
  const items = [AuthenticationStore.getId(), arg0, , ];
  if (arg1 == null) {
    str = "";
  }
  let str2 = arg2;
  items[2] = str;
  if (arg2 == null) {
    str2 = "";
  }
  items[3] = str2;
  return items.join(":");
}
function mintProxyTicket() {
  return obj(...arguments);
}
obj = function _mintProxyTicket() {
  obj = _asyncToGenerator(async (arg0, arg1, arg2, arg3, arg4) => {
    let c5;
    let c6;
    let closure_1;
    let closure_2;
    let closure_4;
    function prewarmApplication(arg0) {
      const tmp = closure_1_15(arg0);
      if (null != tmp) {
        const _fetch = fetch;
        const ignoreErrors = closure_1_0(closure_1_2[8]).ignoreErrors;
        closure_1_0(closure_1_2[8]);
        obj = closure_1_0(closure_1_2[9]);
        ignoreErrors(fetch(obj.withTraceGrant(tmp), { method: "GET", mode: "no-cors", credentials: "omit" }));
      }
    }
    function getTraceGrantHeaders() {
      obj = closure_1_0(closure_1_2[6]);
      const launchTraceGrant = obj.getLaunchTraceGrant();
      if (null != launchTraceGrant) {
        const obj2 = {};
        obj2[closure_1_6] = launchTraceGrant;
        return obj2;
      }
    }
    let closure_0 = arg0;
    channel_id = arg1;
    surface = arg2;
    let closure_3 = arg3;
    share_ticket = arg4;
    if (surface !== EmbeddedSurfaceType.EmbeddedSurfaceType.DEMO) {
      const tmp4 = prewarmApplication(tmp13);
    }
    const obj5 = { use_stateless_ticket: true };
    if (null != closure_3) {
      ({ channelId: obj3.invite_channel_id, messageId: obj3.invite_message_id } = closure_3);
    }
    if (null != channel_id) {
      obj5.channel_id = channel_id;
    }
    if (null != surface) {
      obj5.surface = surface;
      const tmp6 = tmp15 === tmp18(tmp19[4]).EmbeddedSurfaceType.DEMO && null != tmp17;
      if (tmp6) {
        obj5.share_ticket = share_ticket;
      }
    }
    const tmp7 = getTraceGrantHeaders();
    const HTTP = tmp18(tmp19[5]).HTTP;
    const request = { url: Endpoints.APPLICATION_PROXY_TICKET(closure_0), body: obj5, headers: tmp7, rejectWithError: true };
    const post = HTTP.post;
    await post(request);
    return arg1.body.ticket;
  });
  return obj(...arguments);
};
function getPrewarmURL(arg0) {
  const tmp = getURLForApplicationDefault(arg0);
  if (null == tmp) {
    return null;
  } else {
    try {
      const _URL = URL;
      const self = this;
      const self2 = this;
      const str2 = new URL("/.discord/prewarm", tmp);
      return str2.toString();
    } catch (err) {
      return null;
    }
  }
}
const Endpoints = Constants.Endpoints;
const TRACE_GRANT_HEADER = FrameTraceGrantConstants.TRACE_GRANT_HEADER;
const map = new Map();
let result = size.fileFinishedImporting("modules/activities/createProxyTicket.tsx");

export function createProxyTicket() {
  return obj(...arguments);
}
export { takeProxyTicket };
export function prefetchProxyTicket() {
  return obj(...arguments);
}
export function rememberProxyTicket(proxy_ticket, id, CONJURE_UNKNOWN_CHANNEL, APP_CHANNEL) {
  let str = CONJURE_UNKNOWN_CHANNEL;
  const items = [, , , ];
  set = map.set;
  items[0] = AuthenticationStore.getId();
  items[1] = id;
  if (CONJURE_UNKNOWN_CHANNEL == null) {
    str = "";
  }
  let str2 = APP_CHANNEL;
  items[2] = str;
  if (APP_CHANNEL == null) {
    str2 = "";
  }
  items[3] = str2;
  obj = { ticket: Promise.resolve(proxy_ticket), expiresAt: Date.now() + 60000 };
  const joined = items.join(":");
  const result = set(joined, obj);
}
export function getProxyTicketURL(arg0) {
  obj = HTTPUtils;
  const aPIBaseURL = obj.getAPIBaseURL();
  return aPIBaseURL + Endpoints.APPLICATION_PROXY_TICKET(arg0);
}
export { getPrewarmURL };
