// Module ID: 7779
// Function ID: 7780
// Name: SpotifyActionCreators
// Dependencies: [5, 7780, 7778, 1071, 5085, 1287, 1088, 1492, 572, 1381, 7781, 2]
// Exports: fetchIsSpotifyProtocolRegistered, getDevices, getProfile, pause, play, setActiveDevice, subscribePlayerStateNotifications

// Module 7779 (SpotifyActionCreators)
import DispatcherDefault from "Dispatcher" /* 572 */;
import HTTPUtils from "HTTPUtils" /* 1287 */;
import PlatformUtils from "PlatformUtils" /* 1381 */;
import retryAsyncDefault from "retryAsync" /* 1492 */;
import GameUtilsDefault from "GameUtils" /* 7781 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import SpotifyProtocolStore from "SpotifyProtocolStore" /* 7780 */;
import SpotifyConstants from "SpotifyConstants" /* 7778 */;
import Constants from "Constants" /* 1071 */;
import size from "module_2" /* 2 */;

let dependencyMap, importDefault;

let c9;
let hasOwnProperty;
let metroImportAll;
let metroImportDefault;
let metroRequire;
function apiRequest(fn, arg1, arg2, arg3) {
  let num;
  const f93825 = (status) => {
    let rejectResult = status;
    if (202 === status.status) {
      rejectResult = Promise.reject(status);
    }
    return rejectResult;
  };
  const f93826 = (error) => {
    let tmp = true !== obj.onlyRetryOnAuthorizationErrors;
    if (tmp) {
      let num = 202;
      tmp = 202 === error.status;
    }
    if (401 === error.status) {
      let nextPromise2;
      let tmp2 = closure_3;
      let num2 = 0;
      if (closure_3 > 0) {
        let timeoutPromiseResult;
        let num3 = 202;
        if (202 === error.status) {
          let tmp5 = closure_2_0;
          let tmp6 = closure_2_2;
          obj = closure_2_0(closure_2_2[4]);
          let num4 = 5000;
          timeoutPromiseResult = obj.timeoutPromise(5000);
        } else {
          let tmp4 = globalThis;
          let _Promise = Promise;
          timeoutPromiseResult = Promise.resolve();
        }
        let nextPromise = timeoutPromiseResult.then(() => closure_2_11(closure_1_1));
        let nextPromise1 = nextPromise.then(f128415);
        nextPromise2 = nextPromise1.then((result) => {
          closure_0 = result;
          const promise = new Promise((arg0) => {
            closure_0 = arg0;
            return setImmediate(() => closure_0(closure_0));
          });
          return promise;
        });
      }
      return nextPromise2;
    }
    nextPromise2 = Promise.reject(error);
  };
  let closure_0 = fn;
  let closure_1 = arg1;
  obj = { headers: { authorization: "Bearer " + arg2 } };
  const merged = Object.assign(arg3);
  ({ authorization: "Bearer " + arg2 });
  const promise = fn(obj);
  const nextPromise = promise.then(f93825);
  return nextPromise.catch(f93826);
}
function getAccessToken() {
  return obj(...arguments);
}
let obj = function _getAccessToken() {
  obj = _asyncToGenerator(async (accountId) => {
    let closure_2;
    let c3 = 0;
    let c4 = 0;
    return (async (arg0, value) => {
      let constants;
      if (arg0 === 1) {
        throw value;
      }
      if (arg0 === 2) {
        return value;
      }
      let obj4 = {
        maxAttempts: Infinity,
        isRetryable(body) {
          body = body.body;
          let code;
          if (body != null) {
            code = body.code;
          }
          return code !== constants.CONNECTION_REVOKED && 429 === body.status;
        },
        delayMs() {
          return 0;
        },
        retryAfterMs(headers) {
          const NumberResult = Number(headers.headers["retry-after"]);
          const result = NumberResult * closure_1_1(closure_1_2[6]).Millis.SECOND;
          let num = 5000;
          if (!isNaN(result)) {
            num = 5000;
            if (0 !== result) {
              num = result;
            }
          }
          return num;
        }
      };
      const tmp20 = retryAsyncDefault;
      await tmp20(_asyncToGenerator(async (arg0, value) => {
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
            return { value: "IconComponent", done: "IconComponent" };
          }
        } else {
          try {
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
                closure_0 = tmp4;
                c3 = 1;
                const HTTP = closure_0(access_token[5]).HTTP;
                const obj5 = { url: closure_1_8.CONNECTION_ACCESS_TOKEN(constants2.SPOTIFY, closure_0), oldFormErrors: true, rejectWithError: false };
                const get = HTTP.get;
                c4 = 2;
                c5 = 1;
                const obj6 = { value: get(obj5), done: false };
                return obj6;
              }
            } else if (1 === c4) {
              c3 = 0;
              closure_0 = access_token;
              const body = closure_0.body;
              let code;
              if (body != null) {
                code = body.code;
              }
              if (code === constants.CONNECTION_REVOKED) {
                const obj7 = { type: "SPOTIFY_ACCOUNT_ACCESS_TOKEN_REVOKE", accountId: closure_129_0 };
                const obj3 = tmp(access_token[8]);
                obj3.dispatch(obj7);
              }
              throw closure_0;
            } else if (arg0 === 1) {
              c5 = 3;
              throw value;
            } else if (arg0 === 2) {
              c3 = 0;
              c5 = 3;
              const obj8 = { value, done: true };
              return obj8;
            } else {
              c3 = 0;
              c5 = 3;
              obj = { value, done: true };
              return obj;
            }
          } catch (tmp19) {
            access_token = tmp19;
            if (0 === c3) {
              c5 = 3;
              throw tmp19;
            } else {
              c4 = 1;
            }
          }
        }
      }), obj4);
      let access_token = value.body.access_token;
      obj = closure_130_1(closure_130_2[8]);
      let obj7 = { type: "SPOTIFY_ACCOUNT_ACCESS_TOKEN", accountId, accessToken: access_token };
      obj.dispatch(obj7);
      return value;
    })();
  });
  return obj(...arguments);
};
({ SPOTIFY_APP_PROTOCOL: hasOwnProperty, SpotifyEndpoints: metroRequire } = SpotifyConstants);
({ AbortCodes: metroImportDefault, Endpoints: metroImportAll, PlatformTypes: c9 } = Constants);
obj = { get: apiRequest.bind(null, HTTPUtils.HTTP.get), put: apiRequest.bind(null, HTTPUtils.HTTP.put) };
let result = size.fileFinishedImporting("modules/spotify/SpotifyActionCreators.tsx");

