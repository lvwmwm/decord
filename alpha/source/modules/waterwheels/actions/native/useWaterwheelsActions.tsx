// Module ID: 18540
// Function ID: 18541
// Name: useWaterwheelsActions
// Dependencies: [5, 19, 2146, 5275, 502, 5113, 13398, 1071, 6581, 5953, 8996, 1113, 2689, 7975, 18541, 572, 9400, 9375, 9403, 9408, 7910, 6638, 6596, 13411, 5277, 8997, 1287, 9006, 6639, 18542, 6634, 6783, 18543, 8993, 5673, 2]
// Exports: useWaterwheelsActions

// Module 18540 (useWaterwheelsActions)
import DispatcherDefault from "Dispatcher" /* 572 */;
import MemberVerificationTypes from "MemberVerificationTypes" /* 5277 */;
import ToastActionCreatorsDefault from "ToastActionCreators" /* 5953 */;
import NativePermissionConstants from "NativePermissionConstants" /* 6581 */;
import react_nativeDefault from "react-native" /* 6596 */;
import GuildActionCreatorsDefault from "GuildActionCreators" /* 6634 */;
import WaterwheelsCardTypes from "WaterwheelsCardTypes" /* 8996 */;
import DiscoverRequestDeadline from "DiscoverRequestDeadline" /* 8997 */;
import GuildDiscoveryUtils from "GuildDiscoveryUtils" /* 9006 */;
import GameActionCreators from "GameActionCreators" /* 9375 */;
import NotificationUtilsDefault from "NotificationUtils" /* 13411 */;
import WaterwheelsDiscoverJoinAttribution from "WaterwheelsDiscoverJoinAttribution" /* 18541 */;
import DiscoverJoiningState from "DiscoverJoiningState" /* 18542 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import react from "react" /* 19 */;
import GameStore from "GameStore" /* 2146 */;
import UserGuildJoinRequestStore from "UserGuildJoinRequestStore" /* 5275 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;
import GuildStore from "GuildStore" /* 5113 */;
import PushNotificationPermissionStore from "PushNotificationPermissionStore" /* 13398 */;
import Constants from "Constants" /* 1071 */;
import size from "module_2" /* 2 */;

