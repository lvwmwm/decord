// Module ID: 502
// Function ID: 503
// Name: AuthenticationStore
// Dependencies: [5, 503, 1070, 1071, 1096, 1097, 3, 1098, 510, 1099, 1100, 1259, 16254, 572, 16255, 11983, 2126, 7399, 5985, 1257, 1245, 13513, 504, 16256, 9852, 2124, 2]

// Module 502 (AuthenticationStore)
import LoggerDefault from "Logger" /* 3 */;
import get_initializedDefault from "get initialized" /* 504 */;
import Storage6 from "Storage" /* 510 */;
import Dispatcher2 from "Dispatcher" /* 572 */;
import CollectiblesSequencedOfferRevealConstants from "CollectiblesSequencedOfferRevealConstants" /* 1097 */;
import TokenManagerAll from "TokenManager" /* 1098 */;
import TrackingConsentUtilsDefault from "TrackingConsentUtils" /* 1099 */;
import SentryUtilsDefault from "SentryUtils" /* 1245 */;
import FingerprintUtils from "FingerprintUtils" /* 1257 */;
import AnalyticsUtilsDefault from "AnalyticsUtils" /* 1259 */;
import Server from "Server" /* 2124 */;
import APIErrorDefault from "APIError" /* 5985 */;
import getAuthenticationErrorsFromAPIError from "getAuthenticationErrorsFromAPIError" /* 7399 */;
import AuthenticationUtils from "AuthenticationUtils" /* 9852 */;
import isStaffFromRawUserDefault from "isStaffFromRawUser" /* 13513 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import BrowserHandoffStore from "BrowserHandoffStore" /* 503 */;
import MobileCacheSnapshotStore from "MobileCacheSnapshotStore" /* 1070 */;
import Constants from "Constants" /* 1071 */;
import AgeGateConstants from "AgeGateConstants" /* 1096 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
const Dispatcher = Dispatcher2;
let _null, _require, c1, c4, c5, challenge, importAll;

let EXISTING_USER_AGE_GATE_MODAL_KEY;
let LoginStates;
let NEW_USER_AGE_GATE_MODAL_KEY;
let c9;
let closure_12;
let map1;
let unpackModuleId;
const f82103 = () => {
  obj = require("router_utils");
  obj.transitionTo(constants.REGISTER);
};
function getInstallationForTracking() {
  let tmp = null;
  obj = TrackingConsentUtilsDefault;
  if (obj.canUseInstallationId()) {
    tmp = installation;
  }
  return tmp;
}
function fetchFingerprint(arg0) {
  let _fetchAndDispatch;
  let c0;
  let closure_2;
  let closure_23;
  let resolved;
  let flag = arg0;
  if (arg0 === undefined) {
    flag = true;
  }
  const Storage = require("Storage").Storage;
  _null = Storage.get(fingerprint);
  let flag2 = {}.migrateLegacy;
  if (flag2 === undefined) {
    flag2 = true;
  }
  const Storage2 = tmp(tmp2[8]).Storage;
  let value = Storage2.get(analytics_installation);
  const tmp3 = analytics_installation;
  if (null == value) {
    const Storage3 = tmp(tmp2[8]).Storage;
    const value2 = Storage3.get("analytics_installation");
    let tmp4 = null;
    if (null != value2) {
      tmp4 = null;
      if (value2.length > 0) {
        tmp4 = value2;
        if (flag2) {
          const Storage4 = tmp(tmp2[8]).Storage;
          const result = Storage4.set(tmp3, value2);
          tmp4 = value2;
        }
      }
    }
    value = tmp4;
  }
  installation = value;
  if (null != resolved) {
    return resolved;
  } else {
    if (null != _null) {
      let token = _null;
    } else {
      obj = require("TokenManager");
      token = obj.getToken();
    }
    const tmpResult = require("router_utils");
    if (tmpResult.isValidFingerprintRoute()) {
      if (flag) {
        if (!BrowserHandoffStore.isHandoffAvailable()) {
          _require = true;
          _fetchAndDispatch = function _fetchAndDispatch() {
            let headers;
            obj = _asyncToGenerator(async (arg0, value) => {
              let closure_0;
              let closure_1;
              let obj19;
              let obj6;
              withGuildExperiments = tmp4;
              const obj4 = { withGuildExperiments, headers, context: obj6 };
              obj6 = { location: obj19.getFingerprintLocation() };
              const fetchExperiments = withGuildExperiments(c3[12]).fetchExperiments;
              const tmp72 = withGuildExperiments(c3[12]);
              obj19 = withGuildExperiments(c3[10]);
              await fetchExperiments(obj4);
              if (2 === c3) {
                if (arg0 === 1) {
                  c4 = 3;
                  throw value;
                } else if (arg0 === 2) {
                  let c2 = 0;
                  c4 = 3;
                  const obj11 = { value, done: true };
                  return obj11;
                } else {
                  withGuildExperiments = value;
                  c2 = 0;
                  const body = withGuildExperiments.body;
                  fingerprint = body.fingerprint;
                  const assignments = body.assignments;
                  const guild_experiments = body.guild_experiments;
                  installation = body.installation;
                  const tmp67 = typeof installation === "string" && installation.length > 0;
                  if (tmp67) {
                    let obj15;
                    const obj13 = { type: "INSTALLATION_ID", installation };
                    const dispatch = tmp(c3[13]).dispatch;
                    const tmp9 = tmp(c3[13]);
                    if (null != closure_129_2) {
                      const obj14 = { previousInstallation: closure_129_2 };
                      obj15 = obj14;
                    } else {
                      obj15 = {};
                    }
                    const merged = Object.assign(obj15);
                    dispatch(obj13);
                  }
                  const tmp19 = fingerprint;
                  if (tmp19) {
                    const obj16 = { type: "FINGERPRINT", fingerprint };
                    const obj5 = tmp(c3[13]);
                    obj5.dispatch(obj16);
                  }
                  const obj17 = { type: "EXPERIMENTS_FETCH_SUCCESS", fingerprint, experiments: assignments, guildExperiments: guild_experiments };
                  const obj7 = tmp(c3[13]);
                  obj7.dispatch(obj17);
                  c35 = null;
                  const obj9 = withGuildExperiments(c3[14]);
                  obj9.onExperimentsLoaded();
                  const tmp37 = null != closure_129_2 && typeof installation === "string" && installation !== closure_129_2 && installation === closure_1_41();
                  if (tmp37) {
                    c3 = 3;
                    c4 = 1;
                    const obj18 = { value: closure_1_44(), done: false };
                    return obj18;
                  }
                }
              } else if (arg0 === 1) {
                c4 = 3;
                throw value;
              } else if (arg0 === 2) {
                c4 = 3;
                obj = { value, done: true };
                return obj;
              }
              await "IconComponent";
              const obj12 = tmp(c3[13]);
              obj12.dispatch({ type: "EXPERIMENTS_FETCH_FAILURE" });
            });
            return obj(...arguments);
          };
          const obj2 = {};
          const obj4 = obj2(_fetchAndDispatch[11]);
          const superPropertiesBase64 = obj4.getSuperPropertiesBase64();
          const tmp9 = obj2;
          if (null != superPropertiesBase64) {
            obj2["X-Super-Properties"] = superPropertiesBase64;
          }
          if (null != _null) {
            obj2["X-Fingerprint"] = _null;
          }
          let tmp13 = null;
          const tmp9Result = tmp9(_fetchAndDispatch[9]);
          if (tmp9Result.canUseInstallationId()) {
            tmp13 = installation;
          }
          importAll = tmp13;
          if (null != tmp13) {
            obj2["X-Installation-ID"] = tmp13;
          }
          resolved = (function fetchAndDispatch() {
            return obj(...arguments);
          })();
        }
        return resolved;
      }
    }
    resolved = Promise.resolve();
  }
}
let obj = function _fetchInitialInstallationExperiments() {
  obj = _asyncToGenerator(async (value) => {
    c4 = 0;
    c5 = 0;
    let c3 = 0;
    return (async (arg0, value) => {
      if (c5 === 2) {
        c5 = 3;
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
          c5 = 2;
          if (0 === c4) {
            if (arg0 === 1) {
              c5 = 3;
              throw value;
            } else if (arg0 === 2) {
              c5 = 3;
              return { value, done: true };
            } else {
              closure_2 = tmp;
              closure_1 = tmp4;
              value = undefined;
              c3 = 1;
              c4 = 3;
              c5 = 1;
              return { value, done: false };
            }
          } else {
            if (1 === c4) {
              c3 = 0;
            } else if (2 === c4) {
              if (arg0 === 1) {
                c5 = 3;
                throw value;
              } else if (arg0 === 2) {
                c5 = 3;
                return { value, done: true };
              } else {
                value = value.fetchInstallationExperiments;
                c4 = 4;
                c5 = 1;
                const obj6 = { value: value(null), done: false };
                return obj6;
              }
            } else if (3 === c4) {
              if (arg0 === 1) {
                c5 = 3;
                throw value;
              } else if (arg0 === 2) {
                c3 = 0;
                c5 = 3;
                return { value, done: true };
              } else {
                c3 = 0;
              }
            } else if (arg0 === 1) {
              c5 = 3;
              throw value;
            } else if (arg0 === 2) {
              c5 = 3;
              return { value, done: true };
            } else {
              c5 = 3;
              return { value: "IconComponent", done: "IconComponent" };
            }
            c4 = 2;
            c5 = 1;
            const obj8 = { value: closure_130_0(closure_130_3[16])(closure_130_3[15], closure_130_3.paths), done: false };
            return obj8;
          }
        } catch (tmp10) {
          if (0 === c3) {
            c5 = 3;
            throw tmp10;
          } else {
            c4 = 1;
          }
        }
      }
    })();
  });
  return obj(...arguments);
};
function refreshInstallationExperiments() {
  return obj(...arguments);
}
obj = function _refreshInstallationExperiments() {
  let paths;
  obj = _asyncToGenerator(async (arg0, value) => {
    let closure_0;
    if (c2 === 2) {
      c2 = 3;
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
        let tmp;
        c2 = 2;
        if (0 === c1) {
          if (arg0 === 1) {
            c2 = 3;
            throw value;
          } else if (arg0 === 2) {
            c2 = 3;
            const obj3 = { value, done: true };
            return obj3;
          } else {
            tmp = undefined;
            c1 = 1;
            c2 = 1;
            const obj4 = { value: require("asyncRequire")(paths[15], paths.paths), done: false };
            return obj4;
          }
        } else if (1 === tmp4) {
          if (arg0 === 1) {
            c2 = 3;
            throw value;
          } else if (arg0 === 2) {
            c2 = 3;
            const obj5 = { value, done: true };
            return obj5;
          } else {
            tmp = value.fetchInstallationExperiments;
            c1 = 2;
            c2 = 1;
            const obj6 = { value: tmp(null, { refresh: true }), done: false };
            return obj6;
          }
        } else if (arg0 === 1) {
          c2 = 3;
          throw value;
        } else if (arg0 === 2) {
          c2 = 3;
          obj = { value, done: true };
          return obj;
        } else {
          c2 = 3;
          return { value: "IconComponent", done: "IconComponent" };
        }
      } catch (tmp10) {
        c2 = 3;
        throw tmp10;
      }
    }
  });
  return obj(...arguments);
};
function handleInstallationId(arg0) {
  let previousInstallation;
  ({ installation, previousInstallation } = arg0);
  if ("" !== installation) {
    if (installation !== tmp2) {
      let tmp13;
      obj = TrackingConsentUtilsDefault;
      const canUseInstallationIdResult = obj.canUseInstallationId();
      if (null != previousInstallation) {
        if (!canUseInstallationIdResult) {
          return false;
        }
      }
      let value;
      if (canUseInstallationIdResult) {
        const Storage = Storage6.Storage;
        value = Storage.get(analytics_installation);
      }
      if (null != value) {
        if ("" !== value) {
          if (value !== previousInstallation) {
            if (value !== tmp2) {
              installation = value;
              refreshInstallationExperiments();
            }
            tmp13 = tmp17;
          }
          return tmp13;
        }
      }
      let tmp7 = tmp2;
      if (tmp2 == null) {
        let tmp12 = null;
        if (null != previousInstallation) {
          let flag2 = { migrateLegacy: false }.migrateLegacy;
          if (flag2 === undefined) {
            flag2 = true;
          }
          const Storage2 = Storage6.Storage;
          let value3 = Storage2.get(analytics_installation);
          const tmp9 = analytics_installation;
          if (null == value3) {
            const Storage3 = tmp8(510).Storage;
            const value4 = Storage3.get("analytics_installation");
            let tmp10 = null;
            if (null != value4) {
              tmp10 = null;
              if (value4.length > 0) {
                tmp10 = value4;
                if (flag2) {
                  const Storage4 = tmp8(510).Storage;
                  const result = Storage4.set(tmp9, value4);
                  tmp10 = value4;
                }
              }
            }
            value3 = tmp10;
          }
          tmp12 = value3;
        }
        tmp7 = tmp12;
      }
      tmp13 = tmp7 === previousInstallation;
      if (tmp13) {
        if (canUseInstallationIdResult) {
          const Storage5 = Storage6.Storage;
          const result1 = Storage5.set(analytics_installation, installation);
        }
      }
    }
  }
  return false;
}
function handleLogout(isSwitchingAccount) {
  let str;
  obj = TokenManagerAll;
  const tmp2 = null != obj.getToken();
  const Storage = Storage6.Storage;
  const obj2 = { tokenManagerHasToken: tmp2, storageHasToken: null != Storage.get(map1) };
  closure_15.verbose("handleLogout called.", obj2);
  const obj3 = TokenManagerAll;
  const tmp5 = null != obj3.getToken();
  const Storage2 = Storage6.Storage;
  const obj4 = { tokenManagerHasToken: tmp5, storageHasToken: null != Storage2.get(map1) };
  closure_15.verbose("removeAuthToken called.", obj4);
  const obj5 = TokenManagerAll;
  obj5.removeAnalyticsToken();
  let flag;
  const obj6 = TokenManagerAll;
  const removeTokenResult = obj6.removeToken();
  if (isSwitchingAccount != null) {
    flag = isSwitchingAccount.isSwitchingAccount;
  }
  if (flag == null) {
    flag = false;
  }
  if (!flag) {
    if (removeTokenResult) {
      closure_24 = c23;
      c23 = null;
      const Storage3 = tmp3(510).Storage;
      Storage3.remove(fingerprint);
    }
    fetchFingerprint();
    const Storage4 = tmp3(510).Storage;
    Storage4.remove(closure_14);
  }
  const PersistedStore = get_initializedDefault.PersistedStore;
  isSwitchingAccount = undefined;
  const clearAll = PersistedStore.clearAll;
  const obj7 = { omit: ["InstallationManagerStore", "AgeGateStore", "NativePermissionsStore", "MultiAccountStore", "DraftStore", "ChannelTabsStore", "OverlayStoreV2", "StreamerModeStore", "LoginRequiredActionStore", "LayoutStore", "OverlaySettingsStore", "ApexExperimentStore", "AccessibilityStore", "DerivedQosDataStore"], type: str };
  if (isSwitchingAccount != null) {
    isSwitchingAccount = isSwitchingAccount.isSwitchingAccount;
  }
  str = "all";
  if (isSwitchingAccount) {
    str = "user-data-only";
  }
  clearAll(obj7);
  const Store = tmp16(504).Store;
  const result = Store.removeAllConditionalListeners();
  MobileCacheSnapshotStore.clearAll();
  const tmp16Result = SentryUtilsDefault;
  tmp16Result.clearUser();
  const Storage5 = tmp3(510).Storage;
  Storage5.remove(user_id_cache);
  id = null;
  sessionId = null;
  let isSwitchingAccount1;
  if (isSwitchingAccount != null) {
    isSwitchingAccount1 = isSwitchingAccount.isSwitchingAccount;
  }
  NONE = isSwitchingAccount1 ? tmp24.LOGGING_IN : tmp24.NONE;
  c30 = "";
  let c32 = null;
  c31 = false;
  c38 = false;
  closure_39 = false;
  items = [];
  const tmp25 = c33;
  if (tmp25) {
    items.push({ type: "totp" });
  }
  const tmp27 = c34;
  if (tmp27) {
    items.push({ type: "backup" });
  }
  const tmp29 = c31;
  if (tmp29) {
    items.push({ type: "sms" });
  }
}
({ AnalyticEvents: c9, LoginStates } = Constants);
({ Platforms: unpackModuleId, Routes: closure_12, TOKEN_KEY: map1 } = Constants);
({ EXISTING_USER_AGE_GATE_MODAL_KEY, NEW_USER_AGE_GATE_MODAL_KEY } = AgeGateConstants);
let closure_14 = CollectiblesSequencedOfferRevealConstants.COLLECTIBLES_SEQUENCED_OFFER_REVEAL_STORAGE_KEY;
let tmp4 = new LoggerDefault("AuthenticationStore");
let closure_15 = tmp4;
let fingerprint = "fingerprint";
const analytics_installation = "analytics_installation";
const user_id_cache = "user_id_cache";
let id = null;
let sessionId = null;
let authSessionIdHash = null;
const staticAuthSessionId = null;
let c23 = null;
let closure_24 = null;
let installation = null;
let analyticsToken = null;
let NONE = LoginStates.NONE;
let c28 = false;
let authenticator_types = [];
let c30 = "";
let c31 = false;
let c32 = null;
let c33 = false;
let c34 = false;
let c35 = null;
let c36 = null;
let c37 = false;
let c38 = false;
let closure_39 = false;
let items = [];
let Store = get_initializedDefault.Store;
class AuthenticationStore extends Store {
  initialize() {
    function fetchInitialInstallationExperiments(arg0) {
      return obj(...arguments);
    }
    const Storage = Storage6.Storage;
    id = Storage.get(user_id_cache);
    let flag = {}.migrateLegacy;
    if (flag === undefined) {
      flag = true;
    }
    const Storage2 = tmp(510).Storage;
    let value = Storage2.get(analytics_installation);
    const tmp3 = analytics_installation;
    if (null == value) {
      const Storage3 = tmp(510).Storage;
      const value2 = Storage3.get("analytics_installation");
      let tmp4 = null;
      if (null != value2) {
        tmp4 = null;
        if (value2.length > 0) {
          tmp4 = value2;
          if (flag) {
            const Storage4 = tmp(510).Storage;
            const result = Storage4.set(tmp3, value2);
            tmp4 = value2;
          }
        }
      }
      value = tmp4;
    }
    installation = value;
    obj = TokenManagerAll;
    if (null == obj.getToken()) {
      const tmp7 = null == installation || 0 === installation.length;
      if (tmp7) {
        fetchInitialInstallationExperiments(tmp10);
      }
    }
    this.addChangeListener(() => {
      obj = require("react-native");
      return obj.setClientState(id);
    });
  }
  getLoginStatus() {
    return NONE;
  }
  getId() {
    return id;
  }
  getSessionId() {
    return sessionId;
  }
  getAuthSessionIdHash() {
    return authSessionIdHash;
  }
  getStaticAuthSessionId() {
    return staticAuthSessionId;
  }
  getToken() {
    obj = AuthenticationUtils;
    return obj.getToken();
  }
  isAuthenticated() {
    obj = AuthenticationUtils;
    return obj.isAuthenticated();
  }
  getFingerprint() {
    return c23;
  }
  getInstallationForTracking() {
    let tmp = null;
    obj = TrackingConsentUtilsDefault;
    if (obj.canUseInstallationId()) {
      tmp = installation;
    }
    return tmp;
  }
  getAnalyticsToken() {
    if (analyticsToken == null) {
      obj = TokenManagerAll;
      analyticsToken = obj.getAnalyticsToken();
    }
    return analyticsToken;
  }
  getMFATicket() {
    return c30;
  }
  getMFAMethods() {
    return items;
  }
  getLoginInstanceId() {
    return c5;
  }
  hasTOTPEnabled() {
    return authenticator_types.includes(Server.AuthenticatorType.TOTP);
  }
  getCredentials() {
    if (null == c4) {
      const _Error = Error;
      const self = this;
      const self2 = this;
      const error = new Error("no credentials");
      throw error;
    } else {
      return c4;
    }
  }
  allowLogoutRedirect() {
    return !c28;
  }
  getSuspendedUserToken() {
    return c36;
  }
  isSuspendedUserTokenExpired() {
    return null != c36 && c37;
  }
  getIsPasswordlessActive() {
    return c38;
  }
  attemptedPasswordLogin() {
    return closure_39;
  }
}
const prototype = AuthenticationStore.prototype;
AuthenticationStore.displayName = "AuthenticationStore";
obj = {
  CONNECTION_OPEN: function handleConnectionOpen(arg0) {
    let apexExperiments;
    let auth;
    let email;
    let previousInstallation;
    let user;
    let username;
    ({ user, analyticsToken, auth, apexExperiments } = arg0);
    ({ sessionId, authSessionIdHash, staticAuthSessionId, previousInstallation } = arg0);
    obj = TokenManagerAll;
    const tmp3 = null != obj.getToken();
    const Storage = Storage6.Storage;
    const obj2 = { tokenManagerHasToken: tmp3, storageHasToken: null != Storage.get(map1) };
    closure_15.verbose("handleConnectionOpen called", obj2);
    ({ id, username, email } = user);
    const setUser = SentryUtilsDefault.setUser;
    SentryUtilsDefault;
    setUser(id, username, email, isStaffFromRawUserDefault(user));
    const tmpResult = TokenManagerAll;
    tmpResult.setAnalyticsToken(analyticsToken);
    id = user.id;
    if (undefined !== auth) {
      authenticator_types = auth.authenticator_types;
    }
    const Storage2 = tmp4(510).Storage;
    const result = Storage2.set(user_id_cache, user.id);
    installation = undefined;
    if (apexExperiments != null) {
      installation = apexExperiments.installation;
    }
    if (null != installation) {
      const obj3 = { type: "INSTALLATION_ID", installation: apexExperiments.installation, previousInstallation };
      handleInstallationId(obj3);
    }
    const Storage3 = tmp4(510).Storage;
    if (Storage3.get(constants.APP_FIRST_LOGIN, true)) {
      const obj4 = { platform: unpackModuleId.IOS };
      const tmp6Result = AnalyticsUtilsDefault;
      tmp6Result.track(constants.APP_FIRST_LOGIN, obj4);
      const Storage4 = tmp4(510).Storage;
      const result1 = Storage4.set(tmp14.APP_FIRST_LOGIN, false);
    }
  },
  CONNECTION_OPEN_STATE_UPDATE: function handleGatewayInstallation(apexExperiments) {
    apexExperiments = apexExperiments.apexExperiments;
    installation = undefined;
    const previousInstallation = apexExperiments.previousInstallation;
    if (apexExperiments != null) {
      installation = apexExperiments.installation;
    }
    let tmp2 = null != installation;
    if (tmp2) {
      obj = { type: "INSTALLATION_ID", installation: apexExperiments.installation, previousInstallation };
      tmp2 = handleInstallationId(obj);
    }
    return tmp2;
  },
  OVERLAY_INITIALIZE: function handleOverlayInitialize(arg0) {
    let email;
    let token;
    let user;
    let username;
    ({ user, analyticsToken } = arg0);
    ({ sessionId, token } = arg0);
    ({ id, username, email } = user);
    const setUser = SentryUtilsDefault.setUser;
    SentryUtilsDefault;
    setUser(id, username, email, isStaffFromRawUserDefault(user));
    const id2 = user.id;
    obj = TokenManagerAll;
    const tmp6 = null != obj.getToken();
    const Storage = Storage6.Storage;
    const obj2 = { tokenManagerHasToken: tmp6, storageHasToken: null != Storage.get(map1) };
    closure_15.verbose("setAuthToken called.", obj2);
    const tmp9 = null != id2 && id2 === id;
    if (!tmp9) {
      const tmp5Result = TokenManagerAll;
      tmp5Result.removeAnalyticsToken();
    }
    const tmp5Result3 = TokenManagerAll;
    tmp5Result3.setToken(token, id2);
    if (null != analyticsToken) {
      const tmp5Result4 = TokenManagerAll;
      tmp5Result4.setAnalyticsToken(analyticsToken);
    }
    closure_24 = c23;
    c23 = null;
    const Storage2 = tmp7(510).Storage;
    Storage2.remove(fingerprint);
    id = user.id;
    const Storage3 = tmp7(510).Storage;
    const result = Storage3.set(user_id_cache, user.id);
  },
  CONNECTION_CLOSED: function handleConnectionClosed(code) {
    let Storage2;
    code = code.code;
    const combined = "handleConnectionClosed called with code " + code + ".";
    obj = TokenManagerAll;
    const tmp3 = null != obj.getToken();
    const Storage = Storage6.Storage;
    const obj2 = { tokenManagerHasToken: tmp3, storageHasToken: null != Storage.get(map1) };
    closure_15.verbose(combined, obj2);
    if (4004 === code) {
      const tmp6 = c28;
      if (tmp6) {
        c28 = true;
        handleLogout();
        const obj4 = Dispatcher;
        obj4.wait(f82103);
      } else {
        const obj3 = { user_id: Storage2.get(user_id_cache) };
        const track = AnalyticsUtilsDefault.track;
        const APP_USER_DEAUTHENTICATED = constants.APP_USER_DEAUTHENTICATED;
        AnalyticsUtilsDefault;
        Storage2 = Storage6.Storage;
        track(APP_USER_DEAUTHENTICATED, obj3);
        handleLogout();
        const _setImmediate = setImmediate;
        setImmediate(() => {
          obj = require("router_utils");
          return obj.transitionTo(constants.DEFAULT_LOGGED_OUT);
        });
      }
    }
  },
  AUTH_SESSION_CHANGE: function handleAuthSessionChange(authSessionIdHash) {
    authSessionIdHash = authSessionIdHash.authSessionIdHash;
  },
  LOGIN: function handleLogin(arg0) {
    NONE = LoginStates.LOGGING_IN;
    const tmp2 = closure_39 || true === tmp;
    closure_39 = tmp2;
  },
  LOGIN_SUCCESS: function handleLoginSuccess(token) {
    NONE = LoginStates.NONE;
    token = token.token;
    obj = TokenManagerAll;
    const tmp = null != obj.getToken();
    const Storage = Storage6.Storage;
    const obj2 = { tokenManagerHasToken: tmp, storageHasToken: null != Storage.get(map1) };
    closure_15.verbose("setAuthToken called.", obj2);
    const obj3 = TokenManagerAll;
    obj3.removeAnalyticsToken();
    const obj4 = TokenManagerAll;
    obj4.setToken(token, undefined);
    closure_24 = c23;
    c23 = null;
    const Storage2 = Storage6.Storage;
    Storage2.remove(fingerprint);
    c30 = "";
    c31 = false;
    let c32 = null;
    c5 = null;
    items = [];
    const tmp6 = c33;
    if (tmp6) {
      items.push({ type: "totp" });
    }
    const tmp8 = c34;
    if (tmp8) {
      items.push({ type: "backup" });
    }
    const tmp10 = c31;
    if (tmp10) {
      items.push({ type: "sms" });
    }
    c38 = false;
    c36 = null;
  },
  LOGIN_FAILURE: function handleLoginFailure(error) {
    c30 = "";
    c31 = false;
    let c32 = null;
    c5 = null;
    items = [];
    error = error.error;
    if (c33) {
      items.push({ type: "totp" });
    }
    const tmp2 = c34;
    if (tmp2) {
      items.push({ type: "backup" });
    }
    const tmp4 = c31;
    if (tmp4) {
      items.push({ type: "sms" });
    }
    obj = getAuthenticationErrorsFromAPIError;
    if (null != obj.getAuthenticationErrorsFromV6OrEarlierAPIError(error).date_of_birth) {
      NONE = LoginStates.LOGIN_AGE_GATE;
    } else {
      NONE = LoginStates.NONE;
    }
  },
  LOGIN_MFA_STEP: function handleLoginMFAStep(arg0) {
    let ticket;
    let webauthn;
    ({ ticket, webauthn } = arg0);
    if (null != ticket) {
      c30 = ticket;
      c31 = tmp;
      if (webauthn == null) {
        webauthn = null;
      }
      challenge = webauthn;
      c34 = tmp2;
      c33 = tmp3;
      c5 = tmp4;
      items = [];
      if (null != webauthn) {
        obj = { type: "webauthn", challenge };
        items.push(obj);
      }
      const tmp7 = c33;
      if (tmp7) {
        items.push({ type: "totp" });
      }
      const tmp9 = c34;
      if (tmp9) {
        items.push({ type: "backup" });
      }
      const tmp11 = c31;
      if (tmp11) {
        items.push({ type: "sms" });
      }
    }
    NONE = LoginStates.MFA_STEP;
  },
  LOGIN_MFA: function handleLoginMFA() {
    NONE = LoginStates.LOGGING_IN_MFA;
  },
  LOGIN_ACCOUNT_SCHEDULED_FOR_DELETION: function handleLoginAccountPendingDeletion(credentials) {
    NONE = LoginStates.ACCOUNT_SCHEDULED_FOR_DELETION;
    credentials = credentials.credentials;
  },
  LOGIN_ACCOUNT_DISABLED: function handleLoginAccountDisabled(credentials) {
    NONE = LoginStates.ACCOUNT_DISABLED;
    credentials = credentials.credentials;
  },
  LOGIN_PASSWORD_RECOVERY_PHONE_VERIFICATION: function handleLoginPasswordRecoveryPhoneVerification(credentials) {
    NONE = LoginStates.PASSWORD_RECOVERY_PHONE_VERIFICATION;
    credentials = credentials.credentials;
  },
  LOGIN_PHONE_IP_AUTHORIZATION_REQUIRED: function handleLoginPhoneIPAuthorizationRequired(credentials) {
    NONE = LoginStates.PHONE_IP_AUTHORIZATION;
    credentials = credentials.credentials;
  },
  LOGIN_RESET: function handleLoginReset(isMultiAccount) {
    NONE = LoginStates.NONE;
    c30 = "";
    c31 = false;
    let c32 = null;
    c5 = null;
    c4 = null;
    if (!isMultiAccount.isMultiAccount) {
      items = [];
      const tmp = c33;
      if (tmp) {
        items.push({ type: "totp" });
      }
      const tmp3 = c34;
      if (tmp3) {
        items.push({ type: "backup" });
      }
      const tmp5 = c31;
      if (tmp5) {
        items.push({ type: "sms" });
      }
      obj = TokenManagerAll;
      const tmp9 = null != obj.getToken();
      const Storage = Storage6.Storage;
      const obj2 = { tokenManagerHasToken: tmp9, storageHasToken: null != Storage.get(map1) };
      closure_15.verbose("removeAuthToken called.", obj2);
      const obj3 = TokenManagerAll;
      obj3.removeAnalyticsToken();
      const obj4 = TokenManagerAll;
      obj4.removeToken();
      fetchFingerprint(false);
    }
  },
  LOGIN_STATUS_RESET: function handleLoginStatusReset() {
    NONE = LoginStates.NONE;
  },
  LOGIN_SUSPENDED_USER: function handleSuspendedUserLogin(suspendedUserToken) {
    c38 = false;
    suspendedUserToken = suspendedUserToken.suspendedUserToken;
    c37 = false;
    setImmediate(() => {
      obj = require("router_utils");
      return obj.transitionTo(constants.ACCOUNT_STANDING);
    });
  },
  LOGOUT: handleLogout,
  FINGERPRINT: function handleFingerprint(fingerprint) {
    let obj2;
    let obj3;
    let obj6;
    fingerprint = fingerprint.fingerprint;
    if (null == c23) {
      if (null != fingerprint) {
        let extractIdResult = null;
        const track2 = AnalyticsUtilsDefault.track;
        const USER_FINGERPRINT_CHANGED = constants.USER_FINGERPRINT_CHANGED;
        AnalyticsUtilsDefault;
        if (null != closure_24) {
          const obj4 = FingerprintUtils;
          extractIdResult = obj4.extractId(closure_24);
        }
        const obj5 = { old_fingerprint: extractIdResult, new_fingerprint: obj6.extractId(fingerprint) };
        obj6 = FingerprintUtils;
        track2(USER_FINGERPRINT_CHANGED, obj5);
        c23 = fingerprint;
        closure_24 = fingerprint;
        const Storage = Storage6.Storage;
        const result = Storage.set(fingerprint, c23);
      } else {
        fetchFingerprint();
      }
    } else {
      const tmp2 = null != fingerprint && c23 !== fingerprint;
      if (tmp2) {
        obj = { fingerprint: obj2.extractId(c23), dropped_fingerprint: obj3.extractId(fingerprint) };
        const track = AnalyticsUtilsDefault.track;
        const EXTERNAL_FINGERPRINT_DROPPED = constants.EXTERNAL_FINGERPRINT_DROPPED;
        AnalyticsUtilsDefault;
        obj2 = FingerprintUtils;
        obj3 = FingerprintUtils;
        track(EXTERNAL_FINGERPRINT_DROPPED, obj);
      }
    }
  },
  INSTALLATION_ID: handleInstallationId,
  REGISTER_SUCCESS: function handleRegisterSuccess(token) {
    token = token.token;
    obj = TokenManagerAll;
    const tmp = null != obj.getToken();
    const Storage = Storage6.Storage;
    const obj2 = { tokenManagerHasToken: tmp, storageHasToken: null != Storage.get(map1) };
    closure_15.verbose("setAuthToken called.", obj2);
    const obj3 = TokenManagerAll;
    obj3.removeAnalyticsToken();
    const obj4 = TokenManagerAll;
    obj4.setToken(token, undefined);
    closure_24 = c23;
    c23 = null;
    const Storage2 = Storage6.Storage;
    Storage2.remove(fingerprint);
  },
  FORGOT_PASSWORD_REQUEST: function handleForgotPasswordRequest() {
    NONE = LoginStates.FORGOT_PASSWORD;
  },
  FORGOT_PASSWORD_SENT: function handleForgotPasswordSent() {
    NONE = LoginStates.NONE;
  },
  UPDATE_TOKEN: function handleUpdateToken(userId) {
    userId = userId.userId;
    const token = userId.token;
    obj = TokenManagerAll;
    const tmp3 = null != obj.getToken();
    const Storage = Storage6.Storage;
    const obj2 = { tokenManagerHasToken: tmp3, storageHasToken: null != Storage.get(map1) };
    closure_15.verbose("handleUpdateToken called", obj2);
    const obj3 = TokenManagerAll;
    const tmp6 = null != obj3.getToken();
    const Storage2 = Storage6.Storage;
    const obj4 = { tokenManagerHasToken: tmp6, storageHasToken: null != Storage2.get(map1) };
    closure_15.verbose("setAuthToken called.", obj4);
    let tmp8 = null != userId;
    if (tmp8) {
      tmp8 = userId === id;
    }
    if (!tmp8) {
      const tmpResult = TokenManagerAll;
      tmpResult.removeAnalyticsToken();
    }
    const tmpResult2 = TokenManagerAll;
    tmpResult2.setToken(token, userId);
    closure_24 = c23;
    c23 = null;
    const Storage3 = Storage6.Storage;
    Storage3.remove(fingerprint);
  },
  EXPERIMENTS_FETCH(withGuildExperiments) {
    withGuildExperiments = withGuildExperiments.withGuildExperiments;
    let closure_2;
    obj = function _fetchAndDispatch() {
      let headers;
      obj = _asyncToGenerator(async (arg0, value) => {
        let closure_0;
        let closure_1;
        let obj19;
        let obj6;
        withGuildExperiments = tmp4;
        const obj4 = { withGuildExperiments, headers, context: obj6 };
        obj6 = { location: obj19.getFingerprintLocation() };
        const fetchExperiments = withGuildExperiments(c3[12]).fetchExperiments;
        const tmp72 = withGuildExperiments(c3[12]);
        obj19 = withGuildExperiments(c3[10]);
        await fetchExperiments(obj4);
        if (2 === c3) {
          if (arg0 === 1) {
            c4 = 3;
            throw value;
          } else if (arg0 === 2) {
            let c2 = 0;
            c4 = 3;
            const obj11 = { value, done: true };
            return obj11;
          } else {
            withGuildExperiments = value;
            c2 = 0;
            const body = withGuildExperiments.body;
            fingerprint = body.fingerprint;
            const assignments = body.assignments;
            const guild_experiments = body.guild_experiments;
            installation = body.installation;
            const tmp67 = typeof installation === "string" && installation.length > 0;
            if (tmp67) {
              let obj15;
              const obj13 = { type: "INSTALLATION_ID", installation };
              const dispatch = tmp(c3[13]).dispatch;
              const tmp9 = tmp(c3[13]);
              if (null != closure_129_2) {
                const obj14 = { previousInstallation: closure_129_2 };
                obj15 = obj14;
              } else {
                obj15 = {};
              }
              const merged = Object.assign(obj15);
              dispatch(obj13);
            }
            const tmp19 = fingerprint;
            if (tmp19) {
              const obj16 = { type: "FINGERPRINT", fingerprint };
              const obj5 = tmp(c3[13]);
              obj5.dispatch(obj16);
            }
            const obj17 = { type: "EXPERIMENTS_FETCH_SUCCESS", fingerprint, experiments: assignments, guildExperiments: guild_experiments };
            const obj7 = tmp(c3[13]);
            obj7.dispatch(obj17);
            c35 = null;
            const obj9 = withGuildExperiments(c3[14]);
            obj9.onExperimentsLoaded();
            const tmp37 = null != closure_129_2 && typeof installation === "string" && installation !== closure_129_2 && installation === closure_1_41();
            if (tmp37) {
              c3 = 3;
              c4 = 1;
              const obj18 = { value: closure_1_44(), done: false };
              return obj18;
            }
          }
        } else if (arg0 === 1) {
          c4 = 3;
          throw value;
        } else if (arg0 === 2) {
          c4 = 3;
          obj = { value, done: true };
          return obj;
        }
        await "IconComponent";
        const obj12 = tmp(c3[13]);
        obj12.dispatch({ type: "EXPERIMENTS_FETCH_FAILURE" });
      });
      return obj(...arguments);
    };
    obj = {};
    const tmp = obj;
    const obj2 = obj(obj[11]);
    const superPropertiesBase64 = obj2.getSuperPropertiesBase64();
    const tmp2 = obj;
    if (null != superPropertiesBase64) {
      obj["X-Super-Properties"] = superPropertiesBase64;
    }
    if (null != _null) {
      const tmp4 = _null;
      obj["X-Fingerprint"] = _null;
    }
    let tmp5 = null;
    const tmpResult = tmp(tmp2[9]);
    if (tmpResult.canUseInstallationId()) {
      tmp5 = installation;
    }
    closure_2 = tmp5;
    if (null != tmp5) {
      obj["X-Installation-ID"] = tmp5;
    }
    let closure_35 = (function fetchAndDispatch() {
      return obj(...arguments);
    })();
  },
  CURRENT_USER_UPDATE: function handleUserUpdate(user) {
    user = user.user;
    id = user.id;
    if (undefined !== user.authenticator_types) {
      authenticator_types = user.authenticator_types;
    }
    const Storage = Storage6.Storage;
    const result = Storage.set(user_id_cache, user.id);
  },
  AGE_GATE_LOGOUT_UNDERAGE_NEW_USER: function handleAgeGateUnderage() {
    c28 = true;
    handleLogout();
    obj = Dispatcher;
    obj.wait(f82103);
  },
  CLOSE_SUSPENDED_USER: function handleSuspendedUserClosed() {
    c36 = null;
    NONE = LoginStates.NONE;
    handleLogout();
    setImmediate(() => {
      obj = require("router_utils");
      return obj.transitionTo(constants.DEFAULT_LOGGED_OUT);
    });
  },
  SUSPENDED_USER_TOKEN_EXPIRED: function handleSuspendedUserTokenExpired() {
    if (null != c36) {
      const tmp = c37;
      if (!tmp) {
        c37 = true;
      }
    }
    return false;
  },
  PASSWORDLESS_FAILURE: function handlePasswordlessFailure(error) {
    error = error.error;
    c30 = "";
    c31 = false;
    let c32 = null;
    c38 = false;
    c5 = null;
    if (error instanceof APIErrorDefault) {
      obj = getAuthenticationErrorsFromAPIError;
      if (null != obj.getAuthenticationErrorsFromAPIError(error).date_of_birth) {
        NONE = LoginStates.LOGIN_AGE_GATE;
      } else {
        NONE = LoginStates.NONE;
      }
    } else {
      NONE = LoginStates.NONE;
    }
  },
  PASSWORDLESS_START: function handlePasswordlessStart() {
    c38 = true;
    NONE = LoginStates.LOGGING_IN;
  }
};
const authenticationStore = new AuthenticationStore(Dispatcher, obj, Dispatcher2.DispatchBand.Early);
let result = size.fileFinishedImporting("stores/AuthenticationStore.tsx");

export default authenticationStore;
