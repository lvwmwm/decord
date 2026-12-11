// Module ID: 16448
// Function ID: 16449
// Name: AuthCommandsFactory
// Dependencies: [32, 5, 2171, 2148, 1389, 5920, 1071, 14344, 1088, 510, 7790, 2157, 7891, 12272, 7902, 7897, 7904, 5179, 1083, 1287, 572, 16379, 5878, 1493, 16397, 2]
// Exports: default

// Module 16448 (AuthCommandsFactory)
import Storage3 from "Storage" /* 510 */;
import DurationsDefault from "Durations" /* 1088 */;
import RPCErrorDefault from "RPCError" /* 7790 */;
import socketFrameVisibility from "socketFrameVisibility" /* 16397 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import ApplicationStore from "ApplicationStore" /* 2171 */;
import ApplicationRecord from "ApplicationRecord" /* 2148 */;
import UserStore from "UserStore" /* 1389 */;
import Constants_mod from "Constants" /* 5920 */;
import Constants_mod2 from "Constants" /* 1071 */;
import LeakyBucket_mod from "LeakyBucket" /* 14344 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _prompt, _require, channelId, clientId, closure_4, closure_7, closure_8, codeChallenge, codeChallengeMethod, disableGuildSelect, guildId, map, nonce, parsedPermissions, pid, state;

let LeakyBucket;
let c10;
let c9;
let closure_12;
let closure_14;
let map1;
let unpackModuleId;
function authorizeWithPrompt() {
  return obj(...arguments);
}
let obj = function _authorizeWithPrompt() {
  obj = _asyncToGenerator(async (clientId, arg1, redirectUri) => {
    let closure_1 = arg1;
    let c11 = 0;
    let c12 = 0;
    let c9 = 0;
    const iter = (async function(arg0, value, arg2) {
      let c0;
      let c10;
      let c11;
      let c12;
      let c13;
      let c14;
      let c15;
      let c16;
      let c17;
      let c2;
      let c3;
      let c4;
      let c5;
      let c6;
      let c7;
      let c8;
      let c9;
      let obj12;
      let obj19;
      let response_type;
      let tmp;
      if (disableGuildSelect === 2) {
        disableGuildSelect = 3;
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
          let closure_18;
          let closure_19;
          let USER_INSTALL;
          let closure_21;
          let disclosures;
          let allAcked;
          let application;
          let closure_26;
          let closure_27;
          let closure_28;
          let body;
          disableGuildSelect = 2;
          if (0 === _prompt) {
            if (arg0 === 1) {
              disableGuildSelect = 3;
              throw value;
            } else if (arg0 === 2) {
              disableGuildSelect = 3;
              return { value, done: true };
            } else {
              closure_8 = tmp;
              closure_7 = tmp4;
              clientId = undefined;
              response_type = undefined;
              redirectUri = undefined;
              codeChallenge = undefined;
              codeChallengeMethod = undefined;
              state = undefined;
              nonce = undefined;
              c7 = undefined;
              c8 = undefined;
              guildId = undefined;
              channelId = undefined;
              _prompt = undefined;
              disableGuildSelect = undefined;
              c13 = undefined;
              pid = undefined;
              iframeId = undefined;
              signal = undefined;
              c17 = undefined;
              closure_18 = undefined;
              closure_19 = undefined;
              ({ client_id: c0, response_type } = closure_0);
              const tmp228 = closure_0;
              if (response_type === undefined) {
                response_type = "code";
              }
              ({ redirect_uri: c2, code_challenge: c3, code_challenge_method: c4, state: c5, nonce: c6, scope: c7, permissions: c8, guild_id: c9, channel_id: c10, prompt: c11, disable_guild_select: c12, integration_type: c13, pid: c14, iframeId: c15, signal: c16, isSocketRpcPrivateScope: c17 } = tmp228);
              closure_18 = closure_1;
              closure_19 = closure_2;
              USER_INSTALL = undefined;
              closure_21 = undefined;
              disclosures = undefined;
              allAcked = undefined;
              scopes = undefined;
              application = undefined;
              closure_26 = undefined;
              closure_27 = undefined;
              closure_28 = undefined;
              body = undefined;
              parsedPermissions = undefined;
              map = undefined;
              _prompt = 1;
              disableGuildSelect = 1;
              return { value: "format", done: null };
            }
          } else {
            let createFromServer;
            if (1 === _prompt) {
              if (arg0 === 1) {
                disableGuildSelect = 3;
                throw value;
              } else if (arg0 === 2) {
                disableGuildSelect = 3;
                return { value, done: true };
              } else {
                let aborted;
                if (signal != null) {
                  aborted = signal.aborted;
                }
                if (aborted) {
                  const self15 = this;
                  const self16 = this;
                  const obj5 = { errorCode: closure_136_14.UNKNOWN_ERROR };
                  const tmp191 = new closure_136_1(closure_136_3[10])(obj5, "Request aborted");
                  throw tmp191;
                } else if (null == clientId) {
                  const self13 = this;
                  const self14 = this;
                  const obj6 = { errorCode: closure_136_14.OAUTH2_ERROR };
                  const tmp184 = new closure_136_1(closure_136_3[10])(obj6, "No Client ID provided");
                  throw tmp184;
                } else {
                  const tmp218 = c17;
                  if (!tmp218) {
                    if (null != redirectUri) {
                      const self9 = this;
                      const self10 = this;
                      const obj7 = { errorCode: closure_136_14.OAUTH2_ERROR };
                      const tmp133 = new closure_136_1(closure_136_3[10])(obj7, "Redirect URI cannot be used in the RPC OAuth2 Authorization flow");
                      throw tmp133;
                    }
                  }
                  scopes = [];
                  if (typeof c7 === "string") {
                    const parts = c7.split(" ");
                    scopes = parts.filter((item) => item.length > 0);
                  } else {
                    const _Array = Array;
                    if (Array.isArray(c7)) {
                      scopes = c7;
                    }
                  }
                  if (null == closure_136_8.getCurrentUser()) {
                    const self11 = this;
                    const self12 = this;
                    const obj8 = { errorCode: closure_136_14.OAUTH2_ERROR };
                    const tmp177 = new closure_136_1(closure_136_3[10])(obj8, "Client is not logged in");
                    throw tmp177;
                  } else {
                    if (null != c13) {
                      const _Number = Number;
                      USER_INSTALL = Number(c13);
                    } else {
                      function isUserInstallable(integrationTypesConfig) {
                        obj = _undefined(_undefined2[11]);
                        let result = obj.isEmbeddedApplication(integrationTypesConfig);
                        const tmp = _undefined;
                        const tmp2 = _undefined2;
                        if (result) {
                          let tmp5;
                          if (integrationTypesConfig != null) {
                            integrationTypesConfig = integrationTypesConfig.integrationTypesConfig;
                            if (integrationTypesConfig != null) {
                              tmp5 = integrationTypesConfig[tmp(undefined, tmp2[12]).ApplicationIntegrationType.USER_INSTALL];
                            }
                          }
                          result = null != tmp5;
                        }
                        return result;
                      }
                      application = closure_136_6.getApplication(clientId);
                      if (!isUserInstallable(application)) {
                        nonce = isUserInstallable;
                        let closure_5 = closure_136_7;
                        createFromServer = closure_136_7.createFromServer;
                        _prompt = 3;
                        disableGuildSelect = 1;
                        const obj9 = { value: obj19.fetchApplication(clientId, signal), done: false };
                        obj19 = closure_136_0(closure_136_3[13]);
                        return obj9;
                      }
                    }
                    guildId = 1;
                    const items = [, ];
                    const obj11 = { clientId, scopes, responseType: response_type, redirectUri, codeChallenge, codeChallengeMethod, state, integrationType: USER_INSTALL, signal };
                    const obj21 = closure_136_0(closure_136_3[14]);
                    items[0] = obj21.fetchAuthorization(obj11);
                    const obj23 = closure_136_0(closure_136_3[15]);
                    items[1] = obj23.getDisclosures(clientId);
                    _prompt = 4;
                    disableGuildSelect = 1;
                    const obj13 = { value: all(items), done: false };
                    return obj13;
                  }
                }
              }
            } else if (2 === _prompt) {
              guildId = 0;
              body = channelId.body;
              let str3;
              const obj14 = { errorCode: closure_136_14.OAUTH2_ERROR };
              const tmp119 = closure_136_1(closure_136_3[10]);
              if (body != null) {
                str3 = body.message;
              }
              if (!str3) {
                str3 = "Unknown Error";
              }
              const _HermesInternal2 = HermesInternal;
              const self7 = this;
              const self8 = this;
              const tmp1192 = new tmp119(obj14, "OAuth2 Authorization Error: " + str3);
              throw tmp1192;
            } else if (3 === _prompt) {
              if (arg0 === 1) {
                disableGuildSelect = 3;
                throw value;
              } else if (arg0 === 2) {
                disableGuildSelect = 3;
                return { value, done: true };
              } else {
                const tmp109 = createFromServer(value);
                application = tmp109;
                if (!nonce(tmp109)) {
                  USER_INSTALL = closure_136_0(closure_136_3[12]).ApplicationIntegrationType.GUILD_INSTALL;
                }
              }
            } else {
              if (4 === _prompt) {
                if (arg0 === 1) {
                  disableGuildSelect = 3;
                  throw value;
                } else if (arg0 === 2) {
                  guildId = 0;
                  disableGuildSelect = 3;
                  return { value, done: true };
                } else {
                  closure_26 = value;
                  closure_27 = closure_136_4(closure_26, 2);
                  closure_21 = closure_27[0];
                  closure_28 = closure_27[1];
                  disclosures = closure_28.disclosures;
                  allAcked = closure_28.allAcked;
                  guildId = 0;
                  if (_prompt === closure_136_0(closure_136_3[16]).OAuth2Prompts.NONE) {
                    if (null != closure_21) {
                      if (closure_21.authorized) {
                        const tmp31 = allAcked;
                        if (tmp31) {
                          guildId = 2;
                          _prompt = 6;
                          disableGuildSelect = 1;
                          const obj17 = { authorize: true, clientId, scopes, responseType: response_type, redirectUri, codeChallenge, codeChallengeMethod, state, nonce, integrationType: USER_INSTALL };
                          const obj18 = { value: obj12.authorize(obj17), done: false };
                          obj12 = closure_136_0(closure_136_3[14]);
                          return obj18;
                        }
                      }
                    }
                  }
                  if (closure_19 != null) {
                    tmp33(closure_21.application, channelId, pid, iframeId);
                  }
                  parsedPermissions = closure_136_2(closure_136_3[17]).NONE;
                  guildId = 3;
                  codeChallenge = c8;
                  const deserialize = closure_136_2(closure_136_3[18]).deserialize;
                  closure_136_2(closure_136_3[18]);
                  if (c8 == null) {
                    codeChallenge = 0;
                  }
                  parsedPermissions = deserialize(codeChallenge);
                  guildId = 0;
                }
              } else if (5 === _prompt) {
                guildId = 0;
                body = channelId.body;
                let str2;
                const obj20 = { errorCode: closure_136_14.OAUTH2_ERROR };
                const tmp21 = closure_136_1(closure_136_3[10]);
                if (body != null) {
                  str2 = body.message;
                }
                if (!str2) {
                  str2 = "Unknown Error";
                }
                const _HermesInternal = HermesInternal;
                const self3 = this;
                const self4 = this;
                const tmp2111 = new tmp21(obj20, "OAuth2 Authorize Error: " + str2);
                throw tmp2111;
              } else if (6 === _prompt) {
                if (arg0 === 1) {
                  disableGuildSelect = 3;
                  throw value;
                } else if (arg0 === 2) {
                  guildId = 0;
                  disableGuildSelect = 3;
                  return { value, done: true };
                } else {
                  guildId = 0;
                  disableGuildSelect = 3;
                  return { value: value.location, done: true };
                }
              } else {
                if (7 === _prompt) {
                  guildId = 0;
                } else if (arg0 === 1) {
                  disableGuildSelect = 3;
                  throw value;
                } else if (arg0 === 2) {
                  disableGuildSelect = 3;
                  return { value, done: true };
                } else {
                  let tmp5 = closure_7;
                  let aborted1;
                  if (signal != null) {
                    aborted1 = signal.aborted;
                  }
                  if (aborted1) {
                    obj = { errorCode: closure_136_14.UNKNOWN_ERROR };
                    const self = this;
                    const self2 = this;
                    const tmp12 = new closure_136_1(closure_136_3[10])(obj, "Request aborted");
                    throw tmp12;
                  }
                }
                const obj26 = { clientId, authorizations: map, scopes, parsedPermissions, responseType: response_type, redirectUri, codeChallenge, codeChallengeMethod, state, guildId, channelId, prompt: _prompt, disableGuildSelect, disclosures, integrationType: USER_INSTALL, pid, iframeId, signal };
                disableGuildSelect = 3;
                const obj27 = { value: closure_18(obj26), done: true };
                return obj27;
              }
              map = undefined;
              let hasItem = null != closure_21.integration_type;
              if (hasItem) {
                const _Object = Object;
                const values = Object.values(closure_136_0(closure_136_3[12]).ApplicationIntegrationType);
                hasItem = values.includes(closure_21.integration_type);
              }
              if (hasItem) {
                const _Map = Map;
                const self5 = this;
                const self6 = this;
                map = new Map();
                let result = map.set(closure_21.integration_type, closure_21);
              }
              if (null != closure_136_16[closure_21.application.id]) {
                _prompt = 8;
                disableGuildSelect = 1;
                const obj28 = { value: obj10.process(), done: false };
                return obj28;
              }
            }
            USER_INSTALL = closure_136_0(closure_136_3[12]).ApplicationIntegrationType.USER_INSTALL;
          }
        } catch (tmp195) {
          channelId = tmp195;
          if (0 === guildId) {
            disableGuildSelect = 3;
            throw tmp195;
          } else if (1 === guildId) {
            _prompt = 2;
          } else if (2 === guildId) {
            _prompt = 5;
          } else {
            _prompt = 7;
          }
        }
      }
    })();
    iter.next();
    return iter;
  });
  return obj(...arguments);
};
function authenticate() {
  return obj(...arguments);
}
obj = function _authenticate() {
  let OAUTH2_CURRENT_AUTH;
  obj = _asyncToGenerator(async function(arg0, value) {
    let authorization;
    let closure_0;
    let closure_1;
    let obj7;
    if (c7 === 2) {
      c7 = 3;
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
      let c5;
      try {
        let body;
        let application;
        let user;
        let scopes;
        let expires;
        let self;
        c7 = 2;
        if (0 === c6) {
          if (arg0 === 1) {
            c7 = 3;
            throw value;
          } else if (arg0 === 2) {
            c7 = 3;
            const obj3 = { value, done: true };
            return obj3;
          } else {
            let closure_3 = tmp;
            body = undefined;
            application = undefined;
            user = undefined;
            scopes = undefined;
            expires = undefined;
            self = authorization.authorization.accessToken;
            if (null != self) {
              const obj4 = { errorCode: constants.INVALID_COMMAND };
              self = this;
              const self7 = this;
              const tmp55 = new RPCErrorDefault(obj4, "Already authenticated");
              throw tmp55;
            } else {
              self = tmp108.authorization.authing;
              if (self) {
                const obj5 = { errorCode: constants.INVALID_COMMAND };
                self = this;
                const self6 = this;
                const tmp49 = new RPCErrorDefault(obj5, "Already authenticating");
                throw tmp49;
              } else {
                authorization.authorization.authing = true;
                c5 = 2;
                const HTTP = require("HTTPUtils").HTTP;
                const obj6 = { url: OAUTH2_CURRENT_AUTH.OAUTH2_CURRENT_AUTH, headers: obj7, oldFormErrors: true, rejectWithError: false };
                obj7 = { Authorization: "Bearer " + tmp109 };
                const _HermesInternal2 = HermesInternal;
                const get = HTTP.get;
                self = get(obj6);
                c6 = 3;
                c7 = 1;
                const obj8 = { value: self, done: false };
                return obj8;
              }
            }
          }
        } else if (1 === c6) {
          c5 = 0;
          authorization.authorization.authing = false;
          throw closure_4;
        } else if (2 === c6) {
          c5 = 1;
          let closure_9 = closure_4;
          self = closure_9 instanceof closure_131_1(closure_131_3[10]);
          if (self) {
            throw closure_9;
          } else {
            const obj9 = { errorCode: closure_131_14.INVALID_TOKEN };
            const _HermesInternal = HermesInternal;
            const self4 = this;
            const self5 = this;
            const tmp32 = closure_131_1(closure_131_3[10]);
            const tmp322 = new tmp32(obj9, "Invalid access token: " + access_token);
            self = tmp322;
            throw tmp322;
          }
        } else if (arg0 === 1) {
          c7 = 3;
          throw value;
        } else if (arg0 === 2) {
          c5 = 0;
          authorization.authorization.authing = false;
          c7 = 3;
          const obj10 = { value, done: true };
          return obj10;
        } else {
          body = value;
          authorization.authorization.authing = false;
          body = body.body;
          application = body.application;
          user = body.user;
          scopes = body.scopes;
          expires = body.expires;
          self = authorization.application.id;
          if (self !== application.id) {
            const obj11 = { errorCode: closure_131_14.INVALID_CLIENTID };
            self = this;
            const self3 = this;
            const tmp17 = new closure_131_1(closure_131_3[10])(obj11, "Application does not match the connection's");
            throw tmp17;
          } else {
            self = closure_131_8.getCurrentUser();
            if (null != self) {
              if (null != user) {
                if (self.id === user.id) {
                  const item = scopes.forEach((item) => {
                    const scopes = authorization.authorization.scopes;
                    return scopes.add(item);
                  });
                  scopes = authorization.authorization.scopes;
                  scopes.add(closure_131_10);
                  authorization.authorization.accessToken = access_token;
                  const _Date = Date;
                  const self8 = this;
                  const self9 = this;
                  authorization = authorization.authorization;
                  const date = new Date(expires);
                  authorization.expires = date;
                  const obj12 = { type: "RPC_APP_AUTHENTICATED", socketId: authorization.id, application: authorization.application };
                  const obj13 = closure_131_1(closure_131_3[20]);
                  obj13.dispatch(obj12);
                  const obj14 = { application, user, access_token, expires, scopes };
                  c5 = 0;
                  authorization.authorization.authing = false;
                  c7 = 3;
                  obj = { value: obj14, done: true };
                  return obj;
                }
              }
            }
            const obj15 = { errorCode: closure_131_14.INVALID_TOKEN };
            self = this;
            const self2 = this;
            const tmp10 = new closure_131_1(closure_131_3[10])(obj15, "Token does not match current user");
            throw tmp10;
          }
        }
      } catch (tmp57) {
        closure_4 = tmp57;
        if (0 === c5) {
          c7 = 3;
          throw tmp57;
        } else if (1 === tmp59) {
          c6 = 1;
        } else {
          c6 = 2;
        }
      }
    }
  });
  return obj(...arguments);
};
let Constants = Constants_mod2;
({ TransportTypes: c9, RPC_AUTHENTICATED_SCOPE: c10, RPC_PRIVATE_SCOPE: unpackModuleId } = Constants);
Constants = Constants_mod2;
({ Endpoints: closure_12, RPCCommands: map1, RPCErrors: closure_14 } = Constants);
const CachedTokens = "CachedTokens";
obj = { "1273616940451102832": new LeakyBucket(2, DurationsDefault.Millis.MINUTE) };
LeakyBucket = LeakyBucket_mod;
new LeakyBucket(2, DurationsDefault.Millis.MINUTE);
let result = size.fileFinishedImporting("modules/rpc/server/commands/AuthCommandsFactory.tsx");

export default function createAuthCommandHandlers(arg0, arg1) {
  let closure_0;
  _require = arg0;
  let closure_1 = arg1;
  obj = {};
  const AUTHENTICATE = constants.AUTHENTICATE;
  let obj2 = require("CONTEXT_MENU_ICON_NAMES");
  let obj3 = {
    handler(socket) {
      const f143149 = function(result) {
        let access_token;
        let expires_in;
        let scope;
        if (null == result) {
          const self3 = this;
          const self4 = this;
          obj = { errorCode: closure_3_14.UNKNOWN_ERROR };
          const tmp18 = new closure_1(dependencyMap[10])(obj, "Unknown error occurred");
          throw tmp18;
        } else {
          const parts = result.split(/#|\?/);
          const obj5 = closure_1(dependencyMap[23]);
          const parsed = obj5.parse(parts[parts.length - 1]);
          if (null != parsed.error) {
            let str = parsed.error_description;
            const error = parsed.error;
            const obj2 = { errorCode: closure_3_14.OAUTH2_ERROR };
            const tmp8 = closure_1(dependencyMap[10]);
            if (str == null) {
              str = "unknown error";
            }
            const _HermesInternal = HermesInternal;
            const self = this;
            const self2 = this;
            const tmp82 = new tmp8(obj2, "OAuth2 Error: " + error + ": " + str);
            throw tmp82;
          } else {
            ({ access_token, scope, expires_in } = parsed);
            const Storage2 = closure_0(dependencyMap[9]).Storage;
            let obj3 = Storage2.get(CachedTokens);
            const tmp23 = id;
            const tmp24 = closure_0;
            const tmp26 = CachedTokens;
            if (obj3 == null) {
              obj3 = {};
            }
            const _Date = Date;
            obj3[tmp23] = { accessToken: access_token, scope, expires: Date.now() + expires_in };
            const obj4 = { accessToken: access_token, scope, expires: Date.now() + expires_in };
            const Storage = tmp24(dependencyMap[9]).Storage;
            result = Storage.set(tmp26, obj3);
            return authenticate(socket, parsed.access_token);
          }
        }
      };
      socket = socket.socket;
      const signal = socket.signal;
      const access_token = socket.args.access_token;
      let id;
      let IDENTIFY;
      let _authorize;
      if (null == access_token) {
        const tmp = constants;
        if (socket.transport === constants.IPC) {
          id = socket.application.id;
          if (null == id) {
            let obj2 = { errorCode: closure_1_14.INVALID_COMMAND };
            let self3 = this;
            let self4 = this;
            let tmp23 = new closure_1(dependencyMap[10])(obj2, "No application.");
            let tmp24 = tmp23;
            throw tmp23;
          } else {
            let catchPromise;
            let tmp26 = dependencyMap;
            IDENTIFY = closure_0(dependencyMap[22]).OAuth2Scopes.IDENTIFY;
            _authorize = function _authorize() {

            };
            let Storage2 = closure_0(dependencyMap[9]).Storage;
            const value = Storage2.get(CachedTokens);
            let accessToken;
            const tmp25 = closure_0;
            const tmp28 = CachedTokens;
            if (null != value) {
              if (null != value[id]) {
                const tmp10 = value[id];
                if (tmp10.scope === IDENTIFY) {
                  let _Date = Date;
                  if (tmp10.expires > Date.now()) {
                    accessToken = tmp10.accessToken;
                  }
                }
                delete tmp29[id];
                let Storage = tmp25(dependencyMap[9]).Storage;
                let result = Storage.set(tmp28, value);
              }
            }
            if (null != accessToken) {
              let tmp18 = authenticate;
              const promise2 = authenticate(socket, accessToken);
              catchPromise = promise2.catch(() => {
                let Storage = Storage3.Storage;
                let obj2 = Storage.get(CachedTokens);
                const tmp4 = CachedTokens;
                if (obj2 == null) {
                  obj2 = {};
                }
                delete obj[id];
                let Storage2 = Storage3.Storage;
                let result = Storage2.set(tmp4, obj2);
                if (typeof _authorize === "function") {
                  let obj3 = { client_id: tmp, scope: IDENTIFY, response_type: "token", signal, isSocketRpcPrivateScope: false };
                  let tmp8 = signal;
                  const promise = authorizeWithPrompt(obj3, closure_0, closure_1);
                  return promise.then(f143149);
                } else {
                  let str = "Trying to call a non-function";
                  throw new TypeError("Trying to call a non-function");
                }
              });
            } else {
              let obj3 = { client_id: id, scope: IDENTIFY, response_type: "token", signal, isSocketRpcPrivateScope: false };
              let promise = authorizeWithPrompt(obj3, socket, signal);
              catchPromise = promise.then(f143149);
            }
            return catchPromise;
          }
        }
      }
      if (null == access_token) {
        let tmp4 = dependencyMap;
        obj = { errorCode: closure_1_14.INVALID_TOKEN };
        let self = this;
        let str = "No access token provided";
        let self2 = this;
        const tmp7 = new closure_1(dependencyMap[10])(obj, "No access token provided");
        let tmp8 = tmp7;
        throw tmp7;
      } else {
        let tmp2 = authenticate;
        return authenticate(socket, access_token);
      }
    }
  };
  obj[AUTHENTICATE] = obj2.createRPCCommand(constants.AUTHENTICATE, obj3);
  const AUTHORIZE = constants.AUTHORIZE;
  let obj4 = require("CONTEXT_MENU_ICON_NAMES");
  let obj5 = {
    handler(socket) {
      socket = socket.socket;
      const args = socket.args;
      let hasItem;
      const client_id = args.client_id;
      if (null != client_id) {
        if ("" !== client_id) {
          if (null != socket.authorization.accessToken) {
            let obj2 = { errorCode: closure_1_14.INVALID_COMMAND };
            let self7 = this;
            let str5 = "Already authenticated";
            let self8 = this;
            const tmp34 = new closure_1(dependencyMap[10])(obj2, "Already authenticated");
            throw tmp34;
          } else if (socket.authorization.authing) {
            const obj3 = { errorCode: closure_1_14.INVALID_COMMAND };
            let tmp26 = closure_1_14;
            let self5 = this;
            let self6 = this;
            const tmp28 = new closure_1(dependencyMap[10])(obj3, "Already authing");
            throw tmp28;
          } else {
            obj = socket(dependencyMap[24]);
            let result = obj.validateSocketFrameVisible(socket);
            socket.authorization.authing = true;
            if ("token" === args.response_type) {
              socket.authorization.authing = false;
              let tmp19 = dependencyMap;
              let obj4 = { errorCode: closure_1_14.INVALID_COMMAND };
              let self3 = this;
              let self4 = this;
              const tmp22 = new closure_1(dependencyMap[10])(obj4, "Authorization response_type \"token\" is not supported");
              throw tmp22;
            } else {
              const scopes = socket.authorization.scopes;
              hasItem = scopes.has(closure_1_11);
              if (!hasItem) {
                if (socket.application.id !== client_id) {
                  socket.authorization.authing = false;
                  let tmp6 = dependencyMap;
                  let obj5 = { errorCode: closure_1_14.INVALID_CLIENTID };
                  let self = this;
                  let self2 = this;
                  const tmp9 = new closure_1(dependencyMap[10])(obj5, "Application does not match the connection's");
                  let tmp10 = tmp9;
                  throw tmp9;
                }
              }
              if (null != args.scopes) {
                let scope;
                if ("" !== args.scopes) {
                  scope = args.scopes;
                }
                delete args["scopes"];
                let iframeId;
                if (socket.source.type === constants.POST_MESSAGE) {
                  iframeId = socket.source.iframeId;
                }
                const obj6 = { scope, iframeId, signal: tmp, isSocketRpcPrivateScope: hasItem };
                const merged = Object.assign(args);
                const promise = authorizeWithPrompt(obj6, (arg0) => {
                  obj = socketFrameVisibility;
                  const result = obj.validateSocketFrameVisible(socket);
                  return socket(arg0);
                }, hasItem);
                const nextPromise = promise.then(function(location) {
                  socket.authorization.authing = false;
                  if (null == location) {
                    const self5 = this;
                    const self6 = this;
                    const obj2 = { errorCode: gesture.UNKNOWN_ERROR };
                    const tmp19 = new RPCErrorDefault(obj2, "Unknown error occurred");
                    throw tmp19;
                  } else {
                    const _URL = URL;
                    const self7 = this;
                    const self8 = this;
                    const uRL = new URL(location);
                    const searchParams3 = uRL.searchParams;
                    const value = searchParams3.get("code");
                    const tmp26 = hasItem;
                    if (tmp26) {
                      return { code: value, location };
                    } else {
                      const searchParams = uRL.searchParams;
                      const value2 = searchParams.get("error");
                      if (null != value2) {
                        if ("" !== value2) {
                          const searchParams2 = uRL.searchParams;
                          let str5 = searchParams2.get("error_description");
                          if (str5 == null) {
                            str5 = "unknown error";
                          }
                          const _HermesInternal = HermesInternal;
                          const self3 = this;
                          const self4 = this;
                          const obj4 = { errorCode: gesture.OAUTH2_ERROR };
                          const tmp10 = RPCErrorDefault;
                          const tmp102 = new tmp10(obj4, "OAuth2 Error: " + value2 + ": " + str5);
                          throw tmp102;
                        }
                      }
                      if (null == value) {
                        const self = this;
                        const self2 = this;
                        const obj5 = { errorCode: gesture.OAUTH2_ERROR };
                        const tmp6 = new RPCErrorDefault(obj5, "OAuth2 Error: Unable to find auth code");
                        throw tmp6;
                      } else {
                        return { code: value };
                      }
                    }
                  }
                });
                return nextPromise.catch((error) => {
                  socket.authorization.authing = false;
                  throw error;
                });
              }
              scope = args.scope;
            }
          }
        }
      }
      const obj7 = { errorCode: closure_1_14.INVALID_CLIENTID };
      const tmp36 = new closure_1(dependencyMap[10])(obj7, "No client id provided");
      throw tmp36;
    }
  };
  obj[AUTHORIZE] = obj4.createRPCCommand(constants.AUTHORIZE, obj5);
  return obj;
};
export const AUTHORIZE_PROMPT_THROTTLERS = obj;
