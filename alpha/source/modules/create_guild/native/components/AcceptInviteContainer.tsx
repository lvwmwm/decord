// Module ID: 13772
// Function ID: 13773
// Name: AcceptInviteContainer
// Dependencies: [5, 19, 5154, 5113, 5860, 1071, 5160, 21, 3, 5242, 575, 1506, 504, 6884, 1407, 7464, 2125, 5871, 9148, 13773, 7983, 5062, 12002, 13774, 7624, 5302, 2]
// Exports: default

// Module 13772 (AcceptInviteContainer)
import LoggerDefault from "Logger" /* 3 */;
import Fragment from "Fragment" /* 21 */;
import nativeDefault from "native" /* 575 */;
import GuildMemberConstants from "GuildMemberConstants" /* 5160 */;
import NavigatorHeader from "NavigatorHeader" /* 6884 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import react from "react" /* 19 */;
import GuildMemberStore from "GuildMemberStore" /* 5154 */;
import GuildStore from "GuildStore" /* 5113 */;
import InviteStore from "InviteStore" /* 5860 */;
import Constants from "Constants" /* 1071 */;
import createStyles from "createStyles" /* 5242 */;
import size from "module_2" /* 2 */;

let c1, closure_2, closure_3, navigation;

let c9;
let metroImportAll;
let obj2;
({ InviteStates: metroImportAll, ThemeTypes: c9 } = Constants);
const GuildMemberFlags = GuildMemberConstants.GuildMemberFlags;
const jsx = Fragment.jsx;
let tmp3 = new LoggerDefault("AcceptInviteContainer");
let closure_12 = tmp3;
let obj = { flex: { flex: 1 }, paddingContainer: obj2 };
obj2 = { backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH };
let closure_13 = createStyles.createStyles(obj);
let result = size.fileFinishedImporting("modules/create_guild/native/components/AcceptInviteContainer.tsx");