let application_status, assert, c0, c1, cause, closure_4, disposeResult, game, joinGuildResult, request, shouldOpenGameProfile, type, v23, value2;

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
          return { value: "IconComponent", done: "IconComponent" };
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
                return { value: "IconComponent", done: "IconComponent" };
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
          return { value: "IconComponent", done: "IconComponent" };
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
  let constants;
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
        return { value: "IconComponent", done: "IconComponent" };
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
        return { value: "IconComponent", done: "IconComponent" };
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
        return { value: "IconComponent", done: "IconComponent" };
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
            obj6 = DiscoverRequestDeadline;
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
          return { value: "IconComponent", done: "IconComponent" };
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
              return { value: "IconComponent", done: "IconComponent" };
            }
          }
          c6 = 3;
          return { value: "IconComponent", done: "IconComponent" };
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
  let constants;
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
      let intl10;
      let intl11;
      let intl13;
      let intl14;
      let intl4;
      let intl5;
      let intl9;
      let obj54;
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
              return { value: "IconComponent", done: "IconComponent" };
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
                  const isValidResult = null != obj39 && assert.isValid();
                  if (isValidResult) {
                    let tmp7Result;
                    if (closure_2_2 != null) {
                      tmp7Result = tmp7(obj39);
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
              return { value: "IconComponent", done: "IconComponent" };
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
          let obj3 = { value, done: true };
          return obj3;
        } else {
          return { value: "IconComponent", done: "IconComponent" };
        }
      } else {
        let c11;
        try {
          let obj39;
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
                return { value, done: true };
              } else {
                closure_4 = undefined;
                obj39 = undefined;
                application_status = undefined;
                value2 = undefined;
                id2 = undefined;
                assert = undefined;
                joinGuildResult = undefined;
                v23 = undefined;
                application_status2 = undefined;
                set = undefined;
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
                  source = tmp611.source;
                }
                closure_4 = tmp559;
                if (!hasJoinedGuild()) {
                  if (!set.has(guildId)) {
                    if (source === constants.WATERWHEELS_DISCOVER) {
                      DiscoverJoiningState;
                    }
                    set.add(guildId);
                    if (source === constants.WATERWHEELS_DISCOVER) {
                      const obj66 = DiscoverJoiningState;
                      const result = obj66.setDiscoverGuildJoining(tmp609, true);
                    }
                    value2 = false;
                    id2 = id.getId();
                    const obj67 = WaterwheelsDiscoverJoinAttribution;
                    assert = obj67.captureDiscoverJoinAttribution(id, () => {

                    }, DispatcherDefault);
                    c11 = 2;
                    const obj7 = { autoNavigate: false };
                    const joinGuild = GuildActionCreatorsDefault.joinGuild;
                    GuildActionCreatorsDefault;
                    const merged = Object.assign(tmp611);
                    joinGuildResult = joinGuild(tmp609, obj7);
                    c13 = 3;
                    c14 = 1;
                    return { value: joinGuildResult, done: false };
                  }
                }
                c14 = 3;
                return { value: "IconComponent", done: "IconComponent" };
              }
              break;
            }
            case 1:
            {
              id2 = closure_12;
              c11 = 0;
              report = report2;
              obj = _report;
              let isValidResult = closure_4 && assert.isValid();
              if (isValidResult) {
                joinGuildResult = undefined;
                if (obj39 != null) {
                  joinGuildResult = obj39.outcome;
                }
                isValidResult = "succeeded" === joinGuildResult;
              }
              if (isValidResult) {
                joinGuildResult = closure_137_1(closure_137_2[33]);
                joinGuildResult.recordDiscoverJoin();
              }
              c11 = 22;
              let isValidResult1 = closure_4 && assert.isValid();
              if (isValidResult1) {
                joinGuildResult = undefined;
                if (obj39 != null) {
                  joinGuildResult = obj39.outcome;
                }
                isValidResult1 = "succeeded" === joinGuildResult;
              }
              if (isValidResult1) {
                const obj61 = closure_137_0(closure_137_2[34]);
                const result1 = obj61.triggerHapticFeedback(closure_137_0(closure_137_2[34]).HapticFeedbackTypes.NOTIFICATION_SUCCESS);
                joinGuildResult = closure_137_1(closure_137_2[9]).open;
                const obj11 = { text: intl14.string(closure_137_0(closure_137_2[11]).t.cEnaWx), variant: "success" };
                closure_137_1(closure_137_2[9]);
                intl14 = closure_137_0(closure_137_2[11]).intl;
                joinGuildResult("waterwheels-join-confirmation", obj11);
              }
              set = report();
              c11 = 24;
              let tmp548 = canOpenVerification();
              if (tmp548) {
                joinGuildResult = application_status;
                tmp548 = null != application_status;
              }
              if (tmp548) {
                const obj13 = { type: "USER_GUILD_JOIN_REQUEST_UPDATE", guildId, request: application_status };
                const obj63 = closure_137_1(closure_137_2[15]);
                obj63.dispatch(obj13);
              }
              c11 = 0;
              joinGuildResult = set.delete(guildId);
              const tmp588 = closure_4;
              if (tmp588) {
                const obj71 = closure_137_0(closure_137_2[29]);
                const result2 = obj71.setDiscoverGuildJoining(guildId, false);
              }
              assert.dispose();
              joinGuildResult = set;
              c13 = 32;
              c14 = 1;
              return { value: joinGuildResult, done: false };
            }
            case 2:
            {
              c11 = 1;
              cause = closure_12;
              joinGuildResult = cause;
              const tmp452 = cause instanceof closure_137_0(closure_137_2[21]).JoinGuildRefusedError && null == cause.cause;
              if (!tmp452) {
                const obj17 = { outcome: "failed", reason: obj54.classifyWaterwheelsJoinFailure(cause) };
                obj39 = obj17;
                obj54 = closure_137_0(closure_137_2[32]);
              }
              joinGuildResult = assert;
              let isValidResult2 = assert.isValid();
              if (isValidResult2) {
                joinGuildResult = isJoinFailureAlreadyShown(cause);
                isValidResult2 = !joinGuildResult;
              }
              if (isValidResult2) {
                joinGuildResult = closure_137_16;
                const intl12 = closure_137_0(closure_137_2[11]).intl;
                closure_137_16(intl12.string(closure_137_1(closure_137_2[12]).grYfmA));
              }
              c11 = 0;
              report = report2;
              obj = _report;
              let isValidResult3 = closure_4 && assert.isValid();
              if (isValidResult3) {
                joinGuildResult = undefined;
                if (obj39 != null) {
                  joinGuildResult = obj39.outcome;
                }
                isValidResult3 = "succeeded" === joinGuildResult;
              }
              if (isValidResult3) {
                joinGuildResult = closure_137_1(closure_137_2[33]);
                joinGuildResult.recordDiscoverJoin();
              }
              c11 = 19;
              let isValidResult4 = closure_4 && assert.isValid();
              if (isValidResult4) {
                joinGuildResult = undefined;
                if (obj39 != null) {
                  joinGuildResult = obj39.outcome;
                }
                isValidResult4 = "succeeded" === joinGuildResult;
              }
              if (isValidResult4) {
                const obj55 = closure_137_0(closure_137_2[34]);
                const result3 = obj55.triggerHapticFeedback(closure_137_0(closure_137_2[34]).HapticFeedbackTypes.NOTIFICATION_SUCCESS);
                joinGuildResult = closure_137_1(closure_137_2[9]).open;
                const obj19 = { text: intl13.string(closure_137_0(closure_137_2[11]).t.cEnaWx), variant: "success" };
                closure_137_1(closure_137_2[9]);
                intl13 = closure_137_0(closure_137_2[11]).intl;
                joinGuildResult("waterwheels-join-confirmation", obj19);
              }
              set = report();
              c11 = 21;
              let tmp496 = canOpenVerification();
              if (tmp496) {
                joinGuildResult = application_status;
                tmp496 = null != application_status;
              }
              if (tmp496) {
                const obj21 = { type: "USER_GUILD_JOIN_REQUEST_UPDATE", guildId, request: application_status };
                const obj57 = closure_137_1(closure_137_2[15]);
                obj57.dispatch(obj21);
              }
              c11 = 0;
              joinGuildResult = set.delete(guildId);
              const tmp508 = closure_4;
              if (tmp508) {
                const obj59 = closure_137_0(closure_137_2[29]);
                const result4 = obj59.setDiscoverGuildJoining(guildId, false);
              }
              assert.dispose();
              joinGuildResult = set;
              c13 = 28;
              c14 = 1;
              return { value: joinGuildResult, done: false };
            }
            case 3:
            {
              if (arg0 === 1) {
                c14 = 3;
                throw value;
              } else {
                application_status = value;
                if (arg0 === 2) {
                  c11 = 0;
                  report = report2;
                  obj = _report;
                  let isValidResult5 = closure_4 && assert.isValid();
                  if (isValidResult5) {
                    joinGuildResult = undefined;
                    if (obj39 != null) {
                      joinGuildResult = obj39.outcome;
                    }
                    isValidResult5 = "succeeded" === joinGuildResult;
                  }
                  if (isValidResult5) {
                    joinGuildResult = closure_137_1(closure_137_2[33]);
                    joinGuildResult.recordDiscoverJoin();
                  }
                  c11 = 3;
                  let isValidResult6 = closure_4 && assert.isValid();
                  if (isValidResult6) {
                    joinGuildResult = undefined;
                    if (obj39 != null) {
                      joinGuildResult = obj39.outcome;
                    }
                    isValidResult6 = "succeeded" === joinGuildResult;
                  }
                  if (isValidResult6) {
                    const obj47 = closure_137_0(closure_137_2[34]);
                    const result5 = obj47.triggerHapticFeedback(closure_137_0(closure_137_2[34]).HapticFeedbackTypes.NOTIFICATION_SUCCESS);
                    joinGuildResult = closure_137_1(closure_137_2[9]).open;
                    const obj23 = { text: intl11.string(closure_137_0(closure_137_2[11]).t.cEnaWx), variant: "success" };
                    closure_137_1(closure_137_2[9]);
                    intl11 = closure_137_0(closure_137_2[11]).intl;
                    joinGuildResult("waterwheels-join-confirmation", obj23);
                  }
                  set = report();
                  c11 = 5;
                  let tmp423 = canOpenVerification();
                  if (tmp423) {
                    joinGuildResult = application_status;
                    tmp423 = null != application_status;
                  }
                  if (tmp423) {
                    const obj25 = { type: "USER_GUILD_JOIN_REQUEST_UPDATE", guildId, request: application_status };
                    const obj49 = closure_137_1(closure_137_2[15]);
                    obj49.dispatch(obj25);
                  }
                  c11 = 0;
                  joinGuildResult = set.delete(guildId);
                  const tmp435 = closure_4;
                  if (tmp435) {
                    const obj51 = closure_137_0(closure_137_2[29]);
                    const result6 = obj51.setDiscoverGuildJoining(guildId, false);
                  }
                  assert.dispose();
                  joinGuildResult = set;
                  c13 = 6;
                  c14 = 1;
                  return { value: joinGuildResult, done: false };
                } else {
                  joinGuildResult = assert;
                  if (assert.isValid()) {
                    let body = joinGuildResult.body;
                    closure_4 = body;
                    if (body == null) {
                      closure_4 = {};
                    }
                    joinGuildResult = closure_4;
                    v23 = closure_4;
                    if (v23.show_verification_form) {
                      const obj28 = { type: "DISCOVER_GUILD_VERIFICATION_REQUIRED", guildId };
                      const obj36 = closure_137_1(closure_137_2[15]);
                      obj36.dispatch(obj28);
                    }
                    joinGuildResult = hasJoinedGuild();
                    if (joinGuildResult) {
                      if (v23.show_verification_form) {
                        let obj31;
                        joinGuildResult = closure_137_0(closure_137_2[31]).shouldShowMembershipVerificationGate;
                        closure_137_0(closure_137_2[31]);
                        if (joinGuildResult(guildId)) {
                          obj31 = { outcome: "verification_required" };
                        }
                        obj39 = obj31;
                        value2 = undefined;
                        c11 = 0;
                        report = report2;
                        obj = _report;
                        let isValidResult7 = closure_4 && assert.isValid();
                        if (isValidResult7) {
                          joinGuildResult = undefined;
                          if (obj39 != null) {
                            joinGuildResult = obj39.outcome;
                          }
                          isValidResult7 = "succeeded" === joinGuildResult;
                        }
                        if (isValidResult7) {
                          joinGuildResult = closure_137_1(closure_137_2[33]);
                          joinGuildResult.recordDiscoverJoin();
                        }
                        c11 = 9;
                        let isValidResult8 = closure_4 && assert.isValid();
                        if (isValidResult8) {
                          joinGuildResult = undefined;
                          if (obj39 != null) {
                            joinGuildResult = obj39.outcome;
                          }
                          isValidResult8 = "succeeded" === joinGuildResult;
                        }
                        if (isValidResult8) {
                          const obj41 = closure_137_0(closure_137_2[34]);
                          const result7 = obj41.triggerHapticFeedback(closure_137_0(closure_137_2[34]).HapticFeedbackTypes.NOTIFICATION_SUCCESS);
                          joinGuildResult = closure_137_1(closure_137_2[9]).open;
                          const obj33 = { text: intl10.string(closure_137_0(closure_137_2[11]).t.cEnaWx), variant: "success" };
                          closure_137_1(closure_137_2[9]);
                          intl10 = closure_137_0(closure_137_2[11]).intl;
                          joinGuildResult("waterwheels-join-confirmation", obj33);
                        }
                        set = report();
                        c11 = 11;
                        let tmp373 = canOpenVerification();
                        if (tmp373) {
                          joinGuildResult = application_status;
                          tmp373 = null != application_status;
                        }
                        if (tmp373) {
                          const obj35 = { type: "USER_GUILD_JOIN_REQUEST_UPDATE", guildId, request: application_status };
                          const obj43 = closure_137_1(closure_137_2[15]);
                          obj43.dispatch(obj35);
                        }
                        c11 = 0;
                        joinGuildResult = set.delete(guildId);
                        const tmp385 = closure_4;
                        if (tmp385) {
                          const obj45 = closure_137_0(closure_137_2[29]);
                          const result8 = obj45.setDiscoverGuildJoining(guildId, false);
                        }
                        assert.dispose();
                        joinGuildResult = set;
                        c13 = 14;
                        c14 = 1;
                        return { value: joinGuildResult, done: false };
                      }
                      obj31 = { outcome: "succeeded" };
                    } else {
                      joinGuildResult = tmp314.join_request;
                      application_status = undefined;
                      if (joinGuildResult != null) {
                        application_status = joinGuildResult.application_status;
                      }
                      application_status2 = application_status;
                      joinGuildResult = v23.show_verification_form;
                      if (joinGuildResult) {
                        joinGuildResult = assert.isValid();
                        if (joinGuildResult) {
                          c11 = 12;
                          joinGuildResult = id2;
                          c13 = 17;
                          c14 = 1;
                          const obj38 = { value: closure_137_22(guildId, id2), done: false };
                          return obj38;
                        }
                      }
                      joinGuildResult = hasJoinedGuild();
                      if (joinGuildResult) {
                        obj39 = { outcome: "succeeded" };
                      } else {
                        joinGuildResult = value2;
                        if (joinGuildResult) {
                          obj39 = { outcome: "verification_required" };
                        } else {
                          joinGuildResult = closure_137_0(closure_137_2[24]).GuildJoinRequestApplicationStatuses.APPROVED;
                          if (application_status2 === joinGuildResult) {
                            obj39 = { outcome: "succeeded" };
                          } else {
                            joinGuildResult = closure_137_0(closure_137_2[24]).GuildJoinRequestApplicationStatuses.SUBMITTED;
                            if (application_status2 === joinGuildResult) {
                              obj39 = { outcome: "pending" };
                            } else {
                              joinGuildResult = v23.show_verification_form;
                              if (!joinGuildResult) {
                                if (null == v23.join_request) {
                                  obj39 = { outcome: "succeeded" };
                                }
                              }
                              obj39 = { outcome: "verification_required" };
                            }
                          }
                        }
                      }
                      c11 = 1;
                    }
                  } else {
                    c11 = 0;
                    report = report2;
                    obj = _report;
                    let isValidResult9 = closure_4 && assert.isValid();
                    if (isValidResult9) {
                      joinGuildResult = undefined;
                      if (obj39 != null) {
                        joinGuildResult = obj39.outcome;
                      }
                      isValidResult9 = "succeeded" === joinGuildResult;
                    }
                    if (isValidResult9) {
                      joinGuildResult = closure_137_1(closure_137_2[33]);
                      joinGuildResult.recordDiscoverJoin();
                    }
                    c11 = 6;
                    let isValidResult10 = closure_4 && assert.isValid();
                    if (isValidResult10) {
                      joinGuildResult = undefined;
                      if (obj39 != null) {
                        joinGuildResult = obj39.outcome;
                      }
                      isValidResult10 = "succeeded" === joinGuildResult;
                    }
                    if (isValidResult10) {
                      const obj30 = closure_137_0(closure_137_2[34]);
                      const result9 = obj30.triggerHapticFeedback(closure_137_0(closure_137_2[34]).HapticFeedbackTypes.NOTIFICATION_SUCCESS);
                      joinGuildResult = closure_137_1(closure_137_2[9]).open;
                      const obj40 = { text: intl9.string(closure_137_0(closure_137_2[11]).t.cEnaWx), variant: "success" };
                      closure_137_1(closure_137_2[9]);
                      intl9 = closure_137_0(closure_137_2[11]).intl;
                      joinGuildResult("waterwheels-join-confirmation", obj40);
                    }
                    set = report();
                    c11 = 8;
                    let tmp278 = canOpenVerification();
                    if (tmp278) {
                      joinGuildResult = application_status;
                      tmp278 = null != application_status;
                    }
                    if (tmp278) {
                      const obj42 = { type: "USER_GUILD_JOIN_REQUEST_UPDATE", guildId, request: application_status };
                      const obj32 = closure_137_1(closure_137_2[15]);
                      obj32.dispatch(obj42);
                    }
                    c11 = 0;
                    joinGuildResult = set.delete(guildId);
                    const tmp290 = closure_4;
                    if (tmp290) {
                      const obj34 = closure_137_0(closure_137_2[29]);
                      const result10 = obj34.setDiscoverGuildJoining(guildId, false);
                    }
                    assert.dispose();
                    joinGuildResult = set;
                    c13 = 10;
                    c14 = 1;
                    return { value: joinGuildResult, done: false };
                  }
                }
              }
              break;
            }
            case 4:
            {
              c11 = 0;
              break;
            }
            case 5:
            {
              c11 = 0;
              set.delete(guildId);
              joinGuildResult = closure_4;
              const tmp239 = closure_12;
              if (joinGuildResult) {
                const obj29 = closure_137_0(closure_137_2[29]);
                joinGuildResult = obj29.setDiscoverGuildJoining(guildId, false);
              }
              joinGuildResult = assert.dispose();
              throw tmp239;
            }
            case 6:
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
            case 7:
            {
              c11 = 4;
              if (canOpenVerification()) {
                joinGuildResult = closure_137_16;
                const intl8 = closure_137_0(closure_137_2[11]).intl;
                closure_137_16(intl8.string(closure_137_1(closure_137_2[12]).grYfmA));
              }
              break;
            }
            case 8:
            {
              c11 = 0;
              break;
            }
            case 9:
            {
              c11 = 0;
              set.delete(guildId);
              joinGuildResult = closure_4;
              const tmp217 = closure_12;
              if (joinGuildResult) {
                const obj26 = closure_137_0(closure_137_2[29]);
                joinGuildResult = obj26.setDiscoverGuildJoining(guildId, false);
              }
              joinGuildResult = assert.dispose();
              throw tmp217;
            }
            case 10:
            {
              if (arg0 === 1) {
                c14 = 3;
                throw value;
              } else if (arg0 === 2) {
                c14 = 3;
                return { value, done: true };
              } else {
                c14 = 3;
                return { value: "IconComponent", done: "IconComponent" };
              }
              break;
            }
            case 11:
            {
              c11 = 7;
              if (canOpenVerification()) {
                joinGuildResult = closure_137_16;
                const intl7 = closure_137_0(closure_137_2[11]).intl;
                closure_137_16(intl7.string(closure_137_1(closure_137_2[12]).grYfmA));
              }
              break;
            }
            case 12:
            {
              c11 = 0;
              break;
            }
            case 13:
            {
              c11 = 0;
              set.delete(guildId);
              joinGuildResult = closure_4;
              const tmp196 = closure_12;
              if (joinGuildResult) {
                const obj24 = closure_137_0(closure_137_2[29]);
                joinGuildResult = obj24.setDiscoverGuildJoining(guildId, false);
              }
              joinGuildResult = assert.dispose();
              throw tmp196;
            }
            case 14:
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
            case 15:
            {
              c11 = 10;
              if (canOpenVerification()) {
                joinGuildResult = closure_137_16;
                const intl6 = closure_137_0(closure_137_2[11]).intl;
                closure_137_16(intl6.string(closure_137_1(closure_137_2[12]).grYfmA));
              }
              break;
            }
            case 16:
            {
              c11 = 2;
              value2 = true;
              break;
            }
            case 17:
            {
              if (arg0 === 1) {
                c14 = 3;
                throw value;
              } else if (arg0 === 2) {
                c11 = 0;
                report = report2;
                obj = _report;
                let isValidResult11 = closure_4 && assert.isValid();
                if (isValidResult11) {
                  joinGuildResult = undefined;
                  if (obj39 != null) {
                    joinGuildResult = obj39.outcome;
                  }
                  isValidResult11 = "succeeded" === joinGuildResult;
                }
                if (isValidResult11) {
                  joinGuildResult = closure_137_1(closure_137_2[33]);
                  joinGuildResult.recordDiscoverJoin();
                }
                c11 = 13;
                let isValidResult12 = closure_4 && assert.isValid();
                if (isValidResult12) {
                  joinGuildResult = undefined;
                  if (obj39 != null) {
                    joinGuildResult = obj39.outcome;
                  }
                  isValidResult12 = "succeeded" === joinGuildResult;
                }
                if (isValidResult12) {
                  const obj16 = closure_137_0(closure_137_2[34]);
                  const result11 = obj16.triggerHapticFeedback(closure_137_0(closure_137_2[34]).HapticFeedbackTypes.NOTIFICATION_SUCCESS);
                  joinGuildResult = closure_137_1(closure_137_2[9]).open;
                  const obj56 = { text: intl5.string(closure_137_0(closure_137_2[11]).t.cEnaWx), variant: "success" };
                  closure_137_1(closure_137_2[9]);
                  intl5 = closure_137_0(closure_137_2[11]).intl;
                  joinGuildResult("waterwheels-join-confirmation", obj56);
                }
                set = report();
                c11 = 15;
                let tmp162 = canOpenVerification();
                if (tmp162) {
                  joinGuildResult = application_status;
                  tmp162 = null != application_status;
                }
                if (tmp162) {
                  const obj58 = { type: "USER_GUILD_JOIN_REQUEST_UPDATE", guildId, request: application_status };
                  const obj18 = closure_137_1(closure_137_2[15]);
                  obj18.dispatch(obj58);
                }
                c11 = 0;
                joinGuildResult = set.delete(guildId);
                const tmp174 = closure_4;
                if (tmp174) {
                  const obj20 = closure_137_0(closure_137_2[29]);
                  const result12 = obj20.setDiscoverGuildJoining(guildId, false);
                }
                assert.dispose();
                joinGuildResult = set;
                c13 = 20;
                c14 = 1;
                return { value: joinGuildResult, done: false };
              } else {
                application_status = value;
                joinGuildResult = assert;
                if (assert.isValid()) {
                  application_status2 = application_status.application_status;
                  c11 = 2;
                } else {
                  c11 = 0;
                  report = report2;
                  obj = _report;
                  let isValidResult13 = closure_4 && assert.isValid();
                  if (isValidResult13) {
                    joinGuildResult = undefined;
                    if (obj39 != null) {
                      joinGuildResult = obj39.outcome;
                    }
                    isValidResult13 = "succeeded" === joinGuildResult;
                  }
                  if (isValidResult13) {
                    joinGuildResult = closure_137_1(closure_137_2[33]);
                    joinGuildResult.recordDiscoverJoin();
                  }
                  c11 = 16;
                  let isValidResult14 = closure_4 && assert.isValid();
                  if (isValidResult14) {
                    joinGuildResult = undefined;
                    if (obj39 != null) {
                      joinGuildResult = obj39.outcome;
                    }
                    isValidResult14 = "succeeded" === joinGuildResult;
                  }
                  if (isValidResult14) {
                    const obj10 = closure_137_0(closure_137_2[34]);
                    const result13 = obj10.triggerHapticFeedback(closure_137_0(closure_137_2[34]).HapticFeedbackTypes.NOTIFICATION_SUCCESS);
                    joinGuildResult = closure_137_1(closure_137_2[9]).open;
                    const obj62 = { text: intl4.string(closure_137_0(closure_137_2[11]).t.cEnaWx), variant: "success" };
                    closure_137_1(closure_137_2[9]);
                    intl4 = closure_137_0(closure_137_2[11]).intl;
                    joinGuildResult("waterwheels-join-confirmation", obj62);
                  }
                  set = report();
                  c11 = 18;
                  let tmp111 = canOpenVerification();
                  if (tmp111) {
                    joinGuildResult = application_status;
                    tmp111 = null != application_status;
                  }
                  if (tmp111) {
                    const obj64 = { type: "USER_GUILD_JOIN_REQUEST_UPDATE", guildId, request: application_status };
                    const obj12 = closure_137_1(closure_137_2[15]);
                    obj12.dispatch(obj64);
                  }
                  c11 = 0;
                  joinGuildResult = set.delete(guildId);
                  const tmp123 = closure_4;
                  if (tmp123) {
                    const obj14 = closure_137_0(closure_137_2[29]);
                    const result14 = obj14.setDiscoverGuildJoining(guildId, false);
                  }
                  assert.dispose();
                  joinGuildResult = set;
                  c13 = 24;
                  c14 = 1;
                  return { value: joinGuildResult, done: false };
                }
              }
              break;
            }
            case 18:
            {
              c11 = 0;
              break;
            }
            case 19:
            {
              c11 = 0;
              set.delete(guildId);
              joinGuildResult = closure_4;
              const tmp72 = closure_12;
              if (joinGuildResult) {
                const obj9 = closure_137_0(closure_137_2[29]);
                joinGuildResult = obj9.setDiscoverGuildJoining(guildId, false);
              }
              joinGuildResult = assert.dispose();
              throw tmp72;
            }
            case 20:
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
            case 21:
            {
              c11 = 14;
              if (canOpenVerification()) {
                joinGuildResult = closure_137_16;
                const intl3 = closure_137_0(closure_137_2[11]).intl;
                closure_137_16(intl3.string(closure_137_1(closure_137_2[12]).grYfmA));
              }
              break;
            }
            case 22:
            {
              c11 = 0;
              break;
            }
            case 23:
            {
              c11 = 0;
              set.delete(guildId);
              joinGuildResult = closure_4;
              const tmp50 = closure_12;
              if (joinGuildResult) {
                const obj6 = closure_137_0(closure_137_2[29]);
                joinGuildResult = obj6.setDiscoverGuildJoining(guildId, false);
              }
              joinGuildResult = assert.dispose();
              throw tmp50;
            }
            case 24:
            {
              if (arg0 === 1) {
                c14 = 3;
                throw value;
              } else if (arg0 === 2) {
                c14 = 3;
                return { value, done: true };
              } else {
                c14 = 3;
                return { value: "IconComponent", done: "IconComponent" };
              }
              break;
            }
            case 25:
            {
              c11 = 17;
              if (canOpenVerification()) {
                joinGuildResult = closure_137_16;
                const intl2 = closure_137_0(closure_137_2[11]).intl;
                closure_137_16(intl2.string(closure_137_1(closure_137_2[12]).grYfmA));
              }
              break;
            }
            case 26:
            {
              c11 = 0;
              break;
            }
            case 27:
            {
              c11 = 0;
              set.delete(guildId);
              joinGuildResult = closure_4;
              const tmp29 = closure_12;
              if (joinGuildResult) {
                let obj4 = closure_137_0(closure_137_2[29]);
                joinGuildResult = obj4.setDiscoverGuildJoining(guildId, false);
              }
              joinGuildResult = assert.dispose();
              throw tmp29;
            }
            case 28:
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
            case 29:
            {
              c11 = 20;
              if (canOpenVerification()) {
                joinGuildResult = closure_137_16;
                const intl = closure_137_0(closure_137_2[11]).intl;
                closure_137_16(intl.string(closure_137_1(closure_137_2[12]).grYfmA));
              }
              break;
            }
            case 30:
            {
              c11 = 0;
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
                let obj2 = closure_137_0(closure_137_2[29]);
                joinGuildResult = obj2.setDiscoverGuildJoining(guildId, false);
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
                const intl15 = closure_137_0(closure_137_2[11]).intl;
                closure_137_16(intl15.string(closure_137_1(closure_137_2[12]).grYfmA));
              }
              break;
            }
          }
        } catch (tmp599) {
          closure_12 = tmp599;
          switch (c11) {
            case 0:
            {
              c14 = 3;
              throw tmp600;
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
              c13 = 4;
              break;
            }
            case 4:
            {
              c13 = 5;
              break;
            }
            case 5:
            {
              c13 = 7;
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
              c13 = 11;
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
              c13 = 15;
              break;
            }
            case 12:
            {
              c13 = 16;
              break;
            }
            case 13:
            {
              c13 = 18;
              break;
            }
            case 14:
            {
              c13 = 19;
              break;
            }
            case 15:
            {
              c13 = 21;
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
              c13 = 25;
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
              c13 = 29;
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
          return { value: "IconComponent", done: "IconComponent" };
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
