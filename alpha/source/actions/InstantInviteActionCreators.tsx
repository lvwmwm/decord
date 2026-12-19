// Module ID: 8062
// Function ID: 8063
// Name: InstantInviteActionCreators
// Dependencies: [109, 5, 5880, 5938, 5154, 502, 5151, 5230, 5212, 5163, 8063, 5926, 5231, 5241, 5669, 1391, 1071, 1096, 5157, 5885, 6144, 5940, 1409, 8076, 7834, 1112, 1100, 6141, 2127, 5654, 8077, 5524, 12350, 15372, 8385, 6851, 6752, 11074, 7532, 9360, 572, 15373, 5970, 15375, 6702, 1259, 1288, 5981, 1088, 5674, 1267, 5162, 5927, 6704, 15377, 5975, 7795, 6061, 14040, 5123, 15378, 15379, 12113, 5609, 5718, 15380, 15381, 1257, 15383, 2]
// Exports: trackInviteEmbedActioned, trackInviteServerClicked, transitionToGuildFromEventInvite

// Module 8062 (InstantInviteActionCreators)
import DispatcherDefault from "Dispatcher" /* 572 */;
import AgeGateConstants from "AgeGateConstants" /* 1096 */;
import router_utils from "router_utils" /* 1100 */;
import AnalyticsUtilsDefault from "AnalyticsUtils" /* 1259 */;
import HTTPUtils from "HTTPUtils" /* 1288 */;
import FlagUtils from "FlagUtils" /* 1409 */;
import ChannelConstants from "ChannelConstants" /* 5157 */;
import _modDef5609 from "module_5609" /* 5609 */;
import PostConnectionCallbackStore from "PostConnectionCallbackStore" /* 5880 */;
import Constants2 from "Constants" /* 5885 */;
import InviteCodeUtils from "InviteCodeUtils" /* 5927 */;
import GuildScheduledEventStore2 from "GuildScheduledEventStore" /* 5938 */;
import InviteTargetTypes from "InviteTargetTypes" /* 5940 */;
import AgeGateModalActionCreators from "AgeGateModalActionCreators" /* 5975 */;
import SharedCaptchaUtils from "SharedCaptchaUtils" /* 6061 */;
import StageChannelsConstants from "StageChannelsConstants" /* 6144 */;
import GuildActionCreatorsDefault from "GuildActionCreators" /* 6702 */;
import openQuarantineModeInfoModalDefault from "openQuarantineModeInfoModal" /* 6704 */;
import showNSFWGuildJoinGate2 from "showNSFWGuildJoinGate" /* 7795 */;
import GuildInviteFlags from "GuildInviteFlags" /* 8076 */;
import CodedLinkActionCreatorsDefault from "CodedLinkActionCreators" /* 12113 */;
import InviteErrorUtils from "InviteErrorUtils" /* 14040 */;
import generateDynamicLinkDefault from "generateDynamicLink" /* 15381 */;
import ProtocolUtilsDefault from "ProtocolUtils" /* 15383 */;
import _objectWithoutProperties from "_objectWithoutProperties" /* 109 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import ChannelRecord from "ChannelRecord" /* 5154 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;
import ChannelStore from "ChannelStore" /* 5151 */;
import GuildChannelStore from "GuildChannelStore" /* 5230 */;
import GuildMemberStore from "GuildMemberStore" /* 5212 */;
import GuildStore from "GuildStore" /* 5163 */;
import InstantInviteStore from "InstantInviteStore" /* 8063 */;
import InviteStore from "InviteStore" /* 5926 */;
import PermissionStore from "PermissionStore" /* 5231 */;
import RelationshipStore from "RelationshipStore" /* 5241 */;
import SelectedGuildStore from "SelectedGuildStore" /* 5669 */;
import UserStore from "UserStore" /* 1391 */;
import Constants from "Constants" /* 1071 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, autoJoin, c1, c5, closure_6, closure_7, defaultChannel, dependencyMap, importDefault;

let c10;
let closure_12;
let closure_14;
let closure_26;
let closure_27;
let closure_28;
let closure_29;
let closure_30;
let closure_31;
let closure_32;
let closure_33;
let closure_34;
let closure_35;
let closure_36;
let map1;
let tmp;
let tmp21;
let unpackModuleId;
const errors_V6OrEarlierAPIErrorDefault = tmp21(5123);
const resolveInviteDefault = tmp(15373);
const f95453 = () => {
  let c4;
  let guildScheduledEvent;
  let intent;
  let inviterUserId;
  let targetType;
  let transitionTo2;
  let welcomeModalChannelId;
  obj = channel;
  let tmp = id;
  channel = channel.getChannel(id);
  currentUser = currentUser.getCurrentUser();
  if (null != channel) {
    if (null != currentUser) {
      let isGuildVocalOrThreadResult = channel.isGuildVocalOrThread();
      let result = isGuildVocalOrThreadResult;
      if (result) {
        const tmp3 = closure_2_0;
        let tmp4 = paths;
        let obj3 = closure_2_0(paths[42]);
        result = obj3.maybeOpenAgeGateForVoiceChannel(tmp);
      }
      if (!result) {
        if (isGuildVocalOrThreadResult) {
          const tmp6 = closure_2_0;
          let obj4 = closure_2_0(paths[43]);
          isGuildVocalOrThreadResult = obj4.maybeOpenSpoilerGateForVoiceChannel(tmp);
        }
        result = isGuildVocalOrThreadResult;
      }
      if (!result) {
        let tmp9 = channel.nsfw && !currentUser.nsfwAllowed;
        result = tmp9;
      }
      let flag = !result;
      if (flag) {
        let tmp10 = obj;
        let guildScheduledEvent1;
        if (obj != null) {
          guildScheduledEvent1 = tmp10.guildScheduledEvent;
        }
        if (null != guildScheduledEvent1) {
          const guildScheduledEvent2 = tmp10.guildScheduledEvent;
          welcomeModalChannelId = tmp10.welcomeModalChannelId;
          flag = false;
          if (null != guildScheduledEvent2) {
            closure_2_7(() => {
              obj = { guildScheduledEventId: guildScheduledEvent2.id };
              const tmp = guildScheduledEvent2;
              if (null != welcomeModalChannelId) {
                obj.welcomeModalChannelId = welcomeModalChannelId;
              }
              const obj2 = id(closure_2_3[39]);
              const result = obj2.transitionToEventDetailsFromInvite(tmp, obj);
            });
            flag = false;
          }
        } else {
          let hasItem;
          guildId = channel.getGuildId();
          if (guildId == null) {
            guildId = closure_2_30;
          }
          let closure_2 = tmp10;
          if (items === undefined) {
            items = [];
          }
          c4 = undefined;
          targetType = undefined;
          let targetApplicationId;
          let isGuestInvite;
          let GUILD_HOME;
          closure_9 = undefined;
          let c10;
          guild = guild.getGuild(guildId);
          if (guild != null) {
            const features = guild.features;
            hasItem = features.has(constants2.MEMBER_VERIFICATION_MANUAL_APPROVAL);
          }
          let obj2 = tmp10;
          if (tmp10 == null) {
            obj2 = {};
          }
          ({ targetUserId: c4, targetType } = obj2);
          targetApplicationId = obj2.targetApplicationId;
          isGuestInvite = obj2.isGuestInvite;
          if (!isGuestInvite) {
            if (!obj2.isApplicationBypassInvite) {
              let forceTransition;
              if (tmp10 != null) {
                forceTransition = tmp10.forceTransition;
              }
              if (!forceTransition) {
                if (hasItem) {
                  flag = false;
                }
              }
            }
          }
          let type = channel.type;
          let targetChannelId;
          const channel1 = obj.getChannel(channel.id);
          if (tmp10 != null) {
            targetChannelId = tmp10.targetChannelId;
          }
          if (null != targetChannelId) {
            const channel2 = obj.getChannel(targetChannelId);
            if (null != channel2) {
              GUILD_HOME = targetChannelId;
            }
            closure_9 = type === constants.GUILD_STAGE_VOICE;
            let targetChannelId1;
            const tmp36 = constants;
            if (tmp10 != null) {
              targetChannelId1 = tmp10.targetChannelId;
            }
            let tmp39;
            if (null != targetChannelId1 && GUILD_HOME === tmp10.targetChannelId) {
              let targetMessageId;
              if (tmp10 != null) {
                targetMessageId = tmp10.targetMessageId;
              }
              tmp39 = targetMessageId;
            }
            const CHANNELResult = closure_2_29.CHANNEL(guildId, GUILD_HOME, tmp39);
            c10 = CHANNELResult;
            const tmp41 = closure_2_29;
            if (GUILD_HOME === channel.id) {
              if (closure_2_11(type)) {
                autoJoin = undefined;
                if (tmp10 != null) {
                  autoJoin = tmp10.autoJoin;
                }
                if (false !== autoJoin) {
                  closure_2_7(() => {
                    let analyticsLocations;
                    let applicationId;
                    let ownerId;
                    items = [id(closure_2_3[28])(closure_2_3[27], closure_2_3.paths), id(closure_2_3[28])(closure_2_3[29], closure_2_3.paths)];
                    const allResult = all(items);
                    allResult.then((result) => {
                      const iter = result[Symbol.iterator]();
                      let tmp = iter === undefined;
                      let nextResult;
                      if (!tmp) {
                        nextResult = iter.next();
                      }
                      let nextResult1;
                      let tmp4 = tmp;
                      if (!tmp4) {
                        tmp4 = tmp6;
                        if (!tmp4) {
                          nextResult1 = iter.next();
                          tmp4 = tmp6;
                        }
                      }
                      nextResult1 = nextResult1.default;
                      if (!tmp4) {
                        iter.return();
                      }
                      function connect() {
                        let intent;
                        let inviterUserId;
                        const tmp = closure_2_9;
                        if (tmp) {
                          let tmp49;
                          const connectAndOpen = guildId(items[30]).connectAndOpen;
                          guildId(items[30]);
                          if (closure_2_1 instanceof closure_3_13) {
                            tmp49 = tmp46;
                          } else {
                            tmp49 = closure_3_12(tmp46);
                          }
                          connectAndOpen(tmp49);
                          const obj4 = guildId(items[26]);
                          obj4.transitionTo(closure_2_10);
                        } else {
                          let prop;
                          if (closure_2_2 != null) {
                            prop = tmp2.muteOnJoinVoiceChannel;
                          }
                          if (prop) {
                            nextResult1.setSelfMute(guildId(items[31]).MediaEngineContextTypes.DEFAULT, true);
                          }
                          const voiceChannel = nextResult.selectVoiceChannel(GUILD_HOME);
                          let tmp15 = targetType === guildId(items[21]).InviteTargetTypes.STREAM;
                          const tmp12 = targetType;
                          if (tmp15) {
                            tmp15 = null != ownerId;
                          }
                          if (tmp15) {
                            const obj2 = { streamType: constants2.GUILD, ownerId, guildId, channelId: GUILD_HOME };
                            obj = closure_2(items[32]);
                            const result = obj.watchStreamAndTransitionToStream(obj2);
                          }
                          const tmp25 = tmp12 === guildId(items[21]).InviteTargetTypes.EMBEDDED_APPLICATION && null != applicationId;
                          if (tmp25) {
                            let tmp31 = guildId;
                            const transitionTo = guildId(items[26]).transitionTo;
                            const CHANNEL = constants.CHANNEL;
                            guildId(items[26]);
                            if (guildId == null) {
                              tmp31 = closure_3_30;
                            }
                            transitionTo(CHANNEL(tmp31, GUILD_HOME));
                            const obj3 = { channelId: GUILD_HOME, applicationId, intent, inviterUserId, analyticsLocations, commandOrigin: guildId(items[34]).CommandOrigin.CHAT };
                            intent = undefined;
                            const tmp35 = channel(items[33]);
                            if (closure_2_2 != null) {
                              intent = tmp2.intent;
                            }
                            inviterUserId = undefined;
                            if (closure_2_2 != null) {
                              inviterUserId = tmp2.inviterUserId;
                            }
                            tmp35(obj3);
                          }
                        }
                      }
                      const tmp8 = closure_7;
                      if (!tmp8) {
                        obj = guildId(analyticsLocations[35]);
                        let tmp12 = closure_1_19;
                        items = [closure_1_19, , ];
                        items[1] = closure_1_25;
                        items[2] = closure_1_18;
                        const tmp10 = analyticsLocations;
                        const tmp11 = nextResult.default;
                        const tmp9 = guildId;
                        if (obj.shouldShowMembershipVerificationGate(nextResult.default, items)) {
                          const tmp9Result = tmp9(tmp10[36]);
                          result = tmp9Result.openMemberVerificationModal(tmp11, connect);
                        }
                      }
                      connect();
                    });
                  });
                }
                if (null != targetChannelId1 && GUILD_HOME === tmp10.targetChannelId) {
                  if (guildId !== closure_2_30) {
                    function runDeepLinkJump() {
                      let guildScheduledEvent;
                      let transitionTo;
                      let transitionToResult;
                      let welcomeModalChannelId;
                      obj = closure_2;
                      const type = channel.type;
                      if (closure_2 == null) {
                        obj = {};
                      }
                      ({ transitionTo, welcomeModalChannelId, guildScheduledEvent } = obj);
                      const obj2 = { source: closure_2_1(closure_2_3[25]).INVITE_ACCEPT, navigationReplace: true, openChannel: true };
                      const GUILD_STAGE_VOICE = constants.GUILD_STAGE_VOICE;
                      const tmp = closure_2_3;
                      if (null != welcomeModalChannelId) {
                        obj2.welcomeModalChannelId = welcomeModalChannelId;
                      }
                      if (type === GUILD_STAGE_VOICE) {
                        const obj3 = { stageInviteKey };
                        obj2.state = obj3;
                      }
                      if (null != guildScheduledEvent) {
                        obj2.guildScheduledEventId = guildScheduledEvent.id;
                      }
                      if (null != transitionTo) {
                        transitionToResult = transitionTo(tmp3, obj2);
                      } else {
                        const obj4 = id(tmp[26]);
                        transitionToResult = obj4.transitionTo(tmp3, obj2);
                      }
                      return transitionToResult;
                    }
                    const promise = closure_2_0(paths[28])(paths[38], paths.paths);
                    const nextPromise = promise.then((result) => {
                      obj = { guildId };
                      return result.default(obj);
                    });
                    nextPromise.then(runDeepLinkJump, runDeepLinkJump);
                    flag = false;
                  }
                }
                let obj5 = tmp10;
                const type2 = channel.type;
                if (tmp10 == null) {
                  obj5 = {};
                }
                ({ transitionTo: transitionTo2, welcomeModalChannelId, guildScheduledEvent } = obj5);
                const obj8 = { source: closure_2_1(paths[25]).INVITE_ACCEPT, navigationReplace: true };
                let GUILD_STAGE_VOICE = tmp36.GUILD_STAGE_VOICE;
                const tmp60 = paths;
                if (null != targetChannelId1 && GUILD_HOME === tmp10.targetChannelId) {
                  obj8.openChannel = true;
                }
                if (null != welcomeModalChannelId) {
                  obj8.welcomeModalChannelId = welcomeModalChannelId;
                }
                if (type2 === GUILD_STAGE_VOICE) {
                  const obj9 = { stageInviteKey };
                  obj8.state = obj9;
                }
                if (null != guildScheduledEvent) {
                  obj8.guildScheduledEventId = guildScheduledEvent.id;
                }
                if (null != transitionTo2) {
                  transitionTo2(CHANNELResult, obj8);
                  flag = false;
                } else {
                  const obj12 = closure_2_0(tmp60[26]);
                  let transitionToResult = obj12.transitionTo(CHANNELResult, obj8);
                  flag = false;
                }
              }
            }
            const tmp45 = closure_2_0;
            const tmp46 = paths;
            const obj7 = closure_2_0(paths[37]);
            const tmp47 = obj7.isActivityInTextSupportedForChannel(channel1) && targetType === tmp45(tmp46[21]).InviteTargetTypes.EMBEDDED_APPLICATION && null != targetApplicationId;
            if (tmp47) {
              let tmp49 = guildId;
              let transitionTo = tmp45(tmp46[26]).transitionTo;
              let CHANNEL = tmp41.CHANNEL;
              tmp45(tmp46[26]);
              if (guildId == null) {
                tmp49 = closure_2_30;
              }
              transitionTo(CHANNEL(tmp49, GUILD_HOME));
              const obj10 = { channelId: GUILD_HOME, applicationId: targetApplicationId, intent, inviterUserId, analyticsLocations: items, commandOrigin: tmp45(tmp46[34]).CommandOrigin.CHAT };
              intent = undefined;
              const tmp52 = closure_2_1(tmp46[33]);
              if (tmp10 != null) {
                intent = tmp10.intent;
              }
              inviterUserId = undefined;
              if (tmp10 != null) {
                inviterUserId = tmp10.inviterUserId;
              }
              tmp52(obj10);
            }
          }
          let targetType1;
          if (tmp10 != null) {
            targetType1 = tmp10.targetType;
          }
          if (null == targetType1) {
            let tmp25 = closure_2_11;
            if (!closure_2_11(channel.type)) {
              const obj6 = closure_2_0(paths[24]);
              if (obj6.canSeeOnboardingHome(guildId)) {
                GUILD_HOME = constants4.GUILD_HOME;
              }
            }
          }
          const channel3 = obj.getChannel(channel.id);
          let tmp31 = closure_2_22;
          if (closure_2_22.can(closure_2_14(channel.type), channel3)) {
            id = channel.id;
          } else {
            defaultChannel = defaultChannel.getDefaultChannel(guildId, true, constants3.CREATE_INSTANT_INVITE);
            id = undefined;
            if (defaultChannel != null) {
              id = defaultChannel.id;
            }
            if (id == null) {
              id = channel.id;
            }
          }
          GUILD_HOME = id;
        }
      }
      return flag;
    }
  }
  return true;
};
function generateAcceptInviteOptions(target_type) {
  let hasFlag;
  let hasFlag2;
  let id3;
  let num;
  let num2;
  let target_application;
  let target_user;
  const obj = { isGuestInvite: hasFlag(num, GuildInviteFlags.GuildInviteFlags.IS_GUEST_INVITE), isApplicationBypassInvite: hasFlag2(num2, GuildInviteFlags.GuildInviteFlags.IS_APPLICATION_BYPASS), inviterUserId: id3 };
  target_type = target_type.target_type;
  if (InviteTargetTypes.InviteTargetTypes.STREAM === target_type) {
    ({ target_type: obj.targetType, target_user } = target_type);
    let id;
    if (target_user != null) {
      id = target_user.id;
    }
    obj.targetUserId = id;
  } else if (InviteTargetTypes.InviteTargetTypes.EMBEDDED_APPLICATION === target_type) {
    ({ target_type: obj.targetType, target_application } = target_type);
    let id1;
    if (target_application != null) {
      id1 = target_application.id;
    }
    obj.targetApplicationId = id1;
  } else if (InviteTargetTypes.InviteTargetTypes.ROLE_SUBSCRIPTIONS_PURCHASE === target_type) {
    obj.targetType = target_type.target_type;
  }
  const guild = target_type.guild;
  let id2;
  const getGuild = GuildStore.getGuild;
  if (guild != null) {
    id2 = guild.id;
  }
  const tmp9 = null == getGuild(id2) || target_type.new_member;
  const tmp10 = tmp9 && null != target_type.channel && authStore(target_type.channel.type);
  if (tmp10) {
    obj.welcomeModalChannelId = target_type.channel.id;
  }
  if (null != target_type.guild_scheduled_event) {
    obj.guildScheduledEvent = target_type.guild_scheduled_event;
  }
  num = target_type.flags;
  hasFlag = FlagUtils.hasFlag;
  FlagUtils;
  if (num == null) {
    num = 0;
  }
  num2 = target_type.flags;
  hasFlag2 = FlagUtils.hasFlag;
  FlagUtils;
  if (num2 == null) {
    num2 = 0;
  }
  const inviter = target_type.inviter;
  id3 = undefined;
  if (inviter != null) {
    id3 = inviter.id;
  }
  if (!tmp9) {
    obj.forceTransition = true;
  }
  if (null != target_type.target_channel_id) {
    obj.targetChannelId = target_type.target_channel_id;
    if (null != target_type.target_message_id) {
      obj.targetMessageId = target_type.target_message_id;
    }
  }
  return obj;
}
function transitionToInviteChannelSync(arg0, arg1) {
  let closure_0 = arg0;
  const items = [];
  const result = ChannelStore.addConditionalChangeListener(f95453);
}
let body = function _transitionToGuildFromEventInvite() {
  let obj = _asyncToGenerator(async (arg0, value) => {
    let obj2;
    let closure_0 = arg0;
    if (c1 === 2) {
      c1 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp2 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj3 = { value, done: true };
        return obj3;
      } else {
        return { value: "JSON", done: "+95" };
      }
    } else {
      try {
        c1 = 2;
        if (0 === c2) {
          if (arg0 === 1) {
            c1 = 3;
            throw value;
          } else if (arg0 === 2) {
            c1 = 3;
            const obj4 = { value, done: true };
            return obj4;
          } else {
            const channel_id = closure_0.channel_id;
            const guild_id = closure_0.guild_id;
            if (closure_2_9(closure_0)) {
              if (null != channel_id) {
                transitionToInviteChannelSync(channel_id);
              }
            }
            c2 = 1;
            c1 = 1;
            const obj5 = { value: obj2.transitionToGuildSync(guild_id), done: false };
            obj2 = GuildActionCreatorsDefault;
            return obj5;
          }
        } else if (arg0 === 1) {
          c1 = 3;
          throw value;
        } else if (arg0 === 2) {
          c1 = 3;
          const obj = { value, done: true };
          return obj;
        }
        c1 = 3;
        return { value: "JSON", done: "+95" };
      } catch (tmp11) {
        c1 = 3;
        throw tmp11;
      }
    }
  });
  return obj(...arguments);
};
function trackInviteServerClicked(id3, accept, items1) {
  let tmp = items1;
  const obj = { guild_id: id3, action: accept, location_stack: tmp };
  const track = AnalyticsUtilsDefault.track;
  const INVITE_SERVER_CLICKED = constants4.INVITE_SERVER_CLICKED;
  AnalyticsUtilsDefault;
  if (items1 == null) {
    tmp = null;
  }
  track(INVITE_SERVER_CLICKED, obj);
}
let closure_4 = ["invite_instance_id"];
PostConnectionCallbackStore.addPostConnectionCallback;
let closure_9 = GuildScheduledEventStore2.isGuildScheduledEventActive;
({ isGuildTextChannelType: c10, isGuildVocalChannelOrVocalThreadType: unpackModuleId, createChannelRecord: closure_12, ChannelRecordBase: map1, getAccessPermissions: closure_14 } = ChannelRecord);
({ Endpoints: closure_26, InviteStates: closure_27, ChannelTypes: closure_28, Routes: closure_29, ME: closure_30, RPCCommands: closure_31, GuildFeatures: closure_32, AnalyticEvents: closure_33, UserFlags: closure_34, Permissions: closure_35, AbortCodes: closure_36 } = Constants);
const AgeGateSource = AgeGateConstants.AgeGateSource;
const StaticChannelRoute = ChannelConstants.StaticChannelRoute;
const StreamTypes = Constants2.StreamTypes;
const STAGE_INVITE_STATE_KEY = StageChannelsConstants.STAGE_INVITE_STATE_KEY;
let invite = "invite";
let c42 = null;
class InviteAcceptQuarantinedError extends Error {
}
body = {
  resolveInvite(code, arg1, arg2) {
    let closure_1;
    let closure_3;
    const f95455 = () => {
      let nextPromise;
      const tmp = code;
      const tmp2 = closure_1;
      let obj = DispatcherDefault;
      const tmp3 = closure_2;
      if (obj.isDispatching()) {
        const resolved = Promise.resolve();
        nextPromise = resolved.then(f95455);
      } else {
        let obj2 = { type: "INVITE_RESOLVE", code: tmp };
        const tmp4Result = DispatcherDefault;
        tmp4Result.dispatch(obj2);
        invite = InviteStore.getInvite(tmp);
        const promise = resolveInviteDefault(tmp, tmp2, tmp3);
        nextPromise = promise.then((result) => {
          let cancelled;
          let rateLimitedLocally;
          let status;
          ({ invite, code, cancelled, status, rateLimitedLocally } = result);
          if (cancelled) {
            if (invite.getInvite(code) === closure_3) {
              const obj2 = { type: "INVITE_RESOLVE_FAILURE", code, cancelled: true };
              const obj5 = closure_2_1(closure_2_3[40]);
              obj5.dispatch(obj2);
            }
          } else if (null != invite) {
            const obj4 = { type: "INVITE_RESOLVE_SUCCESS", invite, code };
            const obj3 = closure_2_1(closure_2_3[40]);
            obj3.dispatch(obj4);
          } else {
            const obj6 = { type: "INVITE_RESOLVE_FAILURE", code, banned: tmp, transient: tmp2 };
            const obj = closure_2_1(closure_2_3[40]);
            obj.dispatch(obj6);
          }
          return { invite, code, status, rateLimitedLocally, cancelled };
        });
      }
      return nextPromise;
    };
    let closure_0 = code;
    importDefault = arg1;
    let closure_2 = arg2;
    let tmp = importDefault;
    let tmp2 = dependencyMap;
    let obj = DispatcherDefault;
    if (obj.isDispatching()) {
      const tmp5 = globalThis;
      let resolved = Promise.resolve();
      return resolved.then(f95455);
    } else {
      let obj2 = { type: "INVITE_RESOLVE", code };
      const tmpResult = DispatcherDefault;
      const dispatchResult = tmpResult.dispatch(obj2);
      dependencyMap = InviteStore.getInvite(code);
      let promise = resolveInviteDefault(code, arg1, arg2);
      return promise.then((result) => {
        let cancelled;
        let rateLimitedLocally;
        let status;
        ({ invite, code, cancelled, status, rateLimitedLocally } = result);
        if (cancelled) {
          if (invite.getInvite(code) === closure_3) {
            const obj2 = { type: "INVITE_RESOLVE_FAILURE", code, cancelled: true };
            const obj5 = closure_2_1(closure_2_3[40]);
            obj5.dispatch(obj2);
          }
        } else if (null != invite) {
          const obj4 = { type: "INVITE_RESOLVE_SUCCESS", invite, code };
          const obj3 = closure_2_1(closure_2_3[40]);
          obj3.dispatch(obj4);
        } else {
          const obj6 = { type: "INVITE_RESOLVE_FAILURE", code, banned: tmp, transient: tmp2 };
          const obj = closure_2_1(closure_2_3[40]);
          obj.dispatch(obj6);
        }
        return { invite, code, status, rateLimitedLocally, cancelled };
      });
    }
  },
  getInviteContext(location, guild) {
    let id;
    let id1;
    let type;
    guild = undefined;
    const obj = { location, location_guild_id: id, location_channel_id: id1, location_channel_type: type };
    if (guild != null) {
      guild = guild.guild;
    }
    id = undefined;
    if (null != guild) {
      id = guild.guild.id;
    }
    let channel;
    if (guild != null) {
      channel = guild.channel;
    }
    id1 = undefined;
    if (null != channel) {
      id1 = guild.channel.id;
    }
    let channel1;
    if (guild != null) {
      channel1 = guild.channel;
    }
    type = undefined;
    if (null != channel1) {
      type = guild.channel.type;
    }
    return obj;
  },
  createInvite(arg0) {
    let closure_0 = arg0;
    let obj = arg1;
    if (arg1 === undefined) {
      obj = {};
    }
    let closure_2 = arg2;
    return (async function(arg0, value) {
      let _location;
      let closure_1;
      let obj6;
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
          return { value: "JSON", done: "+95" };
        }
      } else {
        let c3;
        try {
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
              closure_0 = tmp4;
              body = undefined;
              c3 = 1;
              const obj4 = {};
              const merged = Object.assign(obj);
              const role_ids = obj4.role_ids;
              let length;
              if (role_ids != null) {
                length = role_ids.length;
              }
              if (0 === length) {
                delete obj12[tmp37];
              }
              const HTTP = closure_0(c3[46]).HTTP;
              const request = { url: closure_1_26.INSTANT_INVITES(closure_0), body: obj4, context: obj6, rejectWithError: true };
              const post = HTTP.post;
              obj6 = { location: _location };
              c4 = 2;
              c5 = 1;
              const obj7 = { value: post(request), done: false };
              return obj7;
            }
          } else {
            let tmp;
            if (1 === c4) {
              c3 = 0;
              tmp = _location;
              const obj8 = { type: "INSTANT_INVITE_CREATE_FAILURE", channelId: closure_129_0 };
              const obj5 = tmp(c3[40]);
              obj5.dispatch(obj8);
              const self = this;
              const self2 = this;
              const tmp23 = new tmp(c3[47])(tmp);
              throw tmp23;
            } else if (arg0 === 1) {
              c5 = 3;
              throw value;
            } else if (arg0 === 2) {
              c3 = 0;
              c5 = 3;
              const obj9 = { value, done: true };
              return obj9;
            } else {
              body = value.body;
              obj = tmp(c3[40]);
              const obj10 = { type: "INSTANT_INVITE_CREATE_SUCCESS", channelId: closure_129_0, invite: body };
              obj.dispatch(obj10);
              c3 = 0;
              c5 = 3;
              const obj11 = { value: body, done: true };
              return obj11;
            }
          }
        } catch (tmp31) {
          _location = tmp31;
          if (0 === c3) {
            c5 = 3;
            throw tmp31;
          } else {
            c4 = 1;
          }
        }
      }
    })();
  },
  mobileCreateInvite(c4, GROUP_DM) {
    let closure_0 = c4;
    const self = this;
    return (async () => {
      let closure_0;
      let code;
      let tmp;
      let v1;
      invite = invite.getInvite(tmp.id);
      const tmp17 = tmp;
      if (null != invite) {
        if (!invite.isExpired()) {
          let c2 = 3;
          const obj4 = { value: invite.code, done: true };
          return obj4;
        }
      }
      const obj5 = { max_age: GROUP_DM(dependencyMap[48]).Seconds.DAY };
      const invite1 = self.createInvite(tmp17.id, obj5, closure_1);
      tmp = await invite1.catch(() => {
        const obj = v1(closure_1_3[40]);
        return obj.dispatch({ type: "NATIVE_APP_INSTANT_INVITE_GDM_SHARE_FAILED" });
      });
      if (tmp != null) {
        code = tmp.code;
      }
      return code;
    })();
  },
  getAllFriendInvites(arg0) {
    let closure_0 = arg0;
    return (async function() {
      let c2;
      let closure_1;
      let date;
      let date1;
      let obj5;
      let obj7;
      let value;
      const _location = tmp;
      if (friendInvitesFetching.getFriendInvitesFetching()) {
        let nextPromise;
        if (null != value) {
          nextPromise = value.then((body) => body.body);
        } else {
          const _Error = Error;
          const self3 = this;
          const self4 = this;
          const error = new Error("Invalid friend invite fetch request");
          nextPromise = reject(error);
        }
        return nextPromise;
      }
      const HTTP = _location(c3[46]).HTTP;
      const obj6 = { url: constants.FRIEND_INVITES, context: obj7, rejectWithError: obj5.rejectWithMigratedError() };
      obj7 = { location: _location };
      const get = HTTP.get;
      obj5 = _location(c3[46]);
      value = get(obj6);
      const obj8 = { type: "FRIEND_INVITES_FETCH_REQUEST", requestedAt: date };
      const _Date = Date;
      const self = this;
      const self2 = this;
      const dispatch = tmp2(c3[40]).dispatch;
      const tmp13 = tmp2(c3[40]);
      date = new Date();
      dispatch(obj8);
      await value;
      body = arg1.body;
      value = null;
      const obj11 = { type: "FRIEND_INVITES_FETCH_RESPONSE", receivedAt: date1, invites: body };
      const _Date2 = Date;
      const self5 = this;
      const self6 = this;
      const dispatch2 = tmp2(c3[40]).dispatch;
      const tmp34 = tmp2(c3[40]);
      date1 = new Date();
      dispatch2(obj11);
      return body;
    })();
  },
  createFriendInvite(arg0, location) {
    let tmp3Result;
    body = arg0;
    let obj2 = DispatcherDefault;
    obj2.dispatch({ type: "FRIEND_INVITE_CREATE_REQUEST" });
    const HTTP = HTTPUtils.HTTP;
    const request = { url: closure_26.FRIEND_INVITES, body, context: { location }, rejectWithError: tmp3Result.rejectWithMigratedError() };
    const post = HTTP.post;
    if (arg0 == null) {
      body = {};
    }
    tmp3Result = HTTPUtils;
    const postResult = post(request);
    return postResult.then((body) => {
      body = body.body;
      const obj = DispatcherDefault;
      obj.dispatch({ type: "FRIEND_INVITE_CREATE_SUCCESS", invite: body });
      return body;
    }, (error) => {
      const obj = DispatcherDefault;
      const obj2 = { type: "FRIEND_INVITE_CREATE_FAILURE", error };
      obj.dispatch(obj2);
      throw error;
    });
  },
  revokeFriendInvites() {
    let obj3;
    let obj4;
    let obj = DispatcherDefault;
    obj.dispatch({ type: "FRIEND_INVITE_REVOKE_REQUEST" });
    const HTTP = HTTPUtils.HTTP;
    const obj2 = { url: closure_26.FRIEND_INVITES, context: obj3, rejectWithError: obj4.rejectWithMigratedError() };
    const del = HTTP.del;
    obj3 = { location: location };
    obj4 = HTTPUtils;
    const delResult = del(obj2);
    return delResult.then((body) => {
      body = body.body;
      const obj = DispatcherDefault;
      obj.dispatch({ type: "FRIEND_INVITE_REVOKE_SUCCESS", invites: body });
    });
  },
  revokeFriendInvite(arg0) {
    let obj2;
    const HTTP = HTTPUtils.HTTP;
    const del = HTTP.del;
    const obj = { url: closure_26.INVITE(arg0), rejectWithError: obj2.rejectWithMigratedError() };
    obj2 = HTTPUtils;
    return del(obj);
  },
  fetchFriendMembers(arg0) {
    let closure_0 = arg0;
    return (async (arg0, value) => {
      let closure_1;
      let obj6;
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
          return { value: "JSON", done: "+95" };
        }
      } else {
        let c3;
        try {
          let num = 2;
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
              const code = tmp4;
              body = undefined;
              c3 = 1;
              const obj5 = { url: closure_1_26.INVITE_FRIEND_MEMBERS(code), trackedActionData: obj6, rejectWithError: true };
              const get = tmp(c3[49]).get;
              const tmp26 = tmp(c3[49]);
              obj6 = {
                event: code(c3[50]).NetworkActionNames.INVITE_FRIEND_MEMBERS_FETCH,
                properties(body) {
                          let num;
                          const obj = { code, friend_count: num };
                          num = undefined;
                          const exact = code(c3[51]).exact;
                          code(c3[51]);
                          if (body != null) {
                            body = body.body;
                            if (body != null) {
                              const friend_member_ids = body.friend_member_ids;
                              if (friend_member_ids != null) {
                                num = friend_member_ids.length;
                              }
                            }
                          }
                          if (num == null) {
                            num = 0;
                          }
                          return exact(obj);
                        }
              };
              c4 = 2;
              c5 = 1;
              const obj7 = { value: get(obj5), done: false };
              return obj7;
            }
          } else {
            if (1 === c4) {
              c3 = 0;
              const obj8 = { type: "INVITE_FRIEND_MEMBERS_FETCH_FAILURE", code: closure_129_0 };
              const obj4 = tmp(c3[40]);
              obj4.dispatch(obj8);
            } else if (arg0 === 1) {
              c5 = 3;
              throw value;
            } else if (arg0 === 2) {
              c3 = 0;
              c5 = 3;
              const obj9 = { value, done: true };
              return obj9;
            } else {
              body = value.body;
              let obj = tmp(c3[40]);
              const obj10 = { type: "INVITE_FRIEND_MEMBERS_FETCH_SUCCESS", code: closure_129_0, friendMemberIds: body.friend_member_ids };
              obj.dispatch(obj10);
              c3 = 0;
            }
            c5 = 3;
            return { value: "JSON", done: "+95" };
          }
        } catch (tmp18) {
          let closure_2 = tmp18;
          if (0 === c3) {
            c5 = 3;
            throw tmp18;
          } else {
            c4 = 1;
          }
        }
      }
    })();
  },
  clearInviteFromStore(channelId) {
    const obj = DispatcherDefault;
    const obj2 = { type: "INSTANT_INVITE_CLEAR", channelId };
    obj.dispatch(obj2);
  },
  revokeInvite(invite) {
    let obj2;
    let obj3;
    const code = invite.code;
    const channel = invite.channel;
    const tmp = channel(5674);
    let obj = { url: closure_26.INVITE(code), oldFormErrors: true, trackedActionData: obj2, rejectWithError: obj3.rejectWithMigratedError() };
    const _delete = tmp.delete;
    obj2 = { event: code(1267).NetworkActionNames.INVITE_REVOKE, properties: { uses: invite.uses, max_uses: invite.maxUses, max_age: invite.maxAge, invite_type: invite.type } };
    obj3 = code(1288);
    const _deleteResult = _delete(obj);
    return _deleteResult.then(() => {
      const obj = DispatcherDefault;
      const obj2 = { type: "INSTANT_INVITE_REVOKE_SUCCESS", code, channelId: channel.id };
      obj.dispatch(obj2);
    });
  },
  acceptInvite(inviteKey) {
    let context;
    let obj4;
    let rejectResult;
    let target_channel_id;
    let target_message_id;
    let tmp8;
    let tmpResult2;
    inviteKey = inviteKey.inviteKey;
    ({ context, callback: importDefault, skipOnboarding: importAll, preserveResolvedInviteOnTransientFailure: dependencyMap } = inviteKey);
    let guild_scheduled_event;
    target_channel_id = undefined;
    target_message_id = undefined;
    let guildScheduledEventId;
    let currentUser;
    let self = this;
    const tmp = inviteKey;
    let tmp2 = dependencyMap;
    let obj = inviteKey(5927);
    let result = obj.parseInviteCodeFromInviteKey(inviteKey);
    let c9 = result;
    const sessionId = AuthenticationStore.getSessionId();
    const receivedInstallationIdForInviteCode = InstantInviteStore.getReceivedInstallationIdForInviteCode(result);
    invite = InviteStore.getInvite(inviteKey);
    if (null != invite) {
      guild_scheduled_event = invite.guild_scheduled_event;
      let id;
      if (guild_scheduled_event != null) {
        id = guild_scheduled_event.id;
      }
      guildScheduledEventId = id;
      target_channel_id = invite.target_channel_id;
      target_message_id = invite.target_message_id;
      tmp8 = id;
    } else {
      const tmpResult = tmp(5927);
      let result1 = tmpResult.parseExtraDataFromInviteKey(inviteKey);
      guildScheduledEventId = result1.guildScheduledEventId;
      ({ targetChannelId: target_channel_id, targetMessageId: target_message_id } = result1);
    }
    const invite_instance_id = context.invite_instance_id;
    let obj2 = { invite_guild_scheduled_event_id: tmp8 };
    let merged = Object.assign(target_channel_id(context, guild_scheduled_event));
    currentUser = UserStore.getCurrentUser();
    let hasFlagResult;
    if (currentUser != null) {
      hasFlagResult = currentUser.hasFlag(constants5.QUARANTINED);
    }
    if (hasFlagResult) {
      openQuarantineModeInfoModalDefault();
      self = this;
      rejectResult = Promise.reject(new InviteAcceptQuarantinedError());
    } else {
      let obj3 = { type: "INVITE_ACCEPT", code: inviteKey };
      const tmp13Result = DispatcherDefault;
      tmp13Result.dispatch(obj3);
      const HTTP = tmp(1288).HTTP;
      const request = { url: closure_26.INVITE(result), context: obj2, oldFormErrors: true, body: obj4, rejectWithError: tmpResult2.rejectWithMigratedError() };
      const post = HTTP.post;
      obj4 = { session_id: sessionId, invite_instance_id, received_installation_id: receivedInstallationIdForInviteCode };
      let tmp16 = target_message_id;
      tmpResult2 = tmp(1288);
      const then = post(request).then;
      post(request);
      let closure_0 = target_message_id((code) => {
        let closure_2;
        let c8 = 0;
        c9 = 0;
        return (function*(arg0, value) {
          let id1;
          if (c9 === 2) {
            c9 = 3;
            throw new TypeError("Generator functions may not be called on executing generators");
          } else if (tmp3 === 3) {
            if (arg0 === 1) {
              throw value;
            } else if (arg0 === 2) {
              return { value, done: true };
            } else {
              return { value: "JSON", done: "+95" };
            }
          } else {
            try {
              let obj6;
              let guildId;
              c9 = 2;
              if (0 === c8) {
                if (arg0 === 1) {
                  c9 = 3;
                  throw value;
                } else if (arg0 === 2) {
                  c9 = 3;
                  return { value, done: true };
                } else {
                  closure_7 = tmp4;
                  closure_6 = tmp;
                  obj6 = undefined;
                  guildId = undefined;
                  target_message_id = undefined;
                  if (null != closure_1_10) {
                    const result = c8.clearReceivedInstallationIdForInviteCode(c9);
                  }
                  const obj4 = { type: "INVITE_ACCEPT_SUCCESS", invite: code.body, code };
                  const obj5 = closure_2_1(paths[40]);
                  obj5.dispatch(obj4);
                  guild_scheduled_event = id;
                  if (id == null) {
                    guild_scheduled_event = guildScheduledEvent.getGuildScheduledEvent(closure_7);
                  }
                  obj6 = { guild_scheduled_event, target_channel_id: guildId, target_message_id };
                  const merged = Object.assign(tmp47.body);
                  target_channel_id = tmp47.body.target_channel_id;
                  guildId = target_channel_id;
                  if (target_channel_id == null) {
                    guildId = c5;
                  }
                  target_message_id = tmp47.body.target_message_id ?? closure_6;
                  const guild_id = obj6.guild_id;
                  id = guild_id;
                  if (guild_id == null) {
                    const guild = obj6.guild;
                    id = undefined;
                    if (guild != null) {
                      id = guild.id;
                    }
                  }
                  guildId = id;
                  const flags = obj6.flags;
                  c5 = flags;
                  const hasFlag = code(paths[22]).hasFlag;
                  code(paths[22]);
                  if (flags == null) {
                    c5 = 0;
                  }
                  const obj7 = { isMobile: true, guildId: id, invite: obj6, userId: id1 };
                  id1 = undefined;
                  const hasFlagResult = hasFlag(c5, code(paths[23]).GuildInviteFlags.IS_GUEST_INVITE);
                  const fireGuildInviteAcceptedSurvey = code(paths[54]).fireGuildInviteAcceptedSurvey;
                  code(paths[54]);
                  if (id != null) {
                    id1 = id.id;
                  }
                  const result1 = fireGuildInviteAcceptedSurvey(obj7);
                  const tmp34 = guildId;
                  if (!tmp34) {
                    if (!hasFlagResult) {
                      if (null != id) {
                        if (obj6.new_member) {
                          if (!obj6.show_verification_form) {
                            c8 = 1;
                            c9 = 1;
                            const obj8 = { value: code(paths[28])(paths[38], paths.paths), done: false };
                            return obj8;
                          }
                        }
                      }
                    }
                  }
                }
              } else if (1 === c8) {
                if (arg0 === 1) {
                  c9 = 3;
                  throw value;
                } else if (arg0 === 2) {
                  c9 = 3;
                  return { value, done: true };
                } else {
                  target_message_id = value.default;
                  c8 = 2;
                  c9 = 1;
                  const obj10 = { guildId };
                  const obj11 = { value: target_message_id(obj10), done: false };
                  return obj11;
                }
              } else if (arg0 === 1) {
                c9 = 3;
                throw value;
              } else if (arg0 === 2) {
                c9 = 3;
                return { value, done: true };
              }
              if (guild_scheduled_event != null) {
                tmp36(obj6);
              }
              c9 = 3;
              return { value: code.body, done: true };
            } catch (tmp43) {
              c9 = 3;
              throw tmp43;
            }
          }
        })();
      });
      rejectResult = then(function() {
        return closure_0(...arguments);
      }, (body) => {
        let code2;
        let obj5;
        let obj6;
        let obj8;
        body = body.body;
        let code;
        if (body != null) {
          code = body.code;
        }
        const tmp2 = constants2;
        if (code === constants2.USER_GUILD_JOIN_LARGE_GUILD_UNDERAGE_DISALLOWED) {
          const obj = AgeGateModalActionCreators;
          obj.openAgeGateModal(AgeGateSource.JOIN_LARGE_GUILD_UNDERAGE);
        }
        const body2 = body.body;
        let code1;
        if (body2 != null) {
          code1 = body2.code;
        }
        if (code1 === tmp2.USER_GUILD_JOIN_AGE_RESTRICTED_IOS_DISALLOWED) {
          let id;
          const showNSFWGuildJoinGate = showNSFWGuildJoinGate2.showNSFWGuildJoinGate;
          showNSFWGuildJoinGate2;
          if (invite != null) {
            const guild = invite.guild;
            if (guild != null) {
              id = guild.id;
            }
          }
          const result = showNSFWGuildJoinGate(id);
        }
        let result1 = true === dependencyMap;
        if (result1) {
          let state;
          if (invite != null) {
            state = invite.state;
          }
          result1 = state === constants.RESOLVED;
        }
        const tmp16 = result1 && body instanceof SharedCaptchaUtils.CaptchaCancelError;
        if (result1) {
          result1 = !tmp16;
        }
        if (result1) {
          const obj2 = InviteErrorUtils;
          result1 = obj2.isTransientInviteError(body.status);
        }
        const obj3 = { type: "INVITE_ACCEPT_FAILURE", code: inviteKey, error: obj6 };
        const dispatch = DispatcherDefault.dispatch;
        DispatcherDefault;
        if (tmp16) {
          obj5 = { cancelled: tmp16 };
          const obj4 = { cancelled: tmp16 };
        } else {
          obj5 = {};
        }
        const merged = Object.assign(obj5);
        const body3 = body.body;
        let message;
        if (body3 != null) {
          message = body3.message;
        }
        const body4 = body.body;
        obj6 = { message, code: code2 };
        code2 = undefined;
        if (body4 != null) {
          code2 = body4.code;
        }
        if (result1) {
          obj8 = { transient: result1 };
          const obj7 = { transient: result1 };
        } else {
          obj8 = {};
        }
        const merged1 = Object.assign(obj8);
        dispatch(obj3);
        const tmp29 = new errors_V6OrEarlierAPIErrorDefault(body);
        throw tmp29;
      });
    }
    return rejectResult;
  },
  acceptInviteAndTransitionToInviteChannel(inviteKey) {
    let require;
    ({ analyticsLocations: require, callback: importDefault, autoJoin: importAll } = inviteKey);
    let obj = {
      inviteKey: inviteKey.inviteKey,
      context: inviteKey.context,
      skipOnboarding: inviteKey.skipOnboarding,
      callback(channel) {
        let paths;
        let stageInviteKey;
        let tmp7;
        if (null != channel.channel) {
          let obj = { autoJoin: importAll };
          let tmp = generateAcceptInviteOptions;
          const tmp2 = obj;
          const merged = Object.assign(generateAcceptInviteOptions(channel));
          let tmp4 = importAll;
          let items = _require;
          let id = channel.channel.id;
          if (_require == null) {
            items = [];
          }
          if (items === undefined) {
            items = [];
          }
          let result = ChannelStore.addConditionalChangeListener(f95453);
        }
        if (null != importDefault) {
          tmp7(channel);
        }
      }
    };
    return this.acceptInvite(obj);
  },
  transitionToInvite(flags, arg1) {
    let channel;
    let dMFromUserId;
    let forceTransition;
    let guild;
    let intent;
    let inviter;
    let muteOnJoinVoiceChannel;
    let transitionTo;
    let obj = arg1;
    if (arg1 === undefined) {
      obj = {};
    }
    ({ transitionTo, muteOnJoinVoiceChannel, intent, forceTransition } = obj);
    ({ channel, guild, inviter } = flags);
    if (null == channel) {
      if (null == guild) {
        if (null != inviter) {
          dMFromUserId = null;
          if (RelationshipStore.isFriend(inviter.id)) {
            dMFromUserId = ChannelStore.getDMFromUserId(inviter.id);
          }
          if (null != dMFromUserId) {
            let closure_2 = [];
            const result = ChannelStore.addConditionalChangeListener(f95453);
          }
        }
      }
    }
    if (null != guild) {
      const features = guild.features;
      let hasItem;
      if (features != null) {
        hasItem = features.includes(constants3.HUB);
      }
      if (hasItem) {
        const obj6 = obj(15378);
        obj6.onOpenHubInvite(flags);
      }
    }
    let num = flags.flags;
    if (num == null) {
      num = 0;
    }
    const obj2 = dMFromUserId(1409);
    let hasFlagResult = obj2.hasFlag(num, dMFromUserId(8076).GuildInviteFlags.IS_GUEST_INVITE);
    if (!hasFlagResult) {
      const tmp6Result = dMFromUserId(1409);
      hasFlagResult = tmp6Result.hasFlag(num, tmp6(8076).GuildInviteFlags.IS_APPLICATION_BYPASS);
    }
    if (null != guild) {
      if (!hasFlagResult) {
        if (flags.new_member) {
          const tmp6Result3 = dMFromUserId(15379);
          if (tmp6Result3.inviteGuildHasPendingMemberDisabledVerification(guild)) {
            const tmp6Result4 = dMFromUserId(15379);
            const result1 = tmp6Result4.openVerificationModalOrTransitionToApplication(guild.id);
          }
        }
      }
    }
    if (null != channel) {
      const tmp18 = generateAcceptInviteOptions(flags);
      if (null != transitionTo) {
        tmp18.transitionTo = transitionTo;
      }
      if (null != intent) {
        tmp18.intent = intent;
      }
      if (null != muteOnJoinVoiceChannel) {
        tmp18.muteOnJoinVoiceChannel = muteOnJoinVoiceChannel;
      }
      if (null != forceTransition) {
        tmp18.forceTransition = forceTransition;
      }
      const id = channel.id;
      let closure_1 = tmp18;
      closure_2 = [];
      const result2 = ChannelStore.addConditionalChangeListener(f95453);
    }
  },
  openNativeAppModal(inviteKey) {
    const obj = InviteCodeUtils;
    const result = obj.parseExtraDataFromInviteKey(inviteKey);
    const obj2 = { installationId: AuthenticationStore.getInstallationForTracking(), targetChannelId: result.targetChannelId, targetMessageId: result.targetMessageId, guildScheduledEventId: result.guildScheduledEventId };
    const obj3 = CodedLinkActionCreatorsDefault;
    obj3.openNativeAppModal(result.baseCode, constants2.INVITE_BROWSER, obj2);
  },
  transitionToInviteOnboarding(baseCode) {
    let id;
    let target_channel_id;
    let target_message_id;
    let tmp3Result;
    let obj = arg1;
    if (arg1 === undefined) {
      obj = {};
    }
    let transitionTo = obj.transitionTo;
    if (undefined === transitionTo) {
      transitionTo = router_utils.transitionTo;
    }
    const obj2 = { baseCode: baseCode.code, targetChannelId: target_channel_id, targetMessageId: target_message_id, guildScheduledEventId: id };
    target_channel_id = baseCode.target_channel_id;
    const generateInviteKeyFromExtraData = InviteCodeUtils.generateInviteKeyFromExtraData;
    InviteCodeUtils;
    target_message_id = baseCode.target_message_id;
    const guild_scheduled_event = baseCode.guild_scheduled_event;
    id = undefined;
    if (guild_scheduled_event != null) {
      id = guild_scheduled_event.id;
    }
    const inviteKeyFromExtraData = generateInviteKeyFromExtraData(obj2);
    const obj3 = { search: tmp3Result.getInviteKeySearchSuffix(inviteKeyFromExtraData) };
    const result = mostRecentSelectedTextChannelIds.APP_WITH_INVITE_AND_GUILD_ONBOARDING(baseCode.code);
    tmp3Result = InviteCodeUtils;
    transitionTo(result, obj3);
  },
  openApp(code, targetChannelId, fingerprint, username, inviteType) {
    let inviteDynamicLinkTemplate;
    let prop;
    let str8;
    let tmp18;
    let tmp18Result2;
    _require = code;
    let result = null;
    if (null != code) {
      let obj = require("InviteCodeUtils");
      result = obj.parseExtraDataFromInviteKey(code);
    }
    let baseCode;
    if (result != null) {
      baseCode = result.baseCode;
    }
    let targetMessageId;
    if (result != null) {
      targetMessageId = result.targetMessageId;
    }
    targetChannelId = undefined;
    if (result != null) {
      targetChannelId = result.targetChannelId;
    }
    let obj2 = DispatcherDefault;
    const obj3 = { type: "INVITE_APP_OPENING", code };
    obj2.dispatch(obj3);
    if (null != _modDef5609.ua) {
      const str = _modDef5609.ua;
      const formatted = str.toLowerCase();
      if (formatted.indexOf("googlebot") > -1) {
        const obj6 = { type: "INVITE_APP_NOT_OPENED", code };
        const tmp7Result = DispatcherDefault;
        tmp7Result.dispatch(obj6);
      }
    }
    const os = tmp7(5609).os;
    let family;
    if (os != null) {
      family = os.family;
    }
    if ("Android" !== family) {
      const os2 = tmp7(5609).os;
      let family1;
      if (os2 != null) {
        family1 = os2.family;
      }
      if ("iOS" !== family1) {
        let combined;
        if (!require("shared/PlatformUtils").isTablet) {
          let tmp13 = targetChannelId;
          if (targetChannelId == null) {
            tmp13 = targetChannelId;
          }
          let str4 = "";
          if (null != tmp13) {
            str4 = closure_29.INVITE_PROXY(tmp13, targetMessageId);
          }
          let substr = str4;
          if ("#" === str4[0]) {
            substr = str4.slice(1);
          }
          const _HermesInternal = HermesInternal;
          combined = "discord://" + substr;
        }
        const tmp7Result4 = ProtocolUtilsDefault;
        tmp7Result4.launch(combined, (arg0) => {
          let obj;
          const dispatch = DispatcherDefault.dispatch;
          DispatcherDefault;
          if (arg0) {
            obj = { type: "INVITE_APP_OPENED", code };
            const obj2 = { type: "INVITE_APP_OPENED", code };
          } else {
            obj = { type: "INVITE_APP_NOT_OPENED", code };
          }
          dispatch(obj);
        });
      }
    }
    if (null != baseCode) {
      const obj5 = require("DynamicLinkTemplates");
      inviteDynamicLinkTemplate = obj5.getInviteDynamicLinkTemplate(baseCode);
      tmp18 = _require;
    } else {
      tmp18 = _require;
      const obj4 = require("DynamicLinkTemplates");
      inviteDynamicLinkTemplate = obj4.getDefaultDynamicLinkTemplate();
    }
    const tmp18Result = tmp18(15381);
    const attemptId = tmp18Result.generateAttemptId();
    inviteType = undefined;
    const tmp7Result5 = generateDynamicLinkDefault;
    if (inviteType != null) {
      inviteType = inviteType.inviteType;
    }
    let str7 = "friend_invite";
    if (2 !== inviteType) {
      str7 = invite;
    }
    const obj7 = { utmSource: str7, fingerprint, installationId: AuthenticationStore.getInstallationForTracking(), username, attemptId, event: prop, channel: targetChannelId, message: targetMessageId, didRegister: str8, iosFallbackLink: "https://discord.com/api/download/mobile?invite_code=" + baseCode };
    prop = undefined;
    if (result != null) {
      prop = result.guildScheduledEventId;
    }
    let didRegister;
    if (inviteType != null) {
      didRegister = inviteType.didRegister;
    }
    str8 = undefined;
    if (true === didRegister) {
      str8 = "true";
    }
    combined = tmp7Result5(inviteDynamicLinkTemplate, obj7);
    const obj8 = { fingerprint: tmp18Result2.maybeExtractId(fingerprint), attempt_id: attemptId, source: invite, invite_code: baseCode };
    const track = AnalyticsUtilsDefault.track;
    const DEEP_LINK_CLICKED = constants4.DEEP_LINK_CLICKED;
    AnalyticsUtilsDefault;
    tmp18Result2 = tmp18(1257);
    track(DEEP_LINK_CLICKED, obj8);
  },
  setReceivedInstallationIdForInviteCode(result2, installationId) {
    const obj = DispatcherDefault;
    const obj2 = { type: "INSTANT_INVITE_RECEIVED_INSTALLATION_ID_SET", inviteCode: result2, receivedInstallationId: installationId };
    obj.dispatch(obj2);
  },
  clearReceivedInstallationIdForInviteCode(c9) {
    const obj = DispatcherDefault;
    const obj2 = { type: "INSTANT_INVITE_RECEIVED_INSTALLATION_ID_CLEAR", inviteCode: c9 };
    obj.dispatch(obj2);
  },
  trackInviteServerClicked
};
let result = size.fileFinishedImporting("actions/InstantInviteActionCreators.tsx");

export default body;
export { InviteAcceptQuarantinedError };
export function transitionToGuildFromEventInvite() {
  return obj(...arguments);
}
export function trackInviteEmbedActioned(action, items) {
  let application_id;
  let invite_instance_id;
  let invite_message_id;
  let inviter_id;
  let number_of_users_in_channel;
  let str1;
  let stream_key;
  let tmp3;
  ({ invite, inviter_id, invite_message_id, invite_instance_id, application_id, stream_key, number_of_users_in_channel } = action);
  action = action.action;
  const obj = { action, invite_code: invite.code, invite_type: str1, inviter_id, invite_message_id, invite_instance_id, application_id, stream_key, number_of_users_in_channel, location_stack: tmp3 };
  str1 = undefined;
  const track = AnalyticsUtilsDefault.track;
  const INVITE_EMBED_ACTIONED = constants4.INVITE_EMBED_ACTIONED;
  AnalyticsUtilsDefault;
  if (invite.type != null) {
    str1 = str.toString();
  }
  if (inviter_id == null) {
    inviter_id = null;
  }
  if (invite_message_id == null) {
    invite_message_id = null;
  }
  if (invite_instance_id == null) {
    invite_instance_id = null;
  }
  if (application_id == null) {
    application_id = null;
  }
  if (stream_key == null) {
    stream_key = null;
  }
  if (number_of_users_in_channel == null) {
    number_of_users_in_channel = null;
  }
  tmp3 = items;
  if (items == null) {
    tmp3 = null;
  }
  track(INVITE_EMBED_ACTIONED, obj);
}
export { trackInviteServerClicked };