export default function AcceptInviteContainer(code) {
  code = code.code;
  const onPressClose = code.onPressClose;
  let inviteInstanceId = code.inviteInstanceId;
  let merged = Object.assign(code, Object.assign({ code: 0, onPressClose: 0, inviteInstanceId: 0 }));
  let stateFromStoresObject;
  let callback;
  const tmp2 = closure_13();
  const isRegistration = merged.isRegistration;
  let obj = code(inviteInstanceId[11]);
  navigation = obj.useNavigation();
  let obj2 = code(inviteInstanceId[12]);
  const items = [InviteStore, stateFromStoresObject, callback];
  stateFromStoresObject = obj2.useStateFromStoresObject(items, function() {
    const invite = InviteStore.getInvite(code);
    let guild;
    const inviteError = InviteStore.getInviteError(code);
    if (invite != null) {
      guild = invite.guild;
    }
    let tmp4 = null != guild && null != GuildStore.getGuild(invite.guild.id);
    let guild1;
    if (invite != null) {
      guild1 = invite.guild;
    }
    let selfMember = null;
    if (null != guild1) {
      selfMember = GuildMemberStore.getSelfMember(invite.guild.id);
    }
    let flag = false;
    if (tmp4) {
      let roles1;
      if (invite != null) {
        roles1 = invite.roles;
      }
      flag = false;
      if (null != roles1) {
        flag = false;
        if (invite.roles.length > 0) {
          let roles2;
          const _Set = Set;
          if (selfMember != null) {
            roles2 = selfMember.roles;
          }
          if (roles2 == null) {
            roles2 = [];
          }
          const self = this;
          const self2 = this;
          const _Set1 = new _Set(roles2);
          const roles = invite.roles;
          flag = roles.some((id) => !_Set1.has(id.id));
        }
      }
    }
    const obj = { invite, inviteError, isGuildMember: tmp4, guildMember: selfMember };
    if (tmp4) {
      tmp4 = !flag;
    }
    return obj;
  });
  const items1 = [stateFromStoresObject, navigation, onPressClose];
  const layoutEffect = navigation.useLayoutEffect(() => {
    let fn;
    const setOptions = navigation.setOptions;
    if (null != stateFromStoresObject.invite) {
      fn = () => null;
    } else {
      const obj = NavigatorHeader;
      fn = obj.getHeaderBackButton(onPressClose);
    }
    setOptions({ headerLeft: fn });
  }, items1);
  const items2 = [isRegistration, stateFromStoresObject];
  callback = navigation.useCallback(isRegistration(function*(arg0, value) {
    let c2;
    let closure_1;
    let v0;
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
        let tmp;
        let guildMember;
        c3 = 2;
        if (0 === inviteInstanceId) {
          if (arg0 === 1) {
            c3 = 3;
            throw value;
          } else if (arg0 === 2) {
            c3 = 3;
            const obj3 = { value, done: true };
            return obj3;
          } else {
            tmp = undefined;
            guildMember = stateFromStoresObject.guildMember;
            const tmp19 = isRegistration;
            if (tmp19) {
              if (null != guildMember) {
                const flags = guildMember.flags;
                const tmp11 = v0(inviteInstanceId[14]);
                const tmp9 = v0;
                v0 = flags;
                const hasFlag = tmp11.hasFlag;
                if (flags == null) {
                  v0 = 0;
                }
                if (!hasFlag(v0, constants.COMPLETED_ONBOARDING)) {
                  inviteInstanceId = 1;
                  c3 = 1;
                  const obj4 = { value: tmp9(inviteInstanceId[16])(inviteInstanceId[15], inviteInstanceId.paths), done: false };
                  return obj4;
                }
              }
            }
          }
        } else if (1 === tmp4) {
          if (arg0 === 1) {
            c3 = 3;
            throw value;
          } else if (arg0 === 2) {
            c3 = 3;
            const obj5 = { value, done: true };
            return obj5;
          } else {
            tmp = value.default;
            const obj6 = { guildId: guildMember.guildId };
            inviteInstanceId = 2;
            c3 = 1;
            const obj7 = { value: tmp(obj6), done: false };
            return obj7;
          }
        } else if (arg0 === 1) {
          c3 = 3;
          throw value;
        } else if (arg0 === 2) {
          c3 = 3;
          const obj = { value, done: true };
          return obj;
        }
        c3 = 3;
        return { value: "IconComponent", done: "IconComponent" };
      } catch (tmp14) {
        c3 = 3;
        throw tmp14;
      }
    }
  }), items2);
  const items3 = [stateFromStoresObject, callback, onPressClose, inviteInstanceId, code];
  const callback1 = navigation.useCallback(isRegistration(function*(arg0, value) {
    let closure_129_0;
    let invite;
    let v3;
    if (code === 2) {
      code = 3;
      const str = "Generator functions may not be called on executing generators";
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp2 === 3) {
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
        let obj;
        code = 2;
        const tmp3 = c1;
        if (0 === c1) {
          if (arg0 === 1) {
            code = 3;
            throw value;
          } else if (arg0 === 2) {
            code = 3;
            let obj3 = { value, done: true };
            return obj3;
          } else {
            function transitionToInviteChannel() {
              return obj(...arguments);
            }
            obj = function _transitionToInviteChannel() {
              obj = isRegistration((arg0) => {
                const channel = arg0;
                let c5 = 0;
                let c6 = 0;
                let c4 = 0;
                return (function*(arg0, value) {
                  let obj4;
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
                          closure_2 = tmp;
                          closure_1 = tmp4;
                          if (null != channel) {
                            const obj2 = closure_2_0(transitionToInviteChannel[17]);
                            if (obj2.isGuildScheduledEventInviteEmbed(channel)) {
                              let prop;
                              if (channel != null) {
                                prop = tmp33.guild_scheduled_event;
                              }
                              if (null == prop) {
                                c6 = 3;
                                return { value: "IconComponent", done: "IconComponent" };
                              } else {
                                closure_1();
                                const tmp8Result = closure_2_0(transitionToInviteChannel[18]);
                                const result = tmp8Result.transitionToEventDetailsFromInvite(prop);
                                c6 = 3;
                                return { value: undefined, done: true };
                              }
                            } else {
                              let id;
                              const guild = tmp33.guild;
                              if (guild != null) {
                                id = guild.id;
                              }
                              const tmp8Result2 = closure_2_0(transitionToInviteChannel[17]);
                              if (tmp8Result2.isRoleSubscriptionInvite(channel)) {
                                if (null != id) {
                                  c4 = 1;
                                  c5 = 2;
                                  c6 = 1;
                                  const obj7 = { value: obj4.performRoleSubscriptionUpsellRedirect(id), done: false };
                                  obj4 = invite(transitionToInviteChannel[19]);
                                  return obj7;
                                }
                              }
                            }
                          } else {
                            closure_1();
                          }
                          c6 = 3;
                          return { value: "IconComponent", done: "IconComponent" };
                        }
                      } else if (1 === c5) {
                        c4 = 0;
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
                      if (null != channel.channel) {
                        closure_1();
                        const _setTimeout = setTimeout;
                        const timerId = setTimeout(() => {
                          obj = closure_1(closure_2[20]);
                          obj.transitionToInvite(channel);
                        }, 1);
                      } else {
                        closure_1();
                      }
                    } catch (tmp25) {
                      closure_3 = tmp25;
                      if (0 === c4) {
                        c6 = 3;
                        throw tmp25;
                      } else {
                        c5 = 1;
                      }
                    }
                  }
                })();
              });
              return obj(...arguments);
            };
            function join() {
              return obj(...arguments);
            }
            obj = function _join() {
              obj = isRegistration(function*(arg0, value) {
                let obj7;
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
                  let c3;
                  try {
                    let error;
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
                        let closure_1 = tmp;
                        error = tmp4;
                        const tmp41 = closure_2_0;
                        if (!tmp41) {
                          if (null != invite) {
                            invite = invite.getInvite(error);
                            let state;
                            const tmp43 = error;
                            if (invite != null) {
                              state = invite.state;
                            }
                            if (state === constants.ACCEPTING) {
                              c5 = 3;
                              return { value: "IconComponent", done: "IconComponent" };
                            } else {
                              let obj6;
                              c3 = 1;
                              const obj4 = {
                                inviteKey: tmp43,
                                context: obj7,
                                preserveResolvedInviteOnTransientFailure: true,
                                callback(arg0) {
                                                closure_1_2(arg0);
                                              }
                              };
                              const acceptInvite = invite(transitionToInviteChannel[20]).acceptInvite;
                              const tmp47 = invite(transitionToInviteChannel[20]);
                              if (null != closure_2) {
                                const obj5 = { invite_instance_id: tmp48 };
                                obj6 = obj5;
                              } else {
                                obj6 = {};
                              }
                              obj7 = { location: "Accept Invite Page" };
                              const merged = Object.assign(obj6);
                              c4 = 3;
                              c5 = 1;
                              const obj8 = { value: acceptInvite(obj4), done: false };
                              return obj8;
                            }
                          }
                        }
                        c4 = 1;
                        c5 = 1;
                        const obj9 = { value: closure_1_6(), done: false };
                        return obj9;
                      }
                    } else {
                      if (1 === c4) {
                        if (arg0 === 1) {
                          c5 = 3;
                          throw value;
                        } else if (arg0 === 2) {
                          c5 = 3;
                          const obj10 = { value, done: true };
                          return obj10;
                        } else {
                          closure_129_2(closure_129_1);
                        }
                      } else if (2 === c4) {
                        c3 = 0;
                        error = closure_2;
                        const tmp12 = error instanceof invite(transitionToInviteChannel[21]) || error instanceof closure_2_0(transitionToInviteChannel[20]).InviteAcceptQuarantinedError;
                        if (!tmp12) {
                          const obj11 = { error };
                          logger.error("Unexpected invite acceptance error", obj11);
                        }
                      } else if (arg0 === 1) {
                        c5 = 3;
                        throw value;
                      } else if (arg0 === 2) {
                        c3 = 0;
                        c5 = 3;
                        obj = { value, done: true };
                        return obj;
                      } else {
                        c3 = 0;
                      }
                      c5 = 3;
                      return { value: "IconComponent", done: "IconComponent" };
                    }
                  } catch (tmp34) {
                    closure_2 = tmp34;
                    if (0 === c3) {
                      c5 = 3;
                      throw tmp34;
                    } else {
                      c4 = 2;
                    }
                  }
                }
              });
              return obj(...arguments);
            };
            ({ isGuildMember: closure_129_0, invite } = stateFromStoresObject);
            let obj5 = code(inviteInstanceId[22]);
            let obj4 = { onConfirm: join, onCancel: onPressClose };
            if (!obj5.handleNSFWGuildInvite(invite, obj4)) {
              c1 = 1;
              code = 1;
              let obj6 = { value: join(), done: false };
              return obj6;
            }
          }
        } else if (arg0 === 1) {
          code = 3;
          throw value;
        } else if (arg0 === 2) {
          code = 3;
          obj = { value, done: true };
          return obj;
        }
        code = 3;
        return { value: "IconComponent", done: "IconComponent" };
      } catch (tmp4) {
        code = 3;
        throw tmp4;
      }
    }
  }), items3);
  let tmp8 = onPressClose(inviteInstanceId[23]);
  const merged1 = Object.assign(merged);
  const merged2 = Object.assign(stateFromStoresObject);
  let tmp11 = <tmp8 code={code} onPressClose={onPressClose} onPressJoin={callback1} />;
  const items4 = [, ];
  ({ flex: arr5[0], paddingContainer: arr5[1] } = tmp2);
  const SafeAreaPaddingView = code(inviteInstanceId[24]).SafeAreaPaddingView;
  let obj5 = { theme: constants.DARK, children: tmp11 };
  return <SafeAreaPaddingView style={items4} bottom>{null}</SafeAreaPaddingView>;
};