export const SpotifyAPI = obj;
export { getAccessToken };
export function subscribePlayerStateNotifications(accountId, accessToken, connectionId) {
  let connection_id;
  let closure_0 = accountId;
  importDefault = accessToken;
  dependencyMap = connectionId;
  let num = arg3;
  if (arg3 === undefined) {
    num = 2;
  }
  obj = {
    maxAttempts: Math.max(num, 0) + 1,
    delayMs() {
      return 5000;
    }
  };
  const tmp = retryAsyncDefault;
  return tmp(() => {
    const request = { url: metroRequire.NOTIFICATIONS_PLAYER, query: obj };
    obj = { connection_id };
    return obj.put(accountId, accessToken, request);
  }, obj);
}
export function getProfile(accountId, arg1) {
  obj = { url: closure_6.PROFILE };
  const value = obj.get(accountId, arg1, obj);
  return value.then((body) => {
    obj = DispatcherDefault;
    const obj2 = { type: "SPOTIFY_PROFILE_UPDATE", accountId, isPremium: "premium" === body.body.product };
    obj.dispatch(obj2);
    return body;
  });
}
export function getDevices(accountId, accessToken) {
  obj = { url: closure_6.PLAYER_DEVICES };
  const value = obj.get(accountId, accessToken, obj);
  return value.then((body) => {
    if (body.body) {
      const obj2 = { type: "SPOTIFY_SET_DEVICES", accountId, devices: body.body.devices };
      obj = DispatcherDefault;
      obj.dispatch(obj2);
    }
    return body;
  });
}
export function play(arg0, arg1, sync_id, TRACK) {
  let c5;
  let contextUri;
  let num;
  let obj2;
  let tmp4;
  let tmp5;
  let closure_0 = arg0;
  let closure_1 = arg1;
  const id = sync_id;
  obj = arg4;
  if (arg4 === undefined) {
    obj = {};
  }
  c5 = undefined;
  const PLAYER_OPENResult = closure_6.PLAYER_OPEN(TRACK, sync_id, false);
  const deviceId = obj.deviceId;
  const position = obj.position;
  ({ contextUri, repeat: c5 } = obj);
  let request = { url: closure_6.PLAYER_PLAY, query: { device_id: deviceId }, body: obj2 };
  let tmp3;
  const tmp2 = obj;
  let put = obj.put;
  if (null != contextUri) {
    tmp3 = contextUri;
  }
  obj2 = { context_uri: tmp3, uris: tmp4, offset: tmp5, position_ms: num };
  tmp4 = undefined;
  if (null == contextUri) {
    const items = [PLAYER_OPENResult];
    tmp4 = items;
  }
  tmp5 = undefined;
  if (null != contextUri) {
    tmp5 = { uri: PLAYER_OPENResult };
    const obj3 = { uri: PLAYER_OPENResult };
  }
  num = 0;
  if (null != position) {
    num = position;
  }
  let putResult = put(arg0, arg1, request);
  const nextPromise = putResult.then((result) => {
    let str;
    let putResult = result;
    if (null != c5) {
      const request = { url: metroRequire.PLAYER_REPEAT, query: obj };
      obj = { device_id: deviceId, state: str };
      str = "off";
      const put = obj.put;
      const tmp4 = closure_0;
      const tmp5 = closure_1;
      if (tmp2) {
        str = "context";
      }
      putResult = put(tmp4, tmp5, request);
    }
    return putResult;
  });
  return nextPromise.then((result) => {
    let num;
    obj = { type: "SPOTIFY_PLAYER_PLAY", id, position: num };
    num = 0;
    const dispatch = DispatcherDefault.dispatch;
    DispatcherDefault;
    if (null != position) {
      num = position;
    }
    dispatch(obj);
    return result;
  });
}
export function pause(arg0, arg1) {
  obj = { url: metroRequire.PLAYER_PAUSE };
  const putResult = obj.put(arg0, arg1, obj);
  return putResult.then((result) => {
    obj = DispatcherDefault;
    obj.dispatch({ type: "SPOTIFY_PLAYER_PAUSE" });
    return result;
  });
}
export function fetchIsSpotifyProtocolRegistered() {
  if (!SpotifyProtocolStore.isProtocolRegistered()) {
    obj = PlatformUtils;
    if (obj.isDesktop()) {
      let obj2 = GameUtilsDefault;
      const isProtocolRegisteredResult = obj2.isProtocolRegistered(hasOwnProperty);
      isProtocolRegisteredResult.then((isRegistered) => {
        obj = DispatcherDefault;
        const obj2 = { type: "SPOTIFY_SET_PROTOCOL_REGISTERED", isRegistered };
        obj.dispatch(obj2);
      });
    }
  }
}
export function setActiveDevice(accountId, deviceId) {
  obj = DispatcherDefault;
  const obj2 = { type: "SPOTIFY_SET_ACTIVE_DEVICE", accountId, deviceId };
  obj.dispatch(obj2);
}
