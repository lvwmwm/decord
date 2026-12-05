// Module ID: 18311
// Function ID: 18312
// Name: useWaterwheelsActions
// Dependencies: [5, 19, 2145, 5252, 502, 5089, 13201, 1071, 6553, 5925, 8953, 1113, 2712, 7946, 18312, 572, 9356, 9331, 9359, 9364, 7881, 6610, 6568, 13214, 5254, 8954, 1287, 8962, 6611, 18313, 6606, 6753, 18314, 5647, 2]
// Exports: useWaterwheelsActions

// Module 18311 (useWaterwheelsActions)
import DispatcherDefault from "Dispatcher" /* 572 */;
import MemberVerificationTypes from "MemberVerificationTypes" /* 5254 */;
import ToastActionCreatorsDefault from "ToastActionCreators" /* 5925 */;
import NativePermissionConstants from "NativePermissionConstants" /* 6553 */;
import react_nativeDefault from "react-native" /* 6568 */;
import GuildActionCreatorsDefault from "GuildActionCreators" /* 6606 */;
import WaterwheelsCardTypes from "WaterwheelsCardTypes" /* 8953 */;
import _asyncToGenerator2 from "_asyncToGenerator" /* 8954 */;
import GuildDiscoveryUtils from "GuildDiscoveryUtils" /* 8962 */;
import GameActionCreators from "GameActionCreators" /* 9331 */;
import NotificationUtilsDefault from "NotificationUtils" /* 13214 */;
import WaterwheelsDiscoverJoinAttribution from "WaterwheelsDiscoverJoinAttribution" /* 18312 */;
import DiscoverJoiningState from "DiscoverJoiningState" /* 18313 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import react from "react" /* 19 */;
import GameStore from "GameStore" /* 2145 */;
import UserGuildJoinRequestStore from "UserGuildJoinRequestStore" /* 5252 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;
import GuildStore from "GuildStore" /* 5089 */;
import PushNotificationPermissionStore from "PushNotificationPermissionStore" /* 13201 */;
import Constants from "Constants" /* 1071 */;
import size from "module_2" /* 2 */;

let application_status, assert, c0, c1, cause, closure_4, disposeResult, game, joinGuildResult, request, shouldOpenGameProfile, type, v23, value2, value3;

