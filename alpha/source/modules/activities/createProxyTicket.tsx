// Module ID: 7916
// Function ID: 7917
// Name: createProxyTicket
// Dependencies: [5, 502, 1071, 7911, 5482, 1288, 7912, 5484, 5391, 7910, 2]
// Exports: createProxyTicket, getProxyTicketURL, prefetchProxyTicket

// Module 7916 (createProxyTicket)
import Constants from "Constants" /* 1071 */;
import HTTPUtils from "HTTPUtils" /* 1288 */;
import EmbeddedSurfaceType from "EmbeddedSurfaceType" /* 5482 */;
import getURLForApplicationDefault from "getURLForApplication" /* 5484 */;
import FrameTraceGrantConstants from "FrameTraceGrantConstants" /* 7911 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;
import size from "module_2" /* 2 */;

let c10, c11, c8;

function canReuse(monotonic) {
  let tmp = performance.now() <= monotonic.monotonic;
  if (tmp) {
    const _Date = Date;
    tmp = Date.now() <= monotonic.wall;
  }
  return tmp;
}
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
  obj = _asyncToGenerator(async (arg0, value, arg2, arg3, arg4) => {
    let closure_0 = arg0;
    let closure_1 = value;
    let closure_2 = arg2;
    let closure_3 = arg3;
    let closure_4 = arg4;
    if (c11 === 2) {
      c11 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp3 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj2 = { value, done: true };
        return obj2;
      } else {
        return { value: "JSON", done: "+95" };
      }
    } else {
      let c9;
      try {
        let ticket;
        let value2;
        c11 = 2;
        if (0 === c10) {
          if (arg0 === 1) {
            c11 = 3;
            throw value;
          } else if (arg0 === 2) {
            c11 = 3;
            const obj3 = { value, done: true };
            return obj3;
          } else {
            let closure_8 = tmp;
            let closure_7 = tmp4;
            closure_3 = undefined;
            ticket = undefined;
            let reuseUntil;
            if (null == closure_3) {
              if (closure_2 !== EmbeddedSurfaceType.EmbeddedSurfaceType.DEMO) {
                const tmp47 = prefetchKey(closure_0, closure_1, closure_2);
                value = map.get(tmp47);
                map.delete(tmp47);
                if (null != value) {
                  c9 = 1;
                  c10 = 4;
                  c11 = 1;
                  const obj4 = { value, done: false };
                  return obj4;
                }
              }
            }
            value2 = {};
            c10 = 1;
            c11 = 1;
            const obj5 = { value: mintProxyTicket(closure_0, closure_1, closure_2, closure_3, closure_4), done: false };
            return obj5;
          }
        } else if (1 === c10) {
          if (arg0 === 1) {
            c11 = 3;
            throw value;
          } else if (arg0 === 2) {
            c11 = 3;
            const obj6 = { value, done: true };
            return obj6;
          } else {
            value2.ticket = value.ticket;
            value2.prefetched = false;
            c11 = 3;
            const obj7 = { value: value2, done: true };
            return obj7;
          }
        } else if (2 === c10) {
          c9 = 0;
        } else if (3 === c10) {
          if (arg0 === 1) {
            c11 = 3;
            throw value;
          } else if (arg0 === 2) {
            c11 = 3;
            const obj8 = { value, done: true };
            return obj8;
          } else {
            value.ticket = value.ticket;
            value.prefetched = false;
            c11 = 3;
            const obj9 = { value, done: true };
            return obj9;
          }
        } else if (arg0 === 1) {
          c11 = 3;
          throw value;
        } else if (arg0 === 2) {
          c9 = 0;
          c11 = 3;
          const obj10 = { value, done: true };
          return obj10;
        } else {
          closure_3 = value;
          ticket = closure_3.ticket;
          reuseUntil = closure_3.reuseUntil;
          if (null != ticket) {
            obj = { ticket, prefetched: true };
            c9 = 0;
            c11 = 3;
            const obj11 = { value: obj, done: true };
            return obj11;
          }
          c9 = 0;
        }
        value = {};
        c10 = 3;
        c11 = 1;
        const obj12 = { value: closure_136_14(closure_0, closure_1, closure_2), done: false };
        return obj12;
      } catch (tmp29) {
        if (0 === c9) {
          c11 = 3;
          throw tmp29;
        } else {
          c10 = 2;
        }
      }
    }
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
        return { value: "JSON", done: "+95" };
      }
    } else {
      let c6;
      try {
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
            closure_1 = undefined;
            closure_2 = undefined;
            const tmp79 = prefetchKey(closure_0, closure_1, closure_2);
            const tmp75 = closure_0;
            closure_0 = tmp79;
            value = map.get(tmp79);
            const tmp76 = closure_1;
            const tmp77 = closure_2;
            if (!(value instanceof Promise)) {
              let reuseUntil;
              if (value != null) {
                reuseUntil = value.reuseUntil;
              }
              const tmp59 = mintProxyTicket(tmp75, tmp76, tmp77);
              closure_2 = tmp59;
              const result = map.set(tmp79, tmp59);
              c6 = 1;
              c7 = 2;
              c8 = 1;
              const obj4 = { value: tmp59, done: false };
              return obj4;
            }
            c8 = 3;
            const obj5 = { value: { alreadyPrefetched: true }, done: true };
            return obj5;
          }
        } else if (1 === c7) {
          c6 = 0;
          const tmp38 = closure_5;
          if (closure_132_7.get(closure_0) === closure_2) {
            let reuseUntil1;
            if (closure_1 != null) {
              reuseUntil1 = closure_1.reuseUntil;
            }
            if (null != reuseUntil1) {
              const result1 = closure_132_7.set(closure_0, closure_1);
            } else {
              closure_132_7.delete(closure_0);
            }
          }
          throw tmp38;
        } else if (arg0 === 1) {
          c8 = 3;
          throw value;
        } else if (arg0 === 2) {
          c6 = 0;
          if (closure_132_7.get(closure_0) === closure_2) {
            let reuseUntil2;
            if (closure_1 != null) {
              reuseUntil2 = closure_1.reuseUntil;
            }
            if (null != reuseUntil2) {
              const result2 = closure_132_7.set(closure_0, closure_1);
            } else {
              closure_132_7.delete(closure_0);
            }
          }
          c8 = 3;
          const obj6 = { value, done: true };
          return obj6;
        } else {
          closure_1 = value;
          c6 = 0;
          if (closure_132_7.get(closure_0) === closure_2) {
            let reuseUntil3;
            if (closure_1 != null) {
              reuseUntil3 = closure_1.reuseUntil;
            }
            if (null != reuseUntil3) {
              const result3 = closure_132_7.set(closure_0, closure_1);
            } else {
              closure_132_7.delete(closure_0);
            }
          }
          c8 = 3;
          obj = { value: { alreadyPrefetched: false }, done: true };
          return obj;
        }
      } catch (tmp62) {
        closure_5 = tmp62;
        if (0 === c6) {
          c8 = 3;
          throw tmp62;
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
  obj = _asyncToGenerator(async (arg0, channel_id, surface, arg3, share_ticket) => {
    let closure_5;
    let config = arg0;
    let closure_3 = arg3;
    let c6 = 0;
    let c7 = 0;
    return (async (arg0, value, arg2, arg3, arg4) => {
      let date;
      let tmp9;
      function prewarmApplication(arg0) {
        const tmp = closure_1_16(arg0);
        if (null != tmp) {
          const _fetch = fetch;
          const ignoreErrors = config(surface[8]).ignoreErrors;
          config(surface[8]);
          obj = config(surface[9]);
          ignoreErrors(fetch(obj.withTraceGrant(tmp), { method: "GET", mode: "no-cors", credentials: "omit" }));
        }
      }
      function getTraceGrantHeaders() {
        obj = config(surface[6]);
        const launchTraceGrant = obj.getLaunchTraceGrant();
        if (null != launchTraceGrant) {
          const obj2 = {};
          obj2[closure_1_6] = launchTraceGrant;
          return obj2;
        }
      }
      if (surface !== EmbeddedSurfaceType.EmbeddedSurfaceType.DEMO) {
        prewarmApplication(config);
      }
      const obj4 = { use_stateless_ticket: true };
      if (null != closure_3) {
        ({ channelId: obj5.invite_channel_id, messageId: obj5.invite_message_id } = closure_3);
      }
      if (null != channel_id) {
        obj4.channel_id = channel_id;
      }
      if (null != surface) {
        obj4.surface = surface;
        const tmp15 = tmp30 === tmp33(tmp34[4]).EmbeddedSurfaceType.DEMO && null != tmp32;
        if (tmp15) {
          obj4.share_ticket = share_ticket;
        }
      }
      const tmp16 = getTraceGrantHeaders();
      const HTTP = tmp33(tmp34[5]).HTTP;
      const request = { url: Endpoints.APPLICATION_PROXY_TICKET(config), body: obj4, headers: tmp16, rejectWithError: true };
      const post = HTTP.post;
      config = await post(request);
      const _Date2 = Date;
      const headers = config.headers;
      const parsed = Date.parse(config.body.expires_at);
      const _Date3 = Date;
      if (headers != null) {
        date = headers.date;
      }
      channel_id = parsed - parse(date) - 15000;
      obj = { ticket: config.body.ticket, reuseUntil: tmp9 };
      const _Number = Number;
      tmp9 = null;
      if (Number.isFinite(channel_id)) {
        const _performance = performance;
        const _Date = Date;
        tmp9 = { monotonic: performance.now() + channel_id, wall: Date.now() + channel_id };
        ({ monotonic: performance.now() + channel_id, wall: Date.now() + channel_id });
      }
      return obj;
    })();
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
export function getProxyTicketURL(arg0) {
  obj = HTTPUtils;
  const aPIBaseURL = obj.getAPIBaseURL();
  return aPIBaseURL + Endpoints.APPLICATION_PROXY_TICKET(arg0);
}
export { getPrewarmURL };
