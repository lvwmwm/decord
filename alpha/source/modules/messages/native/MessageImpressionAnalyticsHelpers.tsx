// Module ID: 12012
// Function ID: 12013
// Name: MessageImpressionAnalyticsHelpers
// Dependencies: [19, 12013, 12017, 502, 5262, 6024, 5595, 1071, 12018, 12014, 6037, 12019, 7944, 6027, 6035, 6025, 8770, 12020, 12021, 12022, 12023, 2]
// Exports: handleAnnouncementMessageViewTracking, handleGameOrganizationInviteEmbedViewTracking, handleOfficialMessageViewTracking, handleRichPresenceInviteEmbedViewTracking, handleVoiceInviteEmbedViewTracking, useShouldTrackAnnouncementMessageViews, useShouldTrackOfficialMessageViews, useShouldTrackRichPresenceInviteEmbedViews, useShouldTrackVoiceInviteEmbedViews

// Module 12012 (MessageImpressionAnalyticsHelpers)
import CodedLink from "CodedLink" /* 6027 */;
import InviteTypeUtils from "InviteTypeUtils" /* 6035 */;
import Constants2 from "Constants" /* 6037 */;
import GameOrganizationInviteConstants from "GameOrganizationInviteConstants" /* 12014 */;
import MessageEmbedConstants from "MessageEmbedConstants" /* 12018 */;
import MessageViewTrackingManager from "MessageViewTrackingManager" /* 12019 */;
import getGameOrganizationInviteCtaStateDefault from "getGameOrganizationInviteCtaState" /* 12020 */;
import canGoToGameOrganizationGuildDefault from "canGoToGameOrganizationGuild" /* 12021 */;
import isGameOrganizationFullDefault from "isGameOrganizationFull" /* 12022 */;
import getGameOrganizationCharacterModeNameDefault from "getGameOrganizationCharacterModeName" /* 12023 */;
import react from "react" /* 19 */;
import GameOrganizationInviteStore from "GameOrganizationInviteStore" /* 12013 */;
import GameOrganizationApplicationConfigStore from "GameOrganizationApplicationConfigStore" /* 12017 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;
import GuildStore from "GuildStore" /* 5262 */;
import InviteStore from "InviteStore" /* 6024 */;
import SortedVoiceStateStore from "SortedVoiceStateStore" /* 5595 */;
import Constants from "Constants" /* 1071 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
const MessageViewTrackingManagerDefault = MessageViewTrackingManager;
let _require, dependencyMap, importDefault, message;

let c10;
let closure_12;
let map1;
let unpackModuleId;
function shouldTrackVoiceInviteEmbed(state) {
  if (state.state !== constants3.RESOLVING) {
    if (state.state !== constants3.EXPIRED) {
      if (state.state !== constants3.BANNED) {
        if (state.state !== constants3.ERROR) {
          const obj2 = InviteTypeUtils;
          if (obj2.getInviteType(state) !== InviteTypes.GUILD) {
            return false;
          } else {
            const tmp5Result = InviteTypeUtils;
            const guildInviteExtendedType = tmp5Result.getGuildInviteExtendedType(state);
            if (guildInviteExtendedType !== InviteTypeUtils.GuildInviteExtendedType.VOICE_CHANNEL) {
              return false;
            } else {
              const guild = state.guild;
              let id;
              if (guild != null) {
                id = guild.id;
              }
              return null != id;
            }
          }
        }
      }
    }
  }
  return false;
}
({ ChannelTypes: c10, GuildFeatures: unpackModuleId, InviteStates: closure_12, MessageFlags: map1 } = Constants);
const LinkType = MessageEmbedConstants.LinkType;
let closure_15 = GameOrganizationInviteConstants.GameOrganizationInviteStates;
const InviteTypes = Constants2.InviteTypes;
let result = size.fileFinishedImporting("modules/messages/native/MessageImpressionAnalyticsHelpers.tsx");

export function useShouldTrackAnnouncementMessageViews(messages) {
  let channel;
  let guild;
  ({ guild, channel } = messages);
  messages = messages.messages;
  const isMessagesReady = messages.isMessagesReady;
  let flag;
  if (guild != null) {
    const features = guild.features;
    if (features != null) {
      let tmp = constants2;
      flag = features.has(constants2.COMMUNITY);
    }
  }
  if (flag == null) {
    flag = false;
  }
  const items = [, , , , ];
  ({ type: arr[0], guild_id: arr[1] } = channel);
  items[2] = flag;
  items[3] = isMessagesReady;
  items[4] = messages;
  return flag.useMemo(() => {
    let guild_id;
    let tmp = channel.type === constants.GUILD_ANNOUNCEMENT && flag;
    let someResult = isMessagesReady;
    if (someResult) {
      someResult = messages.some((messageReference) => {
        const hasFlagResult = null != messageReference.messageReference && null != messageReference.webhookId && messageReference.hasFlag(constants.IS_CROSSPOST) && null != guild_id.guild_id;
        return hasFlagResult;
      });
    }
    if (!tmp) {
      tmp = someResult;
    }
    return tmp;
  }, items);
}
export function useShouldTrackRichPresenceInviteEmbedViews(messages) {
  messages = messages.messages;
  const isMessagesReady = messages.isMessagesReady;
  const items = [messages, isMessagesReady];
  return react.useMemo(() => {
    const someResult = isMessagesReady && messages.some((activity) => null != activity.activity && null != activity.activity.party_id && null != activity.application);
    return someResult;
  }, items);
}
export function handleAnnouncementMessageViewTracking(arr, shouldTrackAnnouncementMessageViews, guildId, channel) {
  _require = guildId;
  importDefault = channel;
  const tmp = shouldTrackAnnouncementMessageViews;
  if (tmp) {
    if (null != guildId) {
      const items = [];
      const item = arr.forEach((message) => {
        message = message.message;
        const messageReference = message.messageReference;
        let guild_id1;
        if (messageReference != null) {
          guild_id1 = messageReference.guild_id;
        }
        const hasFlagResult = null != guild_id1 && null != message.webhookId && message.hasFlag(map1.IS_CROSSPOST);
        if (!message.hasFlag(map1.EPHEMERAL)) {
          if (channel.type === constants.GUILD_ANNOUNCEMENT) {
            if (hasFlagResult) {
              let id;
              if (null != message.messageReference) {
                id = message.messageReference.channel_id;
              }
              if (hasFlagResult) {
                let guild_id;
                const messageReference2 = message.messageReference;
                let guild_id2;
                if (messageReference2 != null) {
                  guild_id2 = messageReference2.guild_id;
                }
                if (null != guild_id2) {
                  guild_id = message.messageReference.guild_id;
                }
                if (hasFlagResult) {
                  let id2;
                  if (null != message.messageReference) {
                    id2 = message.messageReference.message_id;
                  }
                  const push = items.push;
                  const obj = { type: MessageViewTrackingManager.MessageViewTrackingType.ANNOUNCEMENT, messageId: id2, channelId: channel.id, guildId, sourceChannelId: id, sourceGuildId: guild_id };
                  push(obj);
                }
                id2 = message.id;
              }
              guild_id = guildId;
            }
            id = tmp4.id;
          }
        }
      });
      let obj = require("MessageViewTrackingManager");
      const result = obj.handleMessageListVisibilityChange(items, require("MessageViewTrackingManager").MessageViewTrackingType.ANNOUNCEMENT);
    }
  }
}
export function handleRichPresenceInviteEmbedViewTracking(arr, shouldTrackRichPresenceInviteEmbedViews, guildId, channel) {
  _require = guildId;
  importDefault = channel;
  const tmp = shouldTrackRichPresenceInviteEmbedViews;
  if (tmp) {
    const items = [];
    const item = arr.forEach((message) => {
      message = message.message;
      const hasFlagResult = message.hasFlag(map1.EPHEMERAL) || null == message.activity || null == message.activity.party_id || null == message.application;
      if (!hasFlagResult) {
        const push = items.push;
        const obj = { type: MessageViewTrackingManager.MessageViewTrackingType.APP_EMBED, messageId: message.id, channelId: channel.id, guildId, applicationId: message.application.id, linkType: LinkType.RICH_PRESENCE_INVITE };
        push(obj);
      }
    });
    let obj = require("MessageViewTrackingManager");
    const result = obj.handleMessageListVisibilityChange(items, require("MessageViewTrackingManager").MessageViewTrackingType.APP_EMBED);
  }
}
export function useShouldTrackOfficialMessageViews(isMessagesReady) {
  let guild;
  let messages;
  ({ guild, messages } = isMessagesReady);
  isMessagesReady = isMessagesReady.isMessagesReady;
  let isGuildOfficialMessagesEnabled;
  let id;
  const useIsGuildOfficialMessagesEnabled = messages(isGuildOfficialMessagesEnabled[12]).useIsGuildOfficialMessagesEnabled;
  messages(isGuildOfficialMessagesEnabled[12]);
  if (guild != null) {
    id = guild.id;
  }
  if (id == null) {
    id = null;
  }
  isGuildOfficialMessagesEnabled = useIsGuildOfficialMessagesEnabled(id, "useShouldTrackOfficialMessageViews");
  const items = [isGuildOfficialMessagesEnabled, isMessagesReady, messages];
  return react.useMemo(() => {
    const someResult = isGuildOfficialMessagesEnabled && isMessagesReady && messages.some((hasFlag) => hasFlag.hasFlag(constants.IS_GUILD_OFFICIAL));
    return someResult;
  }, items);
}
export function handleOfficialMessageViewTracking(arr, shouldTrackOfficialMessageViews, guildId, channel) {
  _require = guildId;
  importDefault = channel;
  const tmp = shouldTrackOfficialMessageViews;
  if (tmp) {
    if (null != guildId) {
      let tmp3 = arr;
      const items = [];
      const item = arr.forEach((message) => {
        message = message.message;
        const hasFlagResult = message.hasFlag(map1.EPHEMERAL);
        const tmp3 = !hasFlagResult && message.hasFlag(map1.IS_GUILD_OFFICIAL);
        if (tmp3) {
          const push = items.push;
          const obj = { type: MessageViewTrackingManager.MessageViewTrackingType.OFFICIAL_MESSAGE, messageId: message.id, channelId: channel.id, guildId };
          push(obj);
        }
      });
      let obj = require("MessageViewTrackingManager");
      const result = obj.handleMessageListVisibilityChange(items, require("MessageViewTrackingManager").MessageViewTrackingType.OFFICIAL_MESSAGE);
    }
  }
}
export function useShouldTrackVoiceInviteEmbedViews(messages) {
  messages = messages.messages;
  const isMessagesReady = messages.isMessagesReady;
  const items = [messages, isMessagesReady];
  return react.useMemo(() => {
    const someResult = isMessagesReady && messages.some((codedLinks) => {
      codedLinks = codedLinks.codedLinks;
      return codedLinks.some((type) => type.type === closure_1_0(closure_1_2[13]).CodedLinkType.INVITE);
    });
    return someResult;
  }, items);
}
export function handleVoiceInviteEmbedViewTracking(arr, shouldTrackVoiceInviteEmbedViews, guildId, channel) {
  _require = guildId;
  importDefault = channel;
  const tmp = shouldTrackVoiceInviteEmbedViews;
  if (tmp) {
    const items = [];
    const item = arr.forEach((message) => {
      let inviteInstanceId;
      let tmp21;
      message = message.message;
      if (!message.hasFlag(map1.EPHEMERAL)) {
        const codedLinks = message.codedLinks;
        const iter = codedLinks[Symbol.iterator]();
        const nextResult = iter.next();
        while (iter !== undefined) {
          let tmp6 = nextResult;
          let tmp7 = require;
          if (nextResult.type === CodedLink.CodedLinkType.INVITE) {
            let invite = InviteStore.getInvite(tmp6.code);
            let tmp34 = invite;
            if (null != invite) {
              if (shouldTrackVoiceInviteEmbed(tmp34)) {
                channel = tmp34.channel;
                let id;
                if (channel != null) {
                  id = channel.id;
                }
                if (id == null) {
                  id = null;
                }
                let tmp11 = id;
                let guild = tmp34.guild;
                let id1;
                if (guild != null) {
                  id1 = guild.id;
                }
                if (id1 == null) {
                  id1 = null;
                }
                let tmp14 = id1;
                let someResult = null != tmp11;
                if (someResult) {
                  someResult = null != tmp14;
                }
                if (someResult) {
                  let voiceStatesForChannelAlt = SortedVoiceStateStore.getVoiceStatesForChannelAlt(tmp11, tmp14);
                  someResult = voiceStatesForChannelAlt.some((voiceState) => voiceState.voiceState.selfStream);
                }
                let obj = { type: tmp7(12019).MessageViewTrackingType.VOICE_INVITE_EMBED, messageId: message.id, channelId: channel.id, guildId, inviteCode: tmp6.code, inviteGuildId: tmp14, inviteChannelId: tmp11, inviteInstanceId, hasActiveStream: tmp21 };
                tmp21 = someResult;
                let push = items.push;
                let tmp7Result = tmp7(6025);
                inviteInstanceId = tmp7Result.getInviteInstanceId(tmp6.code, message.id);
                if (inviteInstanceId == null) {
                  inviteInstanceId = null;
                }
                let arr = push(obj);
              }
            }
          }
          continue;
        }
      }
    });
    let obj = require("MessageViewTrackingManager");
    let tmp6 = _require;
    const result = obj.handleMessageListVisibilityChange(items, require("MessageViewTrackingManager").MessageViewTrackingType.VOICE_INVITE_EMBED);
  }
}
export function handleGameOrganizationInviteEmbedViewTracking(visibleMessages, guildId, channel) {
  let closure_2;
  _require = guildId;
  importDefault = channel;
  let tmp2 = dependencyMap;
  const LinkedGameOrgInvitesExperiment = require("LinkedGameOrgInvitesExperiment").LinkedGameOrgInvitesExperiment;
  const tmp = _require;
  if (LinkedGameOrgInvitesExperiment.getConfig({ location: "mobile_coded_link_embed_impression" }, { autoTrackExposure: false }).enabled) {
    let tmp3 = visibleMessages;
    let tmp4 = AuthenticationStore;
    dependencyMap = AuthenticationStore.getId();
    const items = [];
    const item = visibleMessages.forEach((message) => {
      let tmp12Result;
      let tmp15;
      message = message.message;
      const iter = message.getContentMessage().codedLinks[Symbol.iterator]();
      const nextResult = iter.next();
      while (iter !== undefined) {
        let tmp2 = nextResult;
        let tmp3 = require;
        if (nextResult.type === CodedLink.CodedLinkType.GAME_ORGANIZATION_INVITE) {
          let invite = GameOrganizationInviteStore.getInvite(tmp2.code);
          let tmp27 = invite;
          if (null != invite) {
            if (tmp27.state !== constants.RESOLVING) {
              let obj2 = { type: tmp3(12019).MessageViewTrackingType.GAME_ORGANIZATION_INVITE_EMBED, messageId: message.id, channelId: channel.id, guildId, inviteCode: tmp2.code };
              let tmp33 = obj2;
              if (tmp27.state !== tmp29.ERROR) {
                let obj3 = { accepted: tmp27.accepted, isInviter: closure_2 === tmp27.inviterId, canGoToGuild: tmp15(tmp27, closure_2, null != GuildStore.getGuild(tmp27.guildId)), displayNoun: GameOrganizationApplicationConfigStore.getConfig(tmp27.application.id).displayNoun, isGameOrganizationFull: isGameOrganizationFullDefault(tmp27.organization) };
                let tmp12 = getGameOrganizationInviteCtaStateDefault;
                tmp15 = canGoToGameOrganizationGuildDefault;
                let obj4 = { applicationId: tmp27.application.id, gameOrganizationId: tmp27.organization.id, linkedGuildId: tmp27.guildId, isInviter: closure_2 === tmp27.inviterId, ctaState: tmp12Result.kind, characterMode: getGameOrganizationCharacterModeNameDefault(tmp27.application.id) };
                tmp12Result = tmp12(obj3);
                let push2 = items.push;
                let merged = Object.assign(tmp33);
                let push2Result = push2(obj4);
              } else {
                let obj = { errorState: "invalid", errorCode: tmp27.error.code, statusCode: tmp27.error.status };
                let push = items.push;
                let merged1 = Object.assign(tmp33);
                let arr = push(obj);
              }
            }
          }
        }
        continue;
      }
    });
    let tmp6 = importDefault;
    let obj = MessageViewTrackingManagerDefault;
    const result = obj.handleMessageListVisibilityChange(items, tmp(12019).MessageViewTrackingType.GAME_ORGANIZATION_INVITE_EMBED);
  }
}