let AbortCodes;
let PlatformTypes;
let c10;
let unpackModuleId;
function openErrorToast(text) {
  obj = ToastActionCreatorsDefault;
  const obj2 = { text };
  obj.open("waterwheels-action-error", obj2);
}
function openWaterwheelsGame() {
  return obj(...arguments);
}
let obj = function _openWaterwheelsGame() {
  obj = _asyncToGenerator(async (gameId, presentation) => {
    let c6 = 0;
    let c7 = 0;
    let c5 = 0;
    return (async (arg0, value) => {
      let obj4;
      let obj7;
      function isOpenable() {
        game = game.getGame(closure_1_0);
        let tmp2 = null != game;
        if (tmp2) {
          obj = gameId(assert[16]);
          tmp2 = !obj.isGameDisabled(game);
        }
        return tmp2;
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
          let c3;
          c7 = 2;
          if (0 === c6) {
            if (arg0 === 1) {
              c7 = 3;
              throw value;
            } else if (arg0 === 2) {
              c7 = 3;
              return { value, done: true };
            } else {
              closure_3 = tmp;
              shouldOpenGameProfile = undefined;
              const obj8 = WaterwheelsDiscoverJoinAttribution;
              assert = obj8.captureDiscoverJoinAttribution(AuthenticationStore, () => {

              }, DispatcherDefault);
              c3 = false;
              c5 = 3;
              const tmp104 = gameId;
              if (null == game.getGame(gameId)) {
                const items = [tmp104];
                c6 = 4;
                c7 = 1;
                const obj5 = { value: obj4.fetchGamesWithSupplementalData(items), done: false };
                obj4 = GameActionCreators;
                return obj5;
              } else if (assert.isValid()) {
                shouldOpenGameProfile = isOpenable();
                if (shouldOpenGameProfile) {
                  const obj6 = { gameId, gameProfileModalChecks: obj7, source: closure_131_0(closure_131_2[19]).GameProfileSources.GameSheet, presentation };
                  obj7 = { gameId, shouldOpenGameProfile };
                  const openGameProfileModal = closure_131_1(closure_131_2[18]).openGameProfileModal;
                  closure_131_1(closure_131_2[18]);
                  openGameProfileModal(obj6);
                } else {
                  c3 = true;
                }
                c5 = 1;
              } else {
                c5 = 5;
                const isValidResult = c3 && assert.isValid();
                if (isValidResult) {
                  const intl3 = closure_131_0(closure_131_2[11]).intl;
                  closure_131_16(intl3.string(closure_131_0(closure_131_2[11]).t.F8FvUy));
                }
                c5 = 0;
                assert.dispose();
                c7 = 3;
                return { value: "JSON", done: null };
              }
            }
          } else if (1 === c6) {
            c5 = 2;
            let isValidResult1 = c3;
            const tmp38 = shouldOpenGameProfile;
            if (c3) {
              isValidResult1 = assert.isValid();
            }
            if (isValidResult1) {
              const intl2 = closure_131_0(closure_131_2[11]).intl;
              closure_131_16(intl2.string(closure_131_0(closure_131_2[11]).t.F8FvUy));
            }
            c5 = 0;
            assert.dispose();
            throw tmp38;
          } else if (2 === c6) {
            c5 = 0;
            assert.dispose();
            throw shouldOpenGameProfile;
          } else if (3 === c6) {
            c5 = 1;
            c3 = true;
          } else if (4 === c6) {
            if (arg0 === 1) {
              c7 = 3;
              throw value;
            } else if (arg0 === 2) {
              c5 = 4;
              const isValidResult2 = c3 && assert.isValid();
              if (isValidResult2) {
                const intl = closure_131_0(closure_131_2[11]).intl;
                closure_131_16(intl.string(closure_131_0(closure_131_2[11]).t.F8FvUy));
              }
              c5 = 0;
              assert.dispose();
              c7 = 3;
              obj = { value, done: true };
              return obj;
            }
          } else if (5 === c6) {
            c5 = 0;
            assert.dispose();
            throw shouldOpenGameProfile;
          } else if (6 === c6) {
            c5 = 0;
            assert.dispose();
            throw shouldOpenGameProfile;
          } else {
            c5 = 0;
            assert.dispose();
            throw shouldOpenGameProfile;
          }
          c5 = 6;
          const isValidResult3 = c3 && assert.isValid();
          if (isValidResult3) {
            const intl4 = closure_131_0(closure_131_2[11]).intl;
            closure_131_16(intl4.string(closure_131_0(closure_131_2[11]).t.F8FvUy));
          }
          c5 = 0;
          assert.dispose();
          c7 = 3;
          return { value: "JSON", done: null };
        } catch (tmp96) {
          shouldOpenGameProfile = tmp96;
          if (0 === c5) {
            c7 = 3;
            throw tmp96;
          } else if (1 === c5) {
            c6 = 1;
          } else if (2 === c5) {
            c6 = 2;
          } else if (3 === c5) {
            c6 = 3;
          } else if (4 === c5) {
            c6 = 5;
          } else if (5 === c5) {
            c6 = 6;
          } else {
            c6 = 7;
          }
        }
      }
    })();
  });
  return obj(...arguments);
};
function requestNotifications() {
  return obj(...arguments);
}
obj = function _requestNotifications() {
  let authorizationStatus;
  obj = _asyncToGenerator(async (arg0, value) => {
    let obj2;
    if (c0 === 2) {
      c0 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp2 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj3 = { value, done: true };
        return obj3;
      } else {
        return { value: "JSON", done: null };
      }
    } else {
      try {
        c0 = 2;
        if (0 === c1) {
          if (arg0 === 1) {
            c0 = 3;
            throw value;
          } else if (arg0 === 2) {
            c0 = 3;
            const obj4 = { value, done: true };
            return obj4;
          } else if (authorizationStatus.authorizationStatus !== constants.DENIED) {
            c1 = 1;
            c0 = 1;
            const obj5 = { value: obj2.requestPermission(), done: false };
            obj2 = NotificationUtilsDefault;
            return obj5;
          } else {
            react_nativeDefault();
          }
        } else if (arg0 === 1) {
          c0 = 3;
          throw value;
        } else if (arg0 === 2) {
          c0 = 3;
          obj = { value, done: true };
          return obj;
        }
        c0 = 3;
        return { value: "JSON", done: null };
      } catch (tmp9) {
        c0 = 3;
        throw tmp9;
      }
    }
  });
  return obj(...arguments);
};
function fetchJoinRequest() {
  return obj(...arguments);
}
obj = function _fetchJoinRequest() {
  obj = _asyncToGenerator(async function(arg0, value) {
    let obj6;
    let closure_0 = arg0;
    let closure_1 = value;
    if (c5 === 2) {
      c5 = 3;
      const str = "Generator functions may not be called on executing generators";
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp3 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        let obj2 = { value, done: true };
        return obj2;
      } else {
        return { value: "JSON", done: null };
      }
    } else {
      try {
        let parseJoinRequest;
        c5 = 2;
        if (0 === c4) {
          if (arg0 === 1) {
            c5 = 3;
            throw value;
          } else if (arg0 === 2) {
            c5 = 3;
            const obj3 = { value, done: true };
            return obj3;
          } else {
            let closure_3 = tmp;
            const _AbortController = AbortController;
            let self = this;
            let self2 = this;
            const abortController = new AbortController();
            parseJoinRequest = function parseJoinRequest(body, arg1, arg2) {
              let form_responses;
              let str2;
              if (null != body) {
                if (typeof body === "object") {
                  const _Array2 = Array;
                  if (!Array.isArray(body)) {
                    if (set.has(body.application_status)) {
                      if (body.guild_id === arg1) {
                        if (null != arg2) {
                          if (body.user_id === arg2) {
                            if (typeof body.join_request_id === "string") {
                              if (0 !== body.join_request_id.length) {
                                if (body.id === body.join_request_id) {
                                  if (typeof body.created_at === "string") {
                                    if (0 !== body.created_at.length) {
                                      if ("last_seen" in body) {
                                        if (null === body.last_seen) {
                                          if ("rejection_reason" in body) {
                                            if (null === body.rejection_reason) {
                                              if (null != body.form_responses) {
                                                const _Array = Array;
                                              }
                                              obj = { form_responses, rejection_reason: str2 };
                                              const merged = Object.assign(body);
                                              form_responses = body.form_responses;
                                              if (form_responses == null) {
                                                form_responses = [];
                                              }
                                              str2 = body.rejection_reason;
                                              if (str2 == null) {
                                                str2 = "";
                                              }
                                              return obj;
                                            }
                                          }
                                        }
                                      }
                                    }
                                  }
                                }
                              }
                            }
                          }
                        }
                      }
                    }
                    const _Error = Error;
                    const self = this;
                    const self2 = this;
                    const error = new Error("Invalid join request response");
                    throw error;
                  }
                }
              }
              const error1 = new Error("Invalid join request response");
              throw error1;
            };
            c4 = 1;
            c5 = 1;
            const obj4 = {
              value: obj6.withDiscoverRequestDeadline(abortController, () => {
                        let obj2;
                        const HTTP = closure_2_0(parseJoinRequest[26]).HTTP;
                        const get = HTTP.get;
                        obj = { url: closure_2_10.GUILD_MEMBER_REQUEST_TO_JOIN(closure_1_0), rejectWithError: obj2.rejectWithMigratedError(), signal: signal.signal, timeout: { deadline: closure_2_0(parseJoinRequest[25]).DISCOVER_REQUEST_DEADLINE_MS } };
                        obj2 = closure_2_0(parseJoinRequest[26]);
                        ({ deadline: closure_2_0(parseJoinRequest[25]).DISCOVER_REQUEST_DEADLINE_MS });
                        return get(obj);
                      }),
              done: false
            };
            obj6 = _asyncToGenerator2;
            return obj4;
          }
        } else if (arg0 === 1) {
          c5 = 3;
          throw value;
        } else if (arg0 === 2) {
          c5 = 3;
          const obj5 = { value, done: true };
          return obj5;
        } else {
          c5 = 3;
          obj = { value: parseJoinRequest(value.body, closure_0, closure_1), done: true };
          return obj;
        }
      } catch (tmp9) {
        c5 = 3;
        throw tmp9;
      }
    }
  });
  return obj(...arguments);
};
obj = function _openWaterwheelsGuild() {
  let id;
  obj = _asyncToGenerator(async (guildId) => {
    let c5 = 0;
    let c6 = 0;
    let c4 = 0;
    return (async (arg0, value) => {
      let obj6;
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
          return { value: "JSON", done: null };
        }
      } else {
        try {
          c6 = 2;
          if (0 === c5) {
            if (arg0 === 1) {
              c6 = 3;
              throw value;
            } else if (arg0 === 2) {
              c6 = 3;
              return { value, done: true };
            } else {
              disposeResult = undefined;
              request = undefined;
              guild = guild.getGuild(guildId);
              let joinedAt;
              if (guild != null) {
                joinedAt = guild.joinedAt;
              }
              if (null == joinedAt) {
                if (null == request.getRequest(guildId)) {
                  if (!request.isDiscoverVerificationRequired(guildId)) {
                    c5 = 2;
                    c6 = 1;
                    const obj4 = { value: obj9.startLurking(guildId, {}), done: false };
                    obj9 = GuildDiscoveryUtils;
                    return obj4;
                  }
                }
                if (null == request.getRequest(guildId)) {
                  const obj12 = WaterwheelsDiscoverJoinAttribution;
                  obj12.captureDiscoverJoinAttribution(id, () => {

                  }, DispatcherDefault);
                  c4 = 1;
                  disposeResult = fetchJoinRequest(tmp48, id.getId());
                  c5 = 4;
                  c6 = 1;
                  return { value: disposeResult, done: false };
                } else {
                  const obj11 = closure_130_0(closure_130_2[28]);
                  const result = obj11.transitionToMemberVerification(guildId);
                }
              } else {
                c5 = 1;
                c6 = 1;
                const obj7 = { value: obj6.startLurking(guildId, {}), done: false };
                obj6 = GuildDiscoveryUtils;
                return obj7;
              }
            }
          } else if (1 === c5) {
            if (arg0 === 1) {
              c6 = 3;
              throw value;
            } else if (arg0 === 2) {
              c6 = 3;
              return { value, done: true };
            }
          } else if (2 === c5) {
            if (arg0 === 1) {
              c6 = 3;
              throw value;
            } else if (arg0 === 2) {
              c6 = 3;
              return { value, done: true };
            }
          } else if (3 === c5) {
            c4 = 0;
            disposeResult = disposeResult.dispose();
            throw closure_3;
          } else if (arg0 === 1) {
            c6 = 3;
            throw value;
          } else if (arg0 === 2) {
            c4 = 0;
            disposeResult.dispose();
            c6 = 3;
            return { value, done: true };
          } else {
            request = value;
            if (disposeResult.isValid()) {
              const obj15 = { type: "USER_GUILD_JOIN_REQUEST_UPDATE", guildId, request };
              obj = closure_130_1(closure_130_2[15]);
              obj.dispatch(obj15);
              c4 = 0;
              disposeResult.dispose();
            } else {
              c4 = 0;
              disposeResult.dispose();
              c6 = 3;
              return { value: "JSON", done: null };
            }
          }
          c6 = 3;
          return { value: "JSON", done: null };
        } catch (tmp40) {
          closure_3 = tmp40;
          if (0 === c4) {
            c6 = 3;
            throw tmp40;
          } else {
            c5 = 3;
          }
        }
      }
    })();
  });
  return obj(...arguments);
};
function joinWaterwheelsGuild() {
  return obj(...arguments);
}
obj = function _joinWaterwheelsGuild() {
  let id;
  obj = _asyncToGenerator(async (arg0, guildId, arg2, arg3) => {
    let closure_8;
    set = arg0;
    let closure_2 = arg2;
    let closure_3 = arg3;
    let c13 = 0;
    let c14 = 0;
    let c11 = 0;
    return (async (arg0, value, arg2, arg3) => {
      let obj56;
      const report2 = function report() {
        return obj(...arguments);
      };
      function _report() {
        obj = closure_2_3(function*(arg0, value) {
          if (c0 === 2) {
            c0 = 3;
            throw new TypeError("Generator functions may not be called on executing generators");
          } else if (tmp2 === 3) {
            if (arg0 === 1) {
              throw value;
            } else if (arg0 === 2) {
              const obj2 = { value, done: true };
              return obj2;
            } else {
              return { value: "JSON", done: null };
            }
          } else {
            let c2;
            try {
              c0 = 2;
              if (0 === c1) {
                if (arg0 === 1) {
                  c0 = 3;
                  throw value;
                } else if (arg0 === 2) {
                  c0 = 3;
                  const obj3 = { value, done: true };
                  return obj3;
                } else {
                  c2 = 1;
                  const isValidResult = null != obj40 && assert.isValid();
                  if (isValidResult) {
                    let tmp7Result;
                    if (closure_2_2 != null) {
                      tmp7Result = tmp7(obj40);
                    }
                    c1 = 2;
                    c0 = 1;
                    const obj4 = { value: tmp7Result, done: false };
                    return obj4;
                  } else {
                    c2 = 0;
                  }
                }
              } else if (1 === tmp3) {
                c2 = 0;
              } else if (arg0 === 1) {
                c0 = 3;
                throw value;
              } else if (arg0 === 2) {
                c2 = 0;
                c0 = 3;
                obj = { value, done: true };
                return obj;
              }
              c0 = 3;
              return { value: "JSON", done: null };
            } catch (tmp10) {
              if (0 === c2) {
                c0 = 3;
                throw tmp10;
              } else {
                c1 = 1;
              }
            }
          }
        });
        return obj(...arguments);
      }
      function isJoinFailureAlreadyShown(body) {
        if (body instanceof closure_1_0(closure_1_2[21]).JoinGuildRefusedError) {
          return true;
        } else {
          let code;
          if (body != null) {
            body = body.body;
            if (body != null) {
              code = body.code;
            }
          }
          const hasItem = null != code && set.has(code);
          return hasItem;
        }
      }
      if (c14 === 2) {
        c14 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp3 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          let obj2 = { value, done: true };
          return obj2;
        } else {
          return { value: "JSON", done: null };
        }
      } else {
        let c11;
        try {
          let obj40;
          let id2;
          let application_status2;
          let hasJoinedGuild;
          let canOpenVerification;
          let report;
          c14 = 2;
          switch (c13) {
            case 0:
            {
              if (arg0 === 1) {
                c14 = 3;
                throw value;
              } else if (arg0 === 2) {
                c14 = 3;
                let obj4 = { value, done: true };
                return obj4;
              } else {
                closure_4 = undefined;
                obj40 = undefined;
                application_status = undefined;
                value2 = undefined;
                id2 = undefined;
                assert = undefined;
                joinGuildResult = undefined;
                v23 = undefined;
                application_status2 = undefined;
                text = undefined;
                value3 = undefined;
                hasJoinedGuild = function hasJoinedGuild() {
                  const guild = closure_2_8.getGuild(closure_1_1);
                  let joinedAt;
                  if (guild != null) {
                    joinedAt = guild.joinedAt;
                  }
                  return null != joinedAt;
                };
                canOpenVerification = function canOpenVerification() {
                  let isValidResult = assert.isValid();
                  if (isValidResult) {
                    const guild = closure_2_8.getGuild(closure_1);
                    let joinedAt;
                    if (guild != null) {
                      joinedAt = guild.joinedAt;
                    }
                    isValidResult = null == joinedAt;
                  }
                  return isValidResult;
                };
                let source;
                if (closure_3 != null) {
                  source = tmp718.source;
                }
                closure_4 = tmp598;
                if (!hasJoinedGuild()) {
                  if (!set.has(guildId)) {
                    if (source === constants.WATERWHEELS_DISCOVER) {
                      DiscoverJoiningState;
                    }
                    set.add(guildId);
                    if (source === constants.WATERWHEELS_DISCOVER) {
                      const obj68 = DiscoverJoiningState;
                      const result = obj68.setDiscoverGuildJoining(tmp716, true);
                    }
                    value2 = false;
                    id2 = id.getId();
                    const obj69 = WaterwheelsDiscoverJoinAttribution;
                    assert = obj69.captureDiscoverJoinAttribution(id, () => {

                    }, DispatcherDefault);
                    c11 = 3;
                    const obj6 = { autoNavigate: false };
                    const joinGuild = GuildActionCreatorsDefault.joinGuild;
                    GuildActionCreatorsDefault;
                    const merged = Object.assign(tmp718);
                    joinGuildResult = joinGuild(tmp716, obj6);
                    c13 = 4;
                    c14 = 1;
                    return { value: joinGuildResult, done: false };
                  }
                }
                c14 = 3;
                return { value: "JSON", done: null };
              }
              break;
            }
            case 1:
            {
              id2 = closure_12;
              report = report2;
              obj = _report;
              c11 = 2;
              joinGuildResult = closure_4;
              if (joinGuildResult) {
                joinGuildResult = assert;
                if (assert.isValid()) {
                  if (null != obj40) {
                    if ("failed" !== obj40.outcome) {
                      if ("succeeded" === obj40.outcome) {
                        const obj63 = closure_137_0(closure_137_2[33]);
                        const result1 = obj63.triggerHapticFeedback(closure_137_0(closure_137_2[33]).HapticFeedbackTypes.NOTIFICATION_SUCCESS);
                      }
                      const intl20 = closure_137_0(closure_137_2[11]).intl;
                      joinGuildResult = intl20.string(closure_137_1(closure_137_2[12]).o0lCHT);
                      text = joinGuildResult;
                      if ("succeeded" === obj40.outcome) {
                        const intl21 = closure_137_0(closure_137_2[11]).intl;
                        text = intl21.string(closure_137_0(closure_137_2[11]).t.cEnaWx);
                      } else if ("pending" === obj40.outcome) {
                        const intl29 = closure_137_0(closure_137_2[11]).intl;
                        text = intl29.string(closure_137_0(closure_137_2[11]).t["9KFC98"]);
                      }
                      joinGuildResult = closure_137_1(closure_137_2[9]).open;
                      const obj9 = { text };
                      closure_137_1(closure_137_2[9]);
                      joinGuildResult("waterwheels-join-confirmation", obj9);
                    }
                  }
                }
              }
              value3 = report();
              c11 = 24;
              let tmp587 = canOpenVerification();
              if (tmp587) {
                joinGuildResult = application_status;
                tmp587 = null != application_status;
              }
              if (tmp587) {
                const obj13 = { type: "USER_GUILD_JOIN_REQUEST_UPDATE", guildId, request: application_status };
                const obj65 = closure_137_1(closure_137_2[15]);
                obj65.dispatch(obj13);
              }
              c11 = 0;
              joinGuildResult = set.delete(guildId);
              const tmp627 = closure_4;
              if (tmp627) {
                const obj73 = closure_137_0(closure_137_2[29]);
                const result2 = obj73.setDiscoverGuildJoining(guildId, false);
              }
              assert.dispose();
              joinGuildResult = value3;
              c13 = 32;
              c14 = 1;
              return { value: joinGuildResult, done: false };
            }
            case 2:
            {
              c11 = 0;
              break;
            }
            case 3:
            {
              c11 = 1;
              cause = closure_12;
              joinGuildResult = cause;
              const tmp479 = cause instanceof closure_137_0(closure_137_2[21]).JoinGuildRefusedError && null == cause.cause;
              if (!tmp479) {
                const obj17 = { outcome: "failed", reason: obj56.classifyWaterwheelsJoinFailure(cause) };
                obj40 = obj17;
                obj56 = closure_137_0(closure_137_2[32]);
              }
              joinGuildResult = assert;
              let isValidResult = assert.isValid();
              if (isValidResult) {
                joinGuildResult = isJoinFailureAlreadyShown(cause);
                isValidResult = !joinGuildResult;
              }
              if (isValidResult) {
                joinGuildResult = closure_137_16;
                const intl17 = closure_137_0(closure_137_2[11]).intl;
                closure_137_16(intl17.string(closure_137_1(closure_137_2[12]).grYfmA));
              }
              report = report2;
              obj = _report;
              c11 = 20;
              joinGuildResult = closure_4;
              if (joinGuildResult) {
                joinGuildResult = assert;
                if (assert.isValid()) {
                  if (null != obj40) {
                    if ("failed" !== obj40.outcome) {
                      if ("succeeded" === obj40.outcome) {
                        const obj57 = closure_137_0(closure_137_2[33]);
                        const result3 = obj57.triggerHapticFeedback(closure_137_0(closure_137_2[33]).HapticFeedbackTypes.NOTIFICATION_SUCCESS);
                      }
                      const intl18 = closure_137_0(closure_137_2[11]).intl;
                      joinGuildResult = intl18.string(closure_137_1(closure_137_2[12]).o0lCHT);
                      text = joinGuildResult;
                      if ("succeeded" === obj40.outcome) {
                        const intl19 = closure_137_0(closure_137_2[11]).intl;
                        text = intl19.string(closure_137_0(closure_137_2[11]).t.cEnaWx);
                      } else if ("pending" === obj40.outcome) {
                        const intl28 = closure_137_0(closure_137_2[11]).intl;
                        text = intl28.string(closure_137_0(closure_137_2[11]).t["9KFC98"]);
                      }
                      joinGuildResult = closure_137_1(closure_137_2[9]).open;
                      const obj19 = { text };
                      closure_137_1(closure_137_2[9]);
                      joinGuildResult("waterwheels-join-confirmation", obj19);
                    }
                  }
                }
              }
              value3 = report();
              c11 = 22;
              let tmp529 = canOpenVerification();
              if (tmp529) {
                joinGuildResult = application_status;
                tmp529 = null != application_status;
              }
              if (tmp529) {
                const obj21 = { type: "USER_GUILD_JOIN_REQUEST_UPDATE", guildId, request: application_status };
                const obj59 = closure_137_1(closure_137_2[15]);
                obj59.dispatch(obj21);
              }
              c11 = 0;
              joinGuildResult = set.delete(guildId);
              const tmp541 = closure_4;
              if (tmp541) {
                const obj61 = closure_137_0(closure_137_2[29]);
                const result4 = obj61.setDiscoverGuildJoining(guildId, false);
              }
              assert.dispose();
              joinGuildResult = value3;
              c13 = 29;
              c14 = 1;
              return { value: joinGuildResult, done: false };
            }
            case 4:
            {
              if (arg0 === 1) {
                c14 = 3;
                throw value;
              } else {
                application_status = value;
                if (arg0 === 2) {
                  report = report2;
                  obj = _report;
                  c11 = 4;
                  joinGuildResult = closure_4;
                  if (joinGuildResult) {
                    joinGuildResult = assert;
                    if (assert.isValid()) {
                      if (null != obj40) {
                        if ("failed" !== obj40.outcome) {
                          if ("succeeded" === obj40.outcome) {
                            const obj49 = closure_137_0(closure_137_2[33]);
                            const result5 = obj49.triggerHapticFeedback(closure_137_0(closure_137_2[33]).HapticFeedbackTypes.NOTIFICATION_SUCCESS);
                          }
                          const intl15 = closure_137_0(closure_137_2[11]).intl;
                          joinGuildResult = intl15.string(closure_137_1(closure_137_2[12]).o0lCHT);
                          text = joinGuildResult;
                          if ("succeeded" === obj40.outcome) {
                            const intl16 = closure_137_0(closure_137_2[11]).intl;
                            text = intl16.string(closure_137_0(closure_137_2[11]).t.cEnaWx);
                          } else if ("pending" === obj40.outcome) {
                            const intl27 = closure_137_0(closure_137_2[11]).intl;
                            text = intl27.string(closure_137_0(closure_137_2[11]).t["9KFC98"]);
                          }
                          joinGuildResult = closure_137_1(closure_137_2[9]).open;
                          const obj24 = { text };
                          closure_137_1(closure_137_2[9]);
                          joinGuildResult("waterwheels-join-confirmation", obj24);
                        }
                      }
                    }
                  }
                  value3 = report();
                  c11 = 6;
                  let tmp450 = canOpenVerification();
                  if (tmp450) {
                    joinGuildResult = application_status;
                    tmp450 = null != application_status;
                  }
                  if (tmp450) {
                    const obj25 = { type: "USER_GUILD_JOIN_REQUEST_UPDATE", guildId, request: application_status };
                    const obj51 = closure_137_1(closure_137_2[15]);
                    obj51.dispatch(obj25);
                  }
                  c11 = 0;
                  joinGuildResult = set.delete(guildId);
                  const tmp462 = closure_4;
                  if (tmp462) {
                    const obj53 = closure_137_0(closure_137_2[29]);
                    const result6 = obj53.setDiscoverGuildJoining(guildId, false);
                  }
                  assert.dispose();
                  joinGuildResult = value3;
                  c13 = 7;
                  c14 = 1;
                  return { value: joinGuildResult, done: false };
                } else {
                  joinGuildResult = assert.isValid();
                  if (joinGuildResult) {
                    let body = joinGuildResult.body;
                    closure_4 = body;
                    if (body == null) {
                      closure_4 = {};
                    }
                    joinGuildResult = closure_4;
                    v23 = closure_4;
                    if (v23.show_verification_form) {
                      const obj29 = { type: "DISCOVER_GUILD_VERIFICATION_REQUIRED", guildId };
                      const obj39 = closure_137_1(closure_137_2[15]);
                      obj39.dispatch(obj29);
                    }
                    joinGuildResult = hasJoinedGuild();
                    if (joinGuildResult) {
                      if (v23.show_verification_form) {
                        joinGuildResult = closure_137_0(closure_137_2[31]).shouldShowMembershipVerificationGate;
                        closure_137_0(closure_137_2[31]);
                        if (joinGuildResult(guildId)) {
                          joinGuildResult = { outcome: "verification_required" };
                        }
                        obj40 = joinGuildResult;
                        value2 = undefined;
                        report = report2;
                        obj = _report;
                        c11 = 10;
                        joinGuildResult = closure_4;
                        if (joinGuildResult) {
                          joinGuildResult = assert;
                          if (assert.isValid()) {
                            if (null != obj40) {
                              if ("failed" !== obj40.outcome) {
                                if ("succeeded" === obj40.outcome) {
                                  const obj43 = closure_137_0(closure_137_2[33]);
                                  const result7 = obj43.triggerHapticFeedback(closure_137_0(closure_137_2[33]).HapticFeedbackTypes.NOTIFICATION_SUCCESS);
                                }
                                const intl13 = closure_137_0(closure_137_2[11]).intl;
                                joinGuildResult = intl13.string(closure_137_1(closure_137_2[12]).o0lCHT);
                                text = joinGuildResult;
                                if ("succeeded" === obj40.outcome) {
                                  const intl14 = closure_137_0(closure_137_2[11]).intl;
                                  text = intl14.string(closure_137_0(closure_137_2[11]).t.cEnaWx);
                                } else if ("pending" === obj40.outcome) {
                                  const intl26 = closure_137_0(closure_137_2[11]).intl;
                                  text = intl26.string(closure_137_0(closure_137_2[11]).t["9KFC98"]);
                                }
                                joinGuildResult = closure_137_1(closure_137_2[9]).open;
                                const obj30 = { text };
                                closure_137_1(closure_137_2[9]);
                                joinGuildResult("waterwheels-join-confirmation", obj30);
                              }
                            }
                          }
                        }
                        value3 = report();
                        c11 = 12;
                        let tmp394 = canOpenVerification();
                        if (tmp394) {
                          joinGuildResult = application_status;
                          tmp394 = null != application_status;
                        }
                        if (tmp394) {
                          const obj34 = { type: "USER_GUILD_JOIN_REQUEST_UPDATE", guildId, request: application_status };
                          const obj45 = closure_137_1(closure_137_2[15]);
                          obj45.dispatch(obj34);
                        }
                        c11 = 0;
                        joinGuildResult = set.delete(guildId);
                        const tmp406 = closure_4;
                        if (tmp406) {
                          const obj47 = closure_137_0(closure_137_2[29]);
                          const result8 = obj47.setDiscoverGuildJoining(guildId, false);
                        }
                        assert.dispose();
                        joinGuildResult = value3;
                        c13 = 15;
                        c14 = 1;
                        return { value: joinGuildResult, done: false };
                      }
                      joinGuildResult = { outcome: "succeeded" };
                    } else {
                      joinGuildResult = tmp329.join_request;
                      application_status = undefined;
                      if (joinGuildResult != null) {
                        application_status = joinGuildResult.application_status;
                      }
                      application_status2 = application_status;
                      joinGuildResult = v23.show_verification_form;
                      if (joinGuildResult) {
                        joinGuildResult = assert.isValid();
                        if (joinGuildResult) {
                          c11 = 13;
                          joinGuildResult = id2;
                          c13 = 18;
                          c14 = 1;
                          const obj38 = { value: closure_137_22(guildId, id2), done: false };
                          return obj38;
                        }
                      }
                      joinGuildResult = hasJoinedGuild();
                      if (joinGuildResult) {
                        obj40 = { outcome: "succeeded" };
                      } else {
                        joinGuildResult = value2;
                        if (joinGuildResult) {
                          obj40 = { outcome: "verification_required" };
                        } else {
                          joinGuildResult = closure_137_0(closure_137_2[24]).GuildJoinRequestApplicationStatuses.APPROVED;
                          if (application_status2 === joinGuildResult) {
                            obj40 = { outcome: "succeeded" };
                          } else {
                            joinGuildResult = closure_137_0(closure_137_2[24]).GuildJoinRequestApplicationStatuses.SUBMITTED;
                            if (application_status2 === joinGuildResult) {
                              obj40 = { outcome: "pending" };
                            } else {
                              joinGuildResult = v23.show_verification_form;
                              if (!joinGuildResult) {
                                if (null == v23.join_request) {
                                  obj40 = { outcome: "succeeded" };
                                }
                              }
                              obj40 = { outcome: "verification_required" };
                            }
                          }
                        }
                      }
                      c11 = 1;
                    }
                  } else {
                    report = report2;
                    obj = _report;
                    c11 = 7;
                    joinGuildResult = closure_4;
                    if (joinGuildResult) {
                      joinGuildResult = assert.isValid();
                      if (joinGuildResult) {
                        joinGuildResult = obj40;
                        if (null != obj40) {
                          joinGuildResult = obj40.outcome;
                          if ("failed" !== joinGuildResult) {
                            joinGuildResult = obj40.outcome;
                            if ("succeeded" === joinGuildResult) {
                              const obj32 = closure_137_0(closure_137_2[33]);
                              joinGuildResult = obj32.triggerHapticFeedback(closure_137_0(closure_137_2[33]).HapticFeedbackTypes.NOTIFICATION_SUCCESS);
                            }
                            const intl11 = closure_137_0(closure_137_2[11]).intl;
                            text = intl11.string(closure_137_1(closure_137_2[12]).o0lCHT);
                            joinGuildResult = obj40.outcome;
                            if ("succeeded" === joinGuildResult) {
                              const intl12 = closure_137_0(closure_137_2[11]).intl;
                              joinGuildResult = intl12.string(closure_137_0(closure_137_2[11]).t.cEnaWx);
                              text = joinGuildResult;
                            } else {
                              joinGuildResult = obj40.outcome;
                              if ("pending" === joinGuildResult) {
                                const intl25 = closure_137_0(closure_137_2[11]).intl;
                                joinGuildResult = intl25.string(closure_137_0(closure_137_2[11]).t["9KFC98"]);
                                text = joinGuildResult;
                              }
                            }
                            const obj41 = { text };
                            const obj33 = closure_137_1(closure_137_2[9]);
                            joinGuildResult = obj33.open("waterwheels-join-confirmation", obj41);
                          }
                        }
                      }
                    }
                    value3 = report();
                    c11 = 9;
                    joinGuildResult = canOpenVerification() && null != application_status;
                    if (joinGuildResult) {
                      const obj42 = { type: "USER_GUILD_JOIN_REQUEST_UPDATE", guildId, request: application_status };
                      const obj35 = closure_137_1(closure_137_2[15]);
                      joinGuildResult = obj35.dispatch(obj42);
                    }
                    c11 = 0;
                    set.delete(guildId);
                    joinGuildResult = closure_4;
                    if (joinGuildResult) {
                      const obj37 = closure_137_0(closure_137_2[29]);
                      joinGuildResult = obj37.setDiscoverGuildJoining(guildId, false);
                    }
                    assert.dispose();
                    c13 = 11;
                    c14 = 1;
                    return { value: value3, done: false };
                  }
                }
              }
              break;
            }
            case 5:
            {
              c11 = 0;
              break;
            }
            case 6:
            {
              c11 = 0;
              set.delete(guildId);
              joinGuildResult = closure_4;
              const tmp254 = closure_12;
              if (joinGuildResult) {
                const obj31 = closure_137_0(closure_137_2[29]);
                joinGuildResult = obj31.setDiscoverGuildJoining(guildId, false);
              }
              joinGuildResult = assert.dispose();
              throw tmp254;
            }
            case 7:
            {
              if (arg0 === 1) {
                c14 = 3;
                throw value;
              } else if (arg0 === 2) {
                c14 = 3;
                return { value, done: true };
              } else {
                c14 = 3;
                return { value: application_status, done: true };
              }
              break;
            }
            case 8:
            {
              c11 = 5;
              if (canOpenVerification()) {
                joinGuildResult = closure_137_16;
                const intl10 = closure_137_0(closure_137_2[11]).intl;
                closure_137_16(intl10.string(closure_137_1(closure_137_2[12]).grYfmA));
              }
              break;
            }
            case 9:
            {
              c11 = 0;
              break;
            }
            case 10:
            {
              c11 = 0;
              set.delete(guildId);
              joinGuildResult = closure_4;
              const tmp232 = closure_12;
              if (joinGuildResult) {
                const obj28 = closure_137_0(closure_137_2[29]);
                joinGuildResult = obj28.setDiscoverGuildJoining(guildId, false);
              }
              joinGuildResult = assert.dispose();
              throw tmp232;
            }
            case 11:
            {
              if (arg0 === 1) {
                c14 = 3;
                throw value;
              } else if (arg0 === 2) {
                c14 = 3;
                return { value, done: true };
              } else {
                c14 = 3;
                return { value: "JSON", done: null };
              }
              break;
            }
            case 12:
            {
              c11 = 8;
              if (canOpenVerification()) {
                joinGuildResult = closure_137_16;
                const intl9 = closure_137_0(closure_137_2[11]).intl;
                closure_137_16(intl9.string(closure_137_1(closure_137_2[12]).grYfmA));
              }
              break;
            }
            case 13:
            {
              c11 = 0;
              break;
            }
            case 14:
            {
              c11 = 0;
              set.delete(guildId);
              joinGuildResult = closure_4;
              const tmp211 = closure_12;
              if (joinGuildResult) {
                const obj26 = closure_137_0(closure_137_2[29]);
                joinGuildResult = obj26.setDiscoverGuildJoining(guildId, false);
              }
              joinGuildResult = assert.dispose();
              throw tmp211;
            }
            case 15:
            {
              if (arg0 === 1) {
                c14 = 3;
                throw value;
              } else if (arg0 === 2) {
                c14 = 3;
                return { value, done: true };
              } else {
                c14 = 3;
                return { value: value2, done: true };
              }
              break;
            }
            case 16:
            {
              c11 = 11;
              if (canOpenVerification()) {
                joinGuildResult = closure_137_16;
                const intl8 = closure_137_0(closure_137_2[11]).intl;
                closure_137_16(intl8.string(closure_137_1(closure_137_2[12]).grYfmA));
              }
              break;
            }
            case 17:
            {
              c11 = 3;
              value2 = true;
              break;
            }
            case 18:
            {
              if (arg0 === 1) {
                c14 = 3;
                throw value;
              } else if (arg0 === 2) {
                report = report2;
                obj = _report;
                c11 = 14;
                joinGuildResult = closure_4;
                if (joinGuildResult) {
                  joinGuildResult = assert;
                  if (assert.isValid()) {
                    if (null != obj40) {
                      if ("failed" !== obj40.outcome) {
                        if ("succeeded" === obj40.outcome) {
                          const obj18 = closure_137_0(closure_137_2[33]);
                          const result9 = obj18.triggerHapticFeedback(closure_137_0(closure_137_2[33]).HapticFeedbackTypes.NOTIFICATION_SUCCESS);
                        }
                        const intl6 = closure_137_0(closure_137_2[11]).intl;
                        joinGuildResult = intl6.string(closure_137_1(closure_137_2[12]).o0lCHT);
                        text = joinGuildResult;
                        if ("succeeded" === obj40.outcome) {
                          const intl7 = closure_137_0(closure_137_2[11]).intl;
                          text = intl7.string(closure_137_0(closure_137_2[11]).t.cEnaWx);
                        } else if ("pending" === obj40.outcome) {
                          const intl24 = closure_137_0(closure_137_2[11]).intl;
                          text = intl24.string(closure_137_0(closure_137_2[11]).t["9KFC98"]);
                        }
                        joinGuildResult = closure_137_1(closure_137_2[9]).open;
                        const obj55 = { text };
                        closure_137_1(closure_137_2[9]);
                        joinGuildResult("waterwheels-join-confirmation", obj55);
                      }
                    }
                  }
                }
                value3 = report();
                c11 = 16;
                let tmp177 = canOpenVerification();
                if (tmp177) {
                  joinGuildResult = application_status;
                  tmp177 = null != application_status;
                }
                if (tmp177) {
                  const obj58 = { type: "USER_GUILD_JOIN_REQUEST_UPDATE", guildId, request: application_status };
                  const obj20 = closure_137_1(closure_137_2[15]);
                  obj20.dispatch(obj58);
                }
                c11 = 0;
                joinGuildResult = set.delete(guildId);
                const tmp189 = closure_4;
                if (tmp189) {
                  const obj22 = closure_137_0(closure_137_2[29]);
                  const result10 = obj22.setDiscoverGuildJoining(guildId, false);
                }
                assert.dispose();
                joinGuildResult = value3;
                c13 = 21;
                c14 = 1;
                return { value: joinGuildResult, done: false };
              } else {
                application_status = value;
                if (assert.isValid()) {
                  application_status2 = application_status.application_status;
                  c11 = 3;
                } else {
                  report = report2;
                  obj = _report;
                  c11 = 17;
                  const tmp83 = closure_4;
                  if (tmp83) {
                    if (assert.isValid()) {
                      if (null != obj40) {
                        if ("failed" !== obj40.outcome) {
                          if ("succeeded" === obj40.outcome) {
                            const obj11 = closure_137_0(closure_137_2[33]);
                            const result11 = obj11.triggerHapticFeedback(closure_137_0(closure_137_2[33]).HapticFeedbackTypes.NOTIFICATION_SUCCESS);
                          }
                          const intl4 = closure_137_0(closure_137_2[11]).intl;
                          text = intl4.string(closure_137_1(closure_137_2[12]).o0lCHT);
                          if ("succeeded" === obj40.outcome) {
                            const intl5 = closure_137_0(closure_137_2[11]).intl;
                            text = intl5.string(closure_137_0(closure_137_2[11]).t.cEnaWx);
                          } else if ("pending" === obj40.outcome) {
                            const intl23 = closure_137_0(closure_137_2[11]).intl;
                            text = intl23.string(closure_137_0(closure_137_2[11]).t["9KFC98"]);
                          }
                          const obj62 = { text };
                          const obj12 = closure_137_1(closure_137_2[9]);
                          obj12.open("waterwheels-join-confirmation", obj62);
                        }
                      }
                    }
                  }
                  value3 = report();
                  c11 = 19;
                  const tmp118 = canOpenVerification() && null != application_status;
                  if (tmp118) {
                    const obj64 = { type: "USER_GUILD_JOIN_REQUEST_UPDATE", guildId, request: application_status };
                    const obj14 = closure_137_1(closure_137_2[15]);
                    obj14.dispatch(obj64);
                  }
                  c11 = 0;
                  set.delete(guildId);
                  const tmp132 = closure_4;
                  if (tmp132) {
                    const obj16 = closure_137_0(closure_137_2[29]);
                    const result12 = obj16.setDiscoverGuildJoining(guildId, false);
                  }
                  assert.dispose();
                  c13 = 25;
                  c14 = 1;
                  return { value: value3, done: false };
                }
              }
              break;
            }
            case 19:
            {
              c11 = 0;
              break;
            }
            case 20:
            {
              c11 = 0;
              set.delete(guildId);
              joinGuildResult = closure_4;
              const tmp71 = closure_12;
              if (joinGuildResult) {
                const obj10 = closure_137_0(closure_137_2[29]);
                joinGuildResult = obj10.setDiscoverGuildJoining(guildId, false);
              }
              joinGuildResult = assert.dispose();
              throw tmp71;
            }
            case 21:
            {
              if (arg0 === 1) {
                c14 = 3;
                throw value;
              } else if (arg0 === 2) {
                c14 = 3;
                return { value, done: true };
              } else {
                c14 = 3;
                return { value, done: true };
              }
              break;
            }
            case 22:
            {
              c11 = 15;
              if (canOpenVerification()) {
                joinGuildResult = closure_137_16;
                const intl3 = closure_137_0(closure_137_2[11]).intl;
                closure_137_16(intl3.string(closure_137_1(closure_137_2[12]).grYfmA));
              }
              break;
            }
            case 23:
            {
              c11 = 0;
              break;
            }
            case 24:
            {
              c11 = 0;
              set.delete(guildId);
              joinGuildResult = closure_4;
              const tmp49 = closure_12;
              if (joinGuildResult) {
                const obj7 = closure_137_0(closure_137_2[29]);
                joinGuildResult = obj7.setDiscoverGuildJoining(guildId, false);
              }
              joinGuildResult = assert.dispose();
              throw tmp49;
            }
            case 25:
            {
              if (arg0 === 1) {
                c14 = 3;
                throw value;
              } else if (arg0 === 2) {
                c14 = 3;
                return { value, done: true };
              } else {
                c14 = 3;
                return { value: "JSON", done: null };
              }
              break;
            }
            case 26:
            {
              c11 = 18;
              if (canOpenVerification()) {
                joinGuildResult = closure_137_16;
                const intl2 = closure_137_0(closure_137_2[11]).intl;
                closure_137_16(intl2.string(closure_137_1(closure_137_2[12]).grYfmA));
              }
              break;
            }
            case 27:
            {
              c11 = 0;
              break;
            }
            case 28:
            {
              c11 = 0;
              set.delete(guildId);
              joinGuildResult = closure_4;
              const tmp28 = closure_12;
              if (joinGuildResult) {
                const obj5 = closure_137_0(closure_137_2[29]);
                joinGuildResult = obj5.setDiscoverGuildJoining(guildId, false);
              }
              joinGuildResult = assert.dispose();
              throw tmp28;
            }
            case 29:
            {
              if (arg0 === 1) {
                c14 = 3;
                throw value;
              } else if (arg0 === 2) {
                c14 = 3;
                return { value, done: true };
              }
              break;
            }
            case 30:
            {
              c11 = 21;
              if (canOpenVerification()) {
                joinGuildResult = closure_137_16;
                const intl = closure_137_0(closure_137_2[11]).intl;
                closure_137_16(intl.string(closure_137_1(closure_137_2[12]).grYfmA));
              }
              break;
            }
            case 31:
            {
              c11 = 0;
              const tmp10 = guildId;
              const tmp7 = closure_12;
              set.delete(guildId);
              joinGuildResult = closure_4;
              if (joinGuildResult) {
                let obj3 = closure_137_0(closure_137_2[29]);
                joinGuildResult = obj3.setDiscoverGuildJoining(guildId, false);
              }
              joinGuildResult = assert.dispose();
              throw tmp7;
            }
            case 32:
            {
              if (arg0 === 1) {
                c14 = 3;
                throw value;
              } else if (arg0 === 2) {
                c14 = 3;
                obj = { value, done: true };
                return obj;
              } else {
                throw id2;
              }
              break;
            }
            default:
            {
              c11 = 23;
              if (canOpenVerification()) {
                joinGuildResult = closure_137_16;
                const intl22 = closure_137_0(closure_137_2[11]).intl;
                closure_137_16(intl22.string(closure_137_1(closure_137_2[12]).grYfmA));
              }
              break;
            }
          }
        } catch (tmp638) {
          closure_12 = tmp638;
          switch (c11) {
            case 0:
            {
              c14 = 3;
              throw tmp639;
            }
            case 1:
            {
              c13 = 1;
              break;
            }
            case 2:
            {
              c13 = 2;
              break;
            }
            case 3:
            {
              c13 = 3;
              break;
            }
            case 4:
            {
              c13 = 5;
              break;
            }
            case 5:
            {
              c13 = 6;
              break;
            }
            case 6:
            {
              c13 = 8;
              break;
            }
            case 7:
            {
              c13 = 9;
              break;
            }
            case 8:
            {
              c13 = 10;
              break;
            }
            case 9:
            {
              c13 = 12;
              break;
            }
            case 10:
            {
              c13 = 13;
              break;
            }
            case 11:
            {
              c13 = 14;
              break;
            }
            case 12:
            {
              c13 = 16;
              break;
            }
            case 13:
            {
              c13 = 17;
              break;
            }
            case 14:
            {
              c13 = 19;
              break;
            }
            case 15:
            {
              c13 = 20;
              break;
            }
            case 16:
            {
              c13 = 22;
              break;
            }
            case 17:
            {
              c13 = 23;
              break;
            }
            case 18:
            {
              c13 = 24;
              break;
            }
            case 19:
            {
              c13 = 26;
              break;
            }
            case 20:
            {
              c13 = 27;
              break;
            }
            case 21:
            {
              c13 = 28;
              break;
            }
            case 22:
            {
              c13 = 30;
              break;
            }
            case 23:
            {
              c13 = 31;
              break;
            }
            default:
            {
              c13 = 33;
              break;
            }
          }
        }
      }
    })();
  });
  return obj(...arguments);
};
function runGuarded(requestNotifications, arg1) {
  return obj(...arguments);
}
obj = function _runGuarded() {
  obj = _asyncToGenerator(async (arg0, value) => {
    let closure_0 = arg0;
    let closure_1 = value;
    if (c6 === 2) {
      c6 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp4 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj2 = { value, done: true };
        return obj2;
      } else {
        return { value: "JSON", done: null };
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
            const obj3 = { value, done: true };
            return obj3;
          } else {
            let closure_3 = tmp;
            let closure_2 = tmp2;
            closure_0 = closure_1;
            c4 = 1;
            c5 = 2;
            c6 = 1;
            const obj4 = { value: closure_0(), done: false };
            return obj4;
          }
        } else {
          if (1 === tmp5) {
            c4 = 0;
            closure_131_16(closure_0());
          } else if (arg0 === 1) {
            c6 = 3;
            throw value;
          } else if (arg0 === 2) {
            c4 = 0;
            c6 = 3;
            obj = { value, done: true };
            return obj;
          } else {
            c4 = 0;
          }
          c6 = 3;
          return { value: "JSON", done: null };
        }
      } catch (tmp13) {
        if (0 === c4) {
          c6 = 3;
          throw tmp13;
        } else {
          c5 = 1;
        }
      }
    }
  });
  return obj(...arguments);
};
({ AbortCodes, Endpoints: c10, JoinGuildSources: unpackModuleId, PlatformTypes } = Constants);
let closure_12 = NativePermissionConstants.NotificationAuthorizationStatus;
let items = [, , ];
({ USER_GUILD_JOIN_LARGE_GUILD_UNDERAGE_DISALLOWED: arr[0], TOO_MANY_USER_GUILDS: arr[1], GUILD_AT_CAPACITY: arr[2] } = AbortCodes);
let set = new Set(items);
new Set(Object.values(PlatformTypes));
const waterwheels = "waterwheels";
new Set(Object.values(MemberVerificationTypes.GuildJoinRequestApplicationStatuses));
let result = size.fileFinishedImporting("modules/waterwheels/actions/native/useWaterwheelsActions.tsx");

export function useWaterwheelsActions() {
  const useRef = react.useRef;
  set = new Set();
  let ref = useRef(set);
  return react.useCallback((type, arg1, arg2) => {
    let _location;
    ref = type;
    type = type.type;
    if (WaterwheelsCardTypes.WaterwheelsActionType.JOIN_GUILD === type) {
      return joinWaterwheelsGuild(ref.current, type.value.guild_id, arg1, arg2);
    } else if (WaterwheelsCardTypes.WaterwheelsActionType.OPEN_GUILD === type) {
      return runGuarded(() => {
        function openWaterwheelsGuild() {
          return closure_1_24(...arguments);
        }
        return openWaterwheelsGuild(closure_0.value.guild_id);
      }, () => {
        const intl = ref(closure_1_2[11]).intl;
        return intl.string(closure_1_1(closure_1_2[12]).d6U01J);
      });
    } else if (WaterwheelsCardTypes.WaterwheelsActionType.OPEN_CONNECTION === type) {
      return runGuarded(() => {
        const provider = closure_0.value.provider;
        if (set.has(provider)) {
          obj = { platformType: provider, location: _location };
          closure_2_1(closure_2_2[20])(obj);
        }
      }, () => {
        const intl = ref(closure_1_2[11]).intl;
        return intl.string(closure_1_1(closure_1_2[12])["rdTp+3"]);
      });
    } else if (WaterwheelsCardTypes.WaterwheelsActionType.OPEN_URI === type) {
      return runGuarded(() => {
        obj = ref(closure_2_2[13]);
        const obj2 = { href: closure_0.value.url };
        return obj.handleClick(obj2);
      }, () => {
        const intl = ref(closure_1_2[11]).intl;
        return intl.string(closure_1_1(closure_1_2[12])["4a9Wgk"]);
      });
    } else if (WaterwheelsCardTypes.WaterwheelsActionType.OPEN_NUDGE === type) {
      return runGuarded(requestNotifications, () => {
        const intl = ref(closure_1_2[11]).intl;
        return intl.string(closure_1_1(closure_1_2[12])["4BoMhv"]);
      });
    } else if (WaterwheelsCardTypes.WaterwheelsActionType.OPEN_GAME === type) {
      return openWaterwheelsGame(type.value.game_id);
    } else {
      return Promise.resolve(type);
    }
  }, []);
}
export { openWaterwheelsGame };
export { joinWaterwheelsGuild };
