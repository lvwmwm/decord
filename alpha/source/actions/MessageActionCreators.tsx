// Module ID: 6130
// Function ID: 6131
// Name: MessageActionCreators
// Dependencies: [32, 5, 6131, 5882, 6132, 6133, 6136, 15512, 12109, 8511, 6226, 5888, 502, 5151, 12110, 5163, 5926, 6235, 5231, 5688, 5478, 10063, 1391, 1071, 11856, 6134, 5304, 17, 3, 5925, 15153, 5929, 15514, 15515, 5687, 9823, 6178, 9818, 1259, 5927, 5937, 9450, 6055, 572, 15520, 1114, 2197, 6638, 11055, 6080, 10907, 8745, 1288, 6237, 8532, 9, 9849, 6624, 11, 5178, 5198, 9838, 15521, 11352, 10807, 15522, 2182, 8724, 1409, 7843, 8527, 15523, 6632, 12557, 15527, 10070, 10127, 10160, 15528, 6723, 1088, 8495, 2125, 8346, 6239, 5306, 5666, 5679, 10581, 5734, 2]

// Module 6130 (MessageActionCreators)
import LoggerDefault from "Logger" /* 3 */;
import SnowflakeUtilsDefault from "SnowflakeUtils" /* 11 */;
import react_native from "react-native" /* 17 */;
import DispatcherDefault from "Dispatcher" /* 572 */;
import intl5 from "intl" /* 1114 */;
import FlagUtils from "FlagUtils" /* 1409 */;
import PremiumUtilsDefault from "PremiumUtils" /* 2182 */;
import HelpdeskUtilsDefault from "HelpdeskUtils" /* 2197 */;
import AppAnalyticsUtilsDefault from "AppAnalyticsUtils" /* 5687 */;
import InviteCodeUtils from "InviteCodeUtils" /* 5927 */;
import InviteTypeUtils from "InviteTypeUtils" /* 5937 */;
import merged5 from "merged5" /* 6080 */;
import useClipMessageNoticeStore from "useClipMessageNoticeStore" /* 6131 */;
import GuildTemplatesConstants from "GuildTemplatesConstants" /* 6134 */;
import UploadUtils from "UploadUtils" /* 6638 */;
import ReferencedMessageStore2 from "ReferencedMessageStore" /* 8511 */;
import ExplicitMediaRedactionUtils from "ExplicitMediaRedactionUtils" /* 8745 */;
import StreamerApplicationSelectors from "StreamerApplicationSelectors" /* 9450 */;
import MessageCacheStatsDefault from "MessageCacheStats" /* 9849 */;
import SlowmodeStore from "SlowmodeStore" /* 10063 */;
import PremiumGiftingIntentActionCreators from "PremiumGiftingIntentActionCreators" /* 10581 */;
import getInviteURLDefault from "getInviteURL" /* 10807 */;
import createNonce from "createNonce" /* 10907 */;
import createMessage from "createMessage" /* 11055 */;
import MessageEmbedConstants from "MessageEmbedConstants" /* 11856 */;
import appMessageEmbedTracking from "appMessageEmbedTracking" /* 15515 */;
import SentMessageIntentsHandlerDefault from "SentMessageIntentsHandler" /* 15522 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import _asyncToGenerator_mod from "_asyncToGenerator" /* 5 */;
import GatewayConnectionStore from "GatewayConnectionStore" /* 5882 */;
import GuildJoinRequestStore from "GuildJoinRequestStore" /* 6132 */;
import GuildTemplateStore from "GuildTemplateStore" /* 6133 */;
import MessageRoundtripTrackerStore from "MessageRoundtripTrackerStore" /* 6136 */;
import PoggermodeSettingsStore from "PoggermodeSettingsStore" /* 15512 */;
import PendingReplyStore from "PendingReplyStore" /* 12109 */;
import StickersStore from "StickersStore" /* 6226 */;
import ApplicationStreamingStore from "ApplicationStreamingStore" /* 5888 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;
import ChannelStore from "ChannelStore" /* 5151 */;
import EditMessageStore from "EditMessageStore" /* 12110 */;
import GuildStore from "GuildStore" /* 5163 */;
import InviteStore from "InviteStore" /* 5926 */;
import MessageStore from "MessageStore" /* 6235 */;
import PermissionStore from "PermissionStore" /* 5231 */;
import PresenceStore from "PresenceStore" /* 5688 */;
import ReadStateStore from "ReadStateStore" /* 5478 */;
import UserStore from "UserStore" /* 1391 */;
import Constants from "Constants" /* 1071 */;
import MessageConstants from "MessageConstants" /* 5304 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
const createMessageDefault = createMessage;
let _require, c8, c9, clip, endEditMessage, guildTemplate, log, pendingReplyActionSource, url;

let Permissions;
let closure_28;
let closure_29;
let closure_30;
let closure_31;
let closure_32;
let closure_33;
let closure_34;
let closure_35;
let closure_36;
let closure_37;
let closure_38;
let closure_39;
let closure_40;
let closure_41;
let closure_42;
let closure_43;
let closure_44;
let closure_47;
let closure_48;
function trackInvite(channelId) {
  let _location;
  let inviteAnalyticsMetadata;
  let inviteInstanceId;
  let inviteInstanceId1;
  let inviteKey;
  let messageId;
  let overrideProperties;
  ({ inviteKey, messageId, location: _location, inviteAnalyticsMetadata, overrideProperties } = channelId);
  channelId = channelId.channelId;
  if (overrideProperties === undefined) {
    overrideProperties = {};
  }
  id = AuthenticationStore.getId();
  const invite = InviteStore.getInvite(inviteKey);
  const obj = InviteCodeUtils;
  const result = obj.parseExtraDataFromInviteKey(inviteKey);
  let result1 = null != invite;
  if (result1) {
    const tmp3Result = InviteTypeUtils;
    result1 = tmp3Result.isEmbeddedApplicationInvite(invite);
  }
  let id1;
  if (invite != null) {
    const target_application = invite.target_application;
    if (target_application != null) {
      id1 = target_application.id;
    }
  }
  const tmp8 = null != id1 && result1;
  if (tmp8) {
    const tmp3Result5 = appMessageEmbedTracking;
    const result2 = tmp3Result5.trackAppEmbedLinkSent(id1, LinkType.ACTIVITY_INVITE, id);
  }
  const channel1 = ChannelStore.getChannel(channelId);
  if (null != channel1) {
    let GDM_INVITE;
    if (channel1.isMultiUserDM()) {
      GDM_INVITE = constants3.GDM_INVITE;
    } else {
      GDM_INVITE = null;
      if (!channel1.isPrivate()) {
        GDM_INVITE = constants3.SERVER_INVITE;
      }
    }
    const obj2 = {};
    let tmp28 = GDM_INVITE;
    if (null != invite) {
      tmp28 = GDM_INVITE;
      if (invite.state === constants5.RESOLVED) {
        tmp28 = GDM_INVITE;
        if (null != invite.channel) {
          const channel = invite.channel;
          obj2.invite_channel_id = channel.id;
          const guild = invite.guild;
          let id2;
          if (guild != null) {
            id2 = guild.id;
          }
          obj2.invite_guild_id = id2;
          obj2.invite_channel_type = channel.type;
          if (null != invite.inviter) {
            obj2.invite_inviter_id = invite.inviter.id;
          }
          if (null != invite.target_application) {
            obj2.application_id = invite.target_application.id;
          }
          const lastActiveStream = ApplicationStreamingStore.getLastActiveStream();
          tmp28 = GDM_INVITE;
          if (null != lastActiveStream) {
            tmp28 = GDM_INVITE;
            if (lastActiveStream.channelId === channel.id) {
              obj2.destination_user_id = lastActiveStream.ownerId;
              const STREAM = constants3.STREAM;
              const tmp3Result6 = StreamerApplicationSelectors;
              const streamerApplication = tmp3Result6.getStreamerApplication(lastActiveStream, PresenceStore);
              let id3 = null;
              if (null != streamerApplication) {
                id3 = streamerApplication.id;
              }
              obj2.application_id = id3;
              tmp28 = STREAM;
            }
          }
        }
      }
    }
    if (null != inviteAnalyticsMetadata) {
      if (null != inviteAnalyticsMetadata.suggestionData) {
        obj2.is_suggested = inviteAnalyticsMetadata.suggestionData.isAffinitySuggestion;
        obj2.row_num = inviteAnalyticsMetadata.suggestionData.rowNum;
        obj2.num_total = inviteAnalyticsMetadata.suggestionData.numTotal;
        obj2.num_affinity_connections = inviteAnalyticsMetadata.suggestionData.numAffinityConnections;
        obj2.is_filtered = inviteAnalyticsMetadata.suggestionData.isFiltered;
      }
      obj2.source = inviteAnalyticsMetadata.source;
    }
    const obj3 = { location: _location, invite_type: tmp28, invite_code: result.baseCode, guild_id: channel1.getGuildId(), channel_id: channel1.id, message_id: messageId, send_type: constants4.DIRECT_MESSAGE, invite_guild_scheduled_event_id: result.guildScheduledEventId, invite_instance_id: inviteInstanceId };
    const merged = Object.assign(obj2);
    const tmp3Result7 = InviteCodeUtils;
    inviteInstanceId = tmp3Result7.getInviteInstanceId(result.baseCode, messageId);
    if (inviteInstanceId == null) {
      inviteInstanceId = null;
    }
    const merged1 = Object.assign(overrideProperties);
    const obj13 = AppAnalyticsUtilsDefault;
    obj13.trackWithMetadata(constants.INVITE_SENT, obj3);
  } else {
    const tmp12 = null != invite && invite.state === constants5.RESOLVED && null != invite.inviter;
    if (tmp12) {
      const obj4 = { invite_inviter_id: invite.inviter.id };
      if (null != invite.target_application) {
        obj4.application_id = invite.target_application.id;
      }
      const obj5 = { location: _location, invite_type: constants3.FRIEND_INVITE, invite_code: result.baseCode, message_id: messageId, send_type: constants4.DIRECT_MESSAGE, invite_guild_scheduled_event_id: result.guildScheduledEventId, invite_instance_id: inviteInstanceId1 };
      const merged2 = Object.assign(obj4);
      const tmp3Result8 = InviteCodeUtils;
      inviteInstanceId1 = tmp3Result8.getInviteInstanceId(result.baseCode, messageId);
      if (inviteInstanceId1 == null) {
        inviteInstanceId1 = null;
      }
      const merged3 = Object.assign(overrideProperties);
      const obj8 = AppAnalyticsUtilsDefault;
      obj8.trackWithMetadata(constants.INVITE_SENT, obj5);
    }
  }
}
let _asyncToGenerator = _asyncToGenerator_mod;
const claimClipMessageNotice = useClipMessageNoticeStore.claimClipMessageNotice;
const ReferencedMessageState = ReferencedMessageStore2.ReferencedMessageState;
const SlowmodeType = SlowmodeStore.SlowmodeType;
const AbortCodes = Constants.AbortCodes;
({ AnalyticEvents: closure_28, Endpoints: closure_29, Permissions, ChannelTypes: closure_30, LoggingInviteTypes: closure_31, SendTypes: closure_32, InviteStates: closure_33, MessageFlags: closure_34, MAX_MESSAGES_FOR_JUMP: closure_35, MessageTypes: closure_36, AllowedMentionTypes: closure_37, HelpdeskArticles: closure_38, MarketingURLs: closure_39, MessageReferenceTypes: closure_40, LOCAL_BOT_ID: closure_41, NON_USER_BOT_DISCRIMINATOR: closure_42, MessageStates: closure_43, ActivityActionTypes: closure_44 } = Constants);
const LinkType = MessageEmbedConstants.LinkType;
const GuildTemplateStates = GuildTemplatesConstants.GuildTemplateStates;
({ FileUploadErrorTypes: closure_47, MessageSendLocation: closure_48 } = MessageConstants);
const MediaPlayerManager = react_native.NativeModules.MediaPlayerManager;
let tmp5 = new LoggerDefault("MessageActionCreators");
const logger = tmp5;
let tmp6 = new LoggerDefault("MessageQueue");
let closure_51 = tmp6;
let c52 = false;
class RemoteFetch {
  constructor() {
    return Object.assign({ completed: false });
  }
  markComplete() {
    this.completed = true;
  }
}
const prototype = RemoteFetch.prototype;
let obj = {
  messageName: "SLOWMODE_RATE_LIMITED",
  messageGetter(rateLimitPerUser) {
    const intl = intl5.intl;
    const obj = { seconds: rateLimitPerUser.rateLimitPerUser };
    return intl.formatToPlainString(intl5.t.IWntYg, obj);
  }
};
let obj2 = {
  messageName: "INVALID_MESSAGE_SEND_NO_MUTUAL_GUILDS",
  messageGetter(rawRecipients) {
    const obj = HelpdeskUtilsDefault;
    const articleURL = obj.getArticleURL(constants7.DM_COULD_NOT_BE_DELIVERED);
    rawRecipients = rawRecipients.rawRecipients;
    if (rawRecipients == null) {
      rawRecipients = [];
    }
    if (rawRecipients.isDM()) {
      if (1 === rawRecipients.length) {
        let formatToPlainStringResult;
        if (rawRecipients.some((bot) => bot.bot)) {
          const intl2 = intl5.intl;
          const obj2 = { helpUrl: articleURL };
          formatToPlainStringResult = intl2.formatToPlainString(intl5.t.SkGL7l, obj2);
        }
        return formatToPlainStringResult;
      }
    }
    const intl = intl5.intl;
    formatToPlainStringResult = intl.formatToPlainString(intl5.t.llTkqr, { helpUrl: articleURL });
  }
};
let obj3 = {
  messageName: "INVALID_MESSAGE_SEND_USER",
  messageGetter() {
    let obj2;
    const intl = intl5.intl;
    const formatToPlainString = intl.formatToPlainString;
    const obj = { helpUrl: obj2.getArticleURL(constants7.DM_COULD_NOT_BE_DELIVERED) };
    const SkGL7l = intl5.t.SkGL7l;
    obj2 = HelpdeskUtilsDefault;
    return formatToPlainString(SkGL7l, obj);
  }
};
let obj4 = {
  messageName: "TOO_MANY_THREADS",
  messageGetter(isForumLikeChannel) {
    if (!isForumLikeChannel.isForumLikeChannel()) {
      let stringResult;
      if (!isForumLikeChannel.isForumPost()) {
        const intl = intl5.intl;
        stringResult = intl.string(intl5.t["5EMPA7"]);
      }
      return stringResult;
    }
    const intl2 = intl5.intl;
    stringResult = intl2.string(intl5.t["/jUd2+"]);
  }
};
let obj5 = {
  messageName: "TOO_MANY_ANNOUNCEMENT_THREADS",
  messageGetter() {
    const intl = intl5.intl;
    return intl.string(intl5.t["aY+lLC"]);
  }
};
let obj6 = {
  messageName: "HARMFUL_LINK_MESSAGE_BLOCKED",
  messageGetter() {
    const intl = intl5.intl;
    const obj = { helpUrl: constants8.HARMFUL_LINKS };
    return intl.formatToPlainString(intl5.t.zSG3Qy, obj);
  }
};
let obj7 = {
  messageName: "HARMFUL_URL_BLOCKED",
  messageGetter() {
    const intl = intl5.intl;
    return intl.string(intl5.t.WxX2Fd);
  }
};
let obj8 = {
  messageName: "BOT_REQUIRES_EMAIL_VERIFICATION",
  messageGetter() {
    const intl = intl5.intl;
    return intl.string(intl5.t.k1Cjqr);
  }
};
let obj9 = {
  messageName: "GUILD_MESSAGE_UPDATE_RATE_LIMIT_EXCEEDED",
  messageGetter() {
    const intl = intl5.intl;
    return intl.string(intl5.t.Z5SUuv);
  }
};
let obj10 = {
  messageName: "BOT_DM_RATE_LIMITED",
  messageGetter() {
    const intl = intl5.intl;
    return intl.string(intl5.t.E8nbNb);
  }
};
let obj11 = {
  messageName: "BOT_DM_SEND_MESSAGE_TEMPORARILY_DISABLED",
  messageGetter() {
    const intl = intl5.intl;
    return intl.string(intl5.t.aRUbah);
  }
};
let obj12 = {
  messageName: "BOT_DM_SEND_MESSAGE_INVALID_FOR_GAME_FRIEND",
  messageGetter() {
    const intl = intl5.intl;
    return intl.string(intl5.t["/meGhR"]);
  }
};
let obj13 = {
  messageName: "BOT_DM_SEND_MESSAGE_INVALID_OFFLINE_PROVISIONAL_ACCOUNT",
  messageGetter() {
    const intl = intl5.intl;
    return intl.string(intl5.t.Oc1Zjw);
  }
};
let obj14 = {
  messageName: "TOTAL_ATTACHMENT_SIZE_TOO_LARGE",
  messageGetter() {
    const intl = intl5.intl;
    const formatToPlainString = intl.formatToPlainString;
    const obj = { maxSizeMb: UploadUtils.MAX_TOTAL_ATTACHMENT_SIZE_MB };
    const DYFPg2 = intl5.t.DYFPg2;
    return formatToPlainString(DYFPg2, obj);
  }
};
let obj15 = {
  messageName: "CLOUD_UPLOAD_NOT_FOUND",
  messageGetter() {
    const intl = intl5.intl;
    return intl.string(intl5.t.bQldfH);
  }
};
let obj16 = {
  messageName: "INVALID_PERMISSIONS",
  messageGetter() {
    const intl = intl5.intl;
    return intl.string(intl5.t.zl4Weq);
  }
};
let closure_55 = { [AbortCodes.SLOWMODE_RATE_LIMITED]: obj, [AbortCodes.INVALID_MESSAGE_SEND_NO_MUTUAL_GUILDS]: obj2, [AbortCodes.INVALID_MESSAGE_SEND_USER]: obj3, [AbortCodes.TOO_MANY_THREADS]: obj4, [AbortCodes.TOO_MANY_ANNOUNCEMENT_THREADS]: obj5, [AbortCodes.HARMFUL_LINK_MESSAGE_BLOCKED]: obj6, [AbortCodes.HARMFUL_URL_BLOCKED]: obj7, [AbortCodes.EMAIL_VERIFICATION_REQUIRED]: obj8, [AbortCodes.GUILD_MESSAGE_UPDATE_RATE_LIMIT_EXCEEDED]: obj9, [AbortCodes.RATE_LIMIT_DM_OPEN]: obj10, [AbortCodes.SEND_MESSAGE_TEMPORARILY_DISABLED]: obj11, [AbortCodes.INVALID_MESSAGE_SEND_GAME_FRIEND_DM]: obj12, [AbortCodes.INVALID_MESSAGE_SEND_PROVISIONAL_ACCOUNT_OFFLINE]: obj13, [AbortCodes.TOTAL_ATTACHMENT_SIZE_TOO_LARGE]: obj14, [AbortCodes.CLOUD_UPLOAD_NOT_FOUND]: obj15, [AbortCodes.INVALID_PERMISSIONS]: obj16 };
let obj17 = {
  receiveMessage(channelId, message) {
    let flag = arg2;
    if (arg2 === undefined) {
      flag = false;
    }
    let obj = arg3;
    if (arg3 === undefined) {
      obj = {};
    }
    const obj2 = DispatcherDefault;
    const obj3 = { type: "MESSAGE_CREATE", channelId, message, optimistic: flag, sendMessageOptions: obj, isPushNotification: false };
    obj2.dispatch(obj3);
  },
  sendBotMessage(id, intl, messageName, nonce) {
    if (null != messageName) {
      const obj2 = { message_author: "Clyde", message_name: messageName };
      const obj = AppAnalyticsUtilsDefault;
      obj.trackWithMetadata(constants.AUTOMATED_MESSAGE_RECEIVED, obj2);
    }
    const receiveMessage = obj17.receiveMessage;
    const obj3 = createMessage;
    const obj4 = { messageId: nonce, channelId: id, content: intl, loggingName: messageName };
    receiveMessage(id, obj3.createBotMessage(obj4));
  },
  sendNitroSystemMessage(channelId, content, nonce) {
    let obj2;
    const obj = { channelId, nonce, type: constants6.NITRO_NOTIFICATION, content, flags: closure_34.EPHEMERAL, author: obj2 };
    const receiveMessage = obj17.receiveMessage;
    obj2 = { id, username: "Nitro Notification", discriminator, avatar: "nitro", bot: true };
    const obj3 = { state: constants9.SENT, channel_id: channelId };
    const merged = Object.assign(createMessageDefault(obj));
    receiveMessage(channelId, obj3, true);
  },
  sendGiftingPromptSystemMessage(channelId, giftingPrompt) {
    let obj2;
    const obj = { channelId, type: constants6.GIFTING_PROMPT, content: "", flags: closure_34.EPHEMERAL, author: obj2, giftingPrompt };
    const receiveMessage = obj17.receiveMessage;
    obj2 = { id, username: "Gifting Prompt", discriminator, avatar: "gifting_prompt", bot: true };
    const obj3 = { state: constants9.SENT };
    const merged = Object.assign(createMessageDefault(obj));
    receiveMessage(channelId, obj3, true);
  },
  sendClydeError(c0, code) {
    let obj3;
    let num = code;
    if (code === undefined) {
      num = 0;
    }
    const channel = ChannelStore.getChannel(c0);
    if (null != channel) {
      if (null != closure_55[num]) {
        obj17.sendBotMessage(c0, closure_55[num].messageGetter(channel), closure_55[num].messageName);
      } else {
        const sendBotMessage = obj17.sendBotMessage;
        const intl = intl5.intl;
        const formatToPlainString = intl.formatToPlainString;
        const obj2 = { helpUrl: obj3.getArticleURL(constants7.DM_COULD_NOT_BE_DELIVERED) };
        const SkGL7l = intl5.t.SkGL7l;
        const _HermesInternal = HermesInternal;
        obj3 = HelpdeskUtilsDefault;
        const formatToPlainStringResult = formatToPlainString(SkGL7l, obj2);
        sendBotMessage(c0, formatToPlainStringResult, "SEND_FAILED (" + num + ")");
      }
    }
  },
  sendExplicitMediaClydeError(c0, attachments, EXPLICIT_MEDIA_ADD_MEDIA_TO_FORUM_POST_BLOCKED) {
    let message;
    let messageName;
    const f92558 = () => {
      let intl;
      const obj = { message: intl.string(require("intl").t.i4AbAS), messageName: "BOT_GUILD_EXPLICIT_CONTENT" };
      intl = require("intl").intl;
      return obj;
    };
    const channel = ChannelStore.getChannel(c0);
    if (null != channel) {
      let obj = { isDM: channel.isDM(), isGDM: channel.isGroupDM() };
      const match = merged5.match;
      merged5;
      const match1 = match(obj);
      const withResult = match1.with({ isDM: true }, () => {
        let intl;
        const obj = { message: intl.string(require("intl").t["mktny/"]), messageName: "BOT_DM_EXPLICIT_CONTENT" };
        intl = require("intl").intl;
        return obj;
      });
      const withResult1 = withResult.with({ isDM: false, isGDM: true }, () => {
        let intl;
        const obj = { message: intl.string(require("intl").t["mktny/"]), messageName: "BOT_GDM_EXPLICIT_CONTENT" };
        intl = require("intl").intl;
        return obj;
      });
      ({ message, messageName } = withResult1.otherwise(f92558));
      withResult1.otherwise(f92558);
      const obj8 = createNonce;
      const nonce = obj8.createNonce();
      obj17.sendBotMessage(c0, message, messageName, nonce);
      const obj3 = { action: ExplicitMediaRedactionUtils.TrackMediaRedactionActionType.EXPLICIT_MEDIA_FALSE_POSITIVE_CLYDE_MESSAGE_SENT, messageId: nonce, channelId: c0, context: EXPLICIT_MEDIA_ADD_MEDIA_TO_FORUM_POST_BLOCKED };
      const trackMediaRedactionAction = ExplicitMediaRedactionUtils.trackMediaRedactionAction;
      ExplicitMediaRedactionUtils;
      const result = trackMediaRedactionAction(obj3);
      const tmp = null != attachments && attachments.length > 0;
      if (tmp) {
        const obj4 = { type: "MESSAGE_EXPLICIT_CONTENT_FP_CREATE", messageId: nonce, channelId: c0, attachments };
        const obj2 = DispatcherDefault;
        obj2.dispatch(obj4);
      }
    }
  },
  truncateMessages(channelId, truncateBottom, truncateTop) {
    const obj = DispatcherDefault;
    const obj2 = { type: "TRUNCATE_MESSAGES", channelId, truncateBottom, truncateTop };
    obj.dispatch(obj2);
  },
  clearChannel(channelId) {
    const obj = DispatcherDefault;
    const obj2 = { type: "CLEAR_MESSAGES", channelId };
    obj.dispatch(obj2);
  },
  jumpToPresent(channelId, limit) {
    obj17.trackJump(channelId, null, "Present");
    const obj2 = { present: true };
    const obj = obj17;
    if (MessageStore.hasPresent(channelId)) {
      const obj3 = { type: "LOAD_MESSAGES_SUCCESS_CACHED", jump: obj2, channelId, limit };
      const obj4 = DispatcherDefault;
      obj4.dispatch(obj3);
    } else {
      const obj5 = { channelId, limit, jump: obj2 };
      const messages = obj.fetchMessages(obj5);
    }
  },
  trackJump(channelId, id, Present, extraProperties) {
    const trackWithMetadata = AppAnalyticsUtilsDefault.trackWithMetadata;
    const JUMP = constants.JUMP;
    const obj = { context: Present, channel_id: channelId, message_id: id };
    AppAnalyticsUtilsDefault;
    const merged = Object.assign(extraProperties);
    trackWithMetadata(JUMP, obj);
  },
  jumpToMessage(arg0) {
    let avoidInitialScroll;
    let channelId;
    let context;
    let extraProperties;
    let flash;
    let isPreload;
    let jumpType;
    let messageId;
    let nitroPrefetchKey;
    let offset;
    let onJumpComplete;
    let returnMessageId;
    let skipLocalFetch;
    ({ channelId, messageId, flash } = arg0);
    if (flash === undefined) {
      flash = false;
    }
    ({ context, extraProperties, offset } = arg0);
    if (extraProperties === undefined) {
      extraProperties = null;
    }
    ({ isPreload, returnMessageId, skipLocalFetch, jumpType, avoidInitialScroll, onJumpComplete, nitroPrefetchKey } = arg0);
    if (typeof context === "string") {
      obj17.trackJump(channelId, messageId, context, extraProperties);
    }
    const tmp = MediaPlayerManager;
    if (MediaPlayerManager != null) {
      const pauseAllMediaPlayers = tmp.pauseAllMediaPlayers;
      if (pauseAllMediaPlayers != null) {
        pauseAllMediaPlayers();
      }
    }
    const obj = { channelId, limit, jump: { messageId, flash, offset, returnMessageId, jumpType, onJumpComplete }, isPreload, skipLocalFetch, avoidInitialScroll, nitroPrefetchKey };
    return obj17.fetchMessages(obj);
  },
  focusMessage(channelId) {
    const obj = { channelId: channelId.channelId, limit, focus: { messageId: channelId.messageId } };
    const messages = obj17.fetchMessages(obj);
  },
  fetchMessage(arg0) {
    let around;
    let require;
    ({ channelId: require, messageId: importDefault } = arg0);
    return (async (arg0, value) => {
      let obj4;
      let obj9;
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
          return { value: "JSON", done: "+95" };
        }
      } else {
        try {
          let v0;
          c3 = 2;
          if (0 === c2) {
            if (arg0 === 1) {
              c3 = 3;
              throw value;
            } else if (arg0 === 2) {
              c3 = 3;
              const obj3 = { value, done: true };
              return obj3;
            } else {
              let closure_1 = tmp;
              v0 = undefined;
              const HTTP = v0(c3[52]).HTTP;
              const request = { url: closure_1_29.MESSAGES(_require), query: obj4, retries: 2, oldFormErrors: true, rejectWithError: obj9.rejectWithMigratedError() };
              const get = HTTP.get;
              obj4 = { limit: 1, around: importDefault };
              obj9 = v0(c3[52]);
              c2 = 1;
              c3 = 1;
              const obj5 = { value: get(request), done: false };
              return obj5;
            }
          } else if (arg0 === 1) {
            c3 = 3;
            throw value;
          } else if (arg0 === 2) {
            c3 = 3;
            const obj6 = { value, done: true };
            return obj6;
          } else {
            v0 = value;
            if (v0.body.length > 0) {
              const obj = v0(c3[53]);
              c3 = 3;
              const obj7 = { value: obj.createMessageRecord(v0.body[0]), done: true };
              return obj7;
            } else {
              c3 = 3;
              return { value: "JSON", done: "+95" };
            }
          }
        } catch (tmp10) {
          c3 = 3;
          throw tmp10;
        }
      }
    })();
  },
  fetchMessages(channelId) {
    let avoidInitialScroll;
    let feature;
    let fetchKey;
    let focus;
    let forICYMI;
    let isPreload;
    let obj4;
    let skipLocalFetch;
    let tmp4Result;
    let truncate;
    channelId = channelId.channelId;
    const before = channelId.before;
    const after = channelId.after;
    limit = channelId.limit;
    let jump = channelId.jump;
    ({ focus, truncate } = channelId);
    ({ forICYMI: claimClipMessageNotice, avoidInitialScroll: GatewayConnectionStore, fetchKey } = channelId);
    const nitroPrefetchKey = channelId.nitroPrefetchKey;
    let c11;
    let merged1;
    ({ isPreload, skipLocalFetch, feature } = channelId);
    const channel = ChannelStore.getChannel(channelId);
    let closure_9 = GatewayConnectionStore.isConnectedOrOverlay();
    const timestamp = Date.now();
    if (null != channel) {
      const tmp3 = constants2;
      if (channel.type === constants2.GUILD_STORE) {
        let flag = false;
        return false;
      }
    }
    const tmp4 = channelId;
    const tmp5 = limit;
    if (channelId !== channelId(limit[54]).FAKE_PLACEHOLDER_PRIVATE_CHANNEL_ID) {
      const _JSON = JSON;
      const _HermesInternal = HermesInternal;
      logger.log("Fetching messages for " + channelId + " between " + after + " and " + before + ". jump=" + JSON.stringify(jump));
      let obj2 = { channelId, before, after, limit, jump, focus, truncate };
      if (!obj17._tryFetchMessagesCached(obj2)) {
        const tmp6 = before;
        let fetchMessages = before(tmp5[55]).fetchMessages;
        fetchMessages.recordStart();
        let tmp8 = before(tmp5[56]);
        let tmp9 = fetchKey;
        const recordChannelFetchStart = tmp8.recordChannelFetchStart;
        if (fetchKey == null) {
          tmp9 = timestamp;
        }
        let tmp11 = channelId;
        let tmp13 = before;
        let result = recordChannelFetchStart(channelId, tmp9, before, after, limit);
        const tmp17 = null == jump && null != focus;
        if (tmp17) {
          let obj = {};
          const merged = Object.assign(focus);
          jump = obj;
        }
        const tmp6Result = tmp6(tmp5[57]);
        const orCreate = tmp6Result.getOrCreate(channelId);
        const start = orCreate.loadStart(jump);
        const tmp6Result3 = tmp6(tmp5[57]);
        tmp6Result3.commit(start);
        const tmp6Result4 = tmp6(tmp5[43]);
        tmp6Result4.dispatch({ type: "LOAD_MESSAGES" });
        let messageId;
        if (jump != null) {
          messageId = jump.messageId;
        }
        c11 = messageId;
        if (null != nitroPrefetchKey) {
          c11 = undefined;
        }
        const self = this;
        if (typeof RemoteFetch === "function") {
          merged1 = Object.assign({ completed: false });
          if (!skipLocalFetch) {
            const self2 = this;
            const fetchLocalMessages = this.fetchLocalMessages;
            if (fetchKey == null) {
              fetchKey = timestamp;
            }
            let tmp27 = channelId;
            const localMessages = fetchLocalMessages(channelId, fetchKey, before, after, limit, merged1);
          }
          let tmp34;
          if (null != nitroPrefetchKey) {
            tmp34 = { prefetchKey: nitroPrefetchKey };
            const obj3 = { prefetchKey: nitroPrefetchKey };
          }
          const HTTP = tmp4(tmp5[52]).HTTP;
          const request = { url: closure_29.MESSAGES(channelId), query: obj4, headers: tmp34, retries: 2, oldFormErrors: true, rejectWithError: tmp4Result.rejectWithMigratedError() };
          const get = HTTP.get;
          obj4 = { before, after, limit, around: messageId, preload: isPreload, feature };
          tmp4Result = tmp4(tmp5[52]);
          const value = get(request);
          return value.then((result) => {
            let body = result;
            const fetchMessages = before(limit[55]).fetchMessages;
            fetchMessages.recordEnd();
            const dispatchMessages = before(limit[55]).dispatchMessages;
            dispatchMessages.measure(() => {
              let tmp21;
              body = body.body;
              let flag = null != c11;
              if (!flag) {
                let tmp8 = body.length === limit;
                if (tmp8) {
                  let tmp9 = tmp3;
                  if (!tmp9) {
                    tmp9 = null == before && null == after;
                  }
                  tmp8 = tmp9;
                }
                flag = tmp8;
              }
              let flag2 = null != tmp6;
              if (!flag2) {
                flag2 = tmp5 && body.length === limit;
                const tmp11 = tmp5 && body.length === limit;
              }
              let flag3 = flag2;
              let tmp13 = flag;
              if (null != c11) {
                const _Math = Math;
                const rounded = Math.floor(limit / 2);
                const items = [c11];
                HermesBuiltin.arraySpread(items, body.map((id) => id.id), 1);
                const found = items.filter((item, index, arr) => arr.indexOf(item) === index);
                const sorted = found.sort(SnowflakeUtilsDefault.compare);
                const index = sorted.indexOf(tmp6);
                if (index < rounded + limit % 2 - 1) {
                  flag = false;
                }
                if (body.length - index < rounded) {
                  flag2 = false;
                }
                flag3 = flag2;
                tmp13 = flag;
                if (flag2) {
                  flag3 = flag2;
                  tmp13 = flag;
                  if (body.length > 0) {
                    flag3 = flag2;
                    tmp13 = flag;
                    if (body[0].id === ReadStateStore.lastMessageId(channelId)) {
                      flag3 = false;
                      tmp13 = flag;
                    }
                  }
                }
              }
              logger.log("Fetched " + body.length + " messages for " + channelId + " isBefore:" + null != before + " isAfter:" + null != after);
              merged1.markComplete();
              const obj = { type: "LOAD_MESSAGES_SUCCESS", channelId, messages: body, isBefore: null != before, isAfter: null != after, before, after, hasMoreBefore: tmp13, hasMoreAfter: flag3, limit, jump, forICYMI: claimClipMessageNotice, isStale: tmp21, truncate, avoidInitialScroll: GatewayConnectionStore, requestStartTime: timestamp };
              tmp21 = !closure_9;
              const dispatch = DispatcherDefault.dispatch;
              DispatcherDefault;
              const tmp16 = channelId;
              const tmp20 = limit;
              if (closure_9) {
                tmp21 = GatewayConnectionStore.lastTimeConnectedChanged() >= timestamp;
              }
              dispatch(obj);
              let tmp27 = fetchKey;
              const recordChannelFetchedNetwork = MessageCacheStatsDefault.recordChannelFetchedNetwork;
              MessageCacheStatsDefault;
              const tmp24 = timestamp;
              if (fetchKey == null) {
                tmp27 = tmp24;
              }
              const result = recordChannelFetchedNetwork(tmp16, tmp27, tmp2, tmp4, tmp20, body);
            });
            return true;
          }, () => {
            logger.log("Failed to fetch messages for " + channelId);
            const obj = DispatcherDefault;
            const obj2 = { type: "LOAD_MESSAGES_FAILURE", channelId, jump };
            obj.dispatch(obj2);
            return false;
          });
        } else {
          throw new TypeError("Trying to call a non-function");
        }
      }
    }
  },
  fetchLocalMessages(channelId, fetchKey, before, after, limit, merged1) {
    let closure_0 = channelId;
    let closure_1 = fetchKey;
    let closure_4 = limit;
    _asyncToGenerator = merged1;
    return (async (arg0, value) => {
      let c3;
      let closure_1;
      if (after === 2) {
        after = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp3 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          const obj5 = { value, done: true };
          return obj5;
        } else {
          return { value: "JSON", done: "+95" };
        }
      } else {
        try {
          let basicChannel;
          let closure_3;
          after = 2;
          if (0 === c2) {
            if (arg0 === 1) {
              after = 3;
              throw value;
            } else if (arg0 === 2) {
              after = 3;
              const obj6 = { value, done: true };
              return obj6;
            } else {
              const v0 = 0;
              basicChannel = undefined;
              before = undefined;
              closure_3 = undefined;
              basicChannel = basicChannel.getBasicChannel(closure_0);
              const obj13 = tmp(after[57]);
              const orCreate = obj13.getOrCreate(closure_0);
              const obj14 = tmp(after[59]);
              const databaseResult = obj14.database();
              let c1 = databaseResult;
              if (null != databaseResult) {
                if (null != basicChannel) {
                  if (null == before) {
                    if (null == closure_3) {
                      if (orCreate.ready) {
                        if (!orCreate.cached) {
                          const obj8 = tmp(after[55]);
                          obj8.addLocalMessages(closure_0, -2);
                        }
                      }
                      c2 = 1;
                      const obj9 = v0(after[60]);
                      after = 1;
                      const obj10 = {
                        value: obj9.tryLoadAsync(async () => {
                                          const obj = fetchKey(c3[61]);
                                          return obj.load(closure_1_1, v0, closure_2_4);
                                        }),
                        done: false
                      };
                      return obj10;
                    }
                  }
                }
              }
              const obj7 = tmp(after[55]);
              obj7.addLocalMessages(closure_0, -1);
            }
          } else if (arg0 === 1) {
            after = 3;
            throw value;
          } else if (arg0 === 2) {
            after = 3;
            const obj11 = { value, done: true };
            return obj11;
          } else {
            before = value;
            if (null != before) {
              const _HermesInternal = HermesInternal;
              logger.log("fetched " + before.messages.length + " messages from local database (channel_id: " + channelId + ", remote_fetch_completed: " + closure_129_5.completed + ")");
              const obj2 = tmp(after[55]);
              obj2.addLocalMessages(channelId, before.messages.length);
              if (!closure_129_5.completed) {
                if (before.messages.length > 0) {
                  const tmp29 = before.messages.length >= closure_129_4 && before.connectionId === GatewayConnectionStore.lastTimeConnectedChanged();
                  closure_3 = tmp29;
                  const obj3 = tmp(after[56]);
                  const result = obj3.recordChannelFetchedLocal(channelId, closure_129_1, closure_129_2, closure_129_3, closure_129_4, before.messages);
                  const obj12 = { type: "LOCAL_MESSAGES_LOADED", guildId: basicChannel.guild_id, channelId, users: before.users, members: before.members, messages: before.messages, stale: !closure_3 };
                  const obj4 = tmp(after[43]);
                  obj4.dispatch(obj12);
                }
              }
            } else {
              let obj = tmp(after[55]);
              obj.addLocalMessages(channelId, -3);
            }
          }
          after = 3;
          return { value: "JSON", done: "+95" };
        } catch (tmp63) {
          after = 3;
          throw tmp63;
        }
      }
    })();
  },
  fetchNewLocalMessages(channelId, arg1) {
    let closure_0 = channelId;
    let closure_1 = arg1;
    return (async (arg0, value) => {
      if (c3 === 2) {
        c3 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp3 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          const obj4 = { value, done: true };
          return obj4;
        } else {
          return { value: "JSON", done: "+95" };
        }
      } else {
        try {
          let basicChannel;
          let orCreate;
          let closure_3;
          let messages;
          c3 = 2;
          if (0 === c2) {
            if (arg0 === 1) {
              c3 = 3;
              throw value;
            } else if (arg0 === 2) {
              c3 = 3;
              const obj5 = { value, done: true };
              return obj5;
            } else {
              const v0 = 0;
              basicChannel = undefined;
              orCreate = undefined;
              closure_3 = undefined;
              id = undefined;
              messages = undefined;
              basicChannel = basicChannel.getBasicChannel(closure_0);
              const obj10 = tmp(c3[59]);
              const databaseResult = obj10.database();
              let c1 = databaseResult;
              if (null != databaseResult) {
                if (null != basicChannel) {
                  const obj2 = tmp(c3[57]);
                  orCreate = obj2.getOrCreate(closure_0);
                  if (!orCreate.hasMoreAfter) {
                    c2 = 1;
                    const obj3 = v0(c3[60]);
                    c3 = 1;
                    const obj6 = {
                      value: obj3.tryLoadAsync(async () => {
                                      const obj = closure_1(c3[61]);
                                      return obj.load(closure_1_1, v0, closure_2_1);
                                    }),
                      done: false
                    };
                    return obj6;
                  }
                }
              }
            }
          } else if (arg0 === 1) {
            c3 = 3;
            throw value;
          } else if (arg0 === 2) {
            c3 = 3;
            let obj = { value, done: true };
            return obj;
          } else {
            closure_3 = value;
            if (null != closure_3) {
              const obj7 = tmp(c3[57]);
              orCreate = obj7.getOrCreate(channelId);
              const lastResult = orCreate.last();
              id = undefined;
              if (lastResult != null) {
                id = lastResult.id;
              }
              if (null == id) {
                messages = closure_3.messages;
              } else {
                const messages1 = closure_3.messages;
                messages = messages1.filter((id) => {
                  const obj = closure_1(dependencyMap[58]);
                  return obj.compare(id.id, closure_1_4) > 0;
                });
              }
              const _HermesInternal = HermesInternal;
              logger.log("Fetched " + closure_3.messages.length + " messages from the cache after foregrounding. " + messages.length + " are new");
              if (0 !== messages.length) {
                const obj9 = { type: "LOCAL_MESSAGES_LOADED", guildId: basicChannel.guild_id, channelId, users: closure_3.users, members: closure_3.members, messages, stale: true };
                const obj8 = tmp(c3[43]);
                obj8.dispatch(obj9);
              }
            }
          }
          c3 = 3;
          return { value: "JSON", done: "+95" };
        } catch (tmp26) {
          c3 = 3;
          throw tmp26;
        }
      }
    })();
  },
  _tryFetchMessagesCached(arg0) {
    let after;
    let before;
    let channelId;
    let focus;
    let jump;
    let truncate;
    ({ channelId, before, after, limit, jump, focus, truncate } = arg0);
    const messages = MessageStore.getMessages(channelId);
    if (!messages.cached) {
      if (messages.ready) {
        let messageId;
        if (jump != null) {
          messageId = jump.messageId;
        }
        if (null == messageId) {
          let messageId1;
          if (focus != null) {
            messageId1 = focus.messageId;
          }
          if (null == messageId1) {
            let flag;
            if (null != before) {
              if (messages.hasBeforeCached(before)) {
                const obj = { type: "LOAD_MESSAGES_SUCCESS_CACHED", channelId, before, limit, truncate };
                const obj4 = DispatcherDefault;
                obj4.dispatch(obj);
                flag = true;
              }
              return flag;
            }
            flag = !(null == after || !messages.hasAfterCached(after));
            null == after || !messages.hasAfterCached(after);
            if (flag) {
              const obj3 = { type: "LOAD_MESSAGES_SUCCESS_CACHED", channelId, after, limit, truncate };
              const obj2 = DispatcherDefault;
              obj2.dispatch(obj3);
              flag = true;
            }
          }
        }
        let messageId2;
        if (jump != null) {
          messageId2 = jump.messageId;
        }
        if (null != messageId2) {
          if (messages.has(jump.messageId, false)) {
            const obj5 = { type: "LOAD_MESSAGES_SUCCESS_CACHED", channelId, jump, limit, truncate };
            const obj15 = DispatcherDefault;
            obj15.dispatch(obj5);
            return true;
          }
        }
        let messageId3;
        if (focus != null) {
          messageId3 = focus.messageId;
        }
        let tmp13 = jump;
        if (null != messageId3) {
          if (messages.has(focus.messageId, false)) {
            const obj6 = { type: "LOAD_MESSAGES_SUCCESS_CACHED", channelId, focus, limit, truncate };
            const obj13 = DispatcherDefault;
            obj13.dispatch(obj6);
            return true;
          } else {
            const obj12 = {};
            const merged = Object.assign(focus);
            tmp13 = obj12;
          }
        }
        let messageId4;
        if (tmp13 != null) {
          messageId4 = tmp13.messageId;
        }
        let num = 0;
        if (null != messageId4) {
          let messageId5;
          const extractTimestamp = SnowflakeUtilsDefault.extractTimestamp;
          SnowflakeUtilsDefault;
          if (tmp13 != null) {
            messageId5 = tmp13.messageId;
          }
          num = extractTimestamp(messageId5);
        }
        const firstResult = messages.first();
        const lastResult = messages.last();
        let flag4 = !messages.hasMoreBefore && null != firstResult;
        if (flag4) {
          const obj7 = SnowflakeUtilsDefault;
          flag4 = obj7.extractTimestamp(firstResult.id) >= num;
        }
        if (!flag4) {
          let tmp26 = !messages.hasMoreAfter && null != lastResult;
          if (tmp26) {
            const obj8 = SnowflakeUtilsDefault;
            tmp26 = obj8.extractTimestamp(lastResult.id) <= num;
          }
          flag4 = tmp26;
        }
        if (!flag4) {
          let tmp29 = null != firstResult && null != lastResult;
          if (tmp29) {
            const obj9 = SnowflakeUtilsDefault;
            tmp29 = obj9.extractTimestamp(firstResult.id) < num;
          }
          if (tmp29) {
            const obj10 = SnowflakeUtilsDefault;
            tmp29 = obj10.extractTimestamp(lastResult.id) > num;
          }
          flag4 = tmp29;
        }
        if (flag4) {
          const obj14 = { type: "LOAD_MESSAGES_SUCCESS_CACHED", channelId, jump: tmp13, limit };
          const obj11 = DispatcherDefault;
          obj11.dispatch(obj14);
          flag4 = true;
        }
        return flag4;
      }
    }
    return false;
  },
  sendMessage(arg0, arg1) {
    let ready;
    let closure_0 = arg0;
    let closure_1 = arg1;
    let flag = arg2;
    if (arg2 === undefined) {
      flag = true;
    }
    let closure_3 = arg3;
    return (async function() {
      let c4;
      let closure_2;
      let obj9;
      let promise;
      let nonce = tmp;
      if (nonce.reaction) {
        return Promise.resolve();
      }
      closure_0 = await nonce(c3[62])(closure_0);
      if (null != closure_0) {
        return obj17.sendMessage(closure_0, closure_130_1, closure_130_2, obj9);
      }
      nonce = obj9.nonce;
      closure_0 = nonce;
      if (nonce == null) {
        const obj = closure_0(c3[50]);
        closure_0 = obj.createNonce();
      }
      nonce = closure_0;
      obj9 = { nonce };
      const merged = Object.assign(obj9);
      const obj3 = nonce(c3[63]);
      const tmp4 = obj3.backgroundify(function _trySend() {
        return closure_2_56._sendMessage(closure_1_0, nonce, closure_1_3);
      }, undefined);
      if (null == obj9.scheduledTimestamp) {
        const result = MessageRoundtripTrackerStore.recordMessageSendAttempt(closure_130_0, nonce, obj9);
      }
      if (ready.isReady(closure_130_0)) {
        promise = tmp4();
      } else {
        const tmp29 = closure_130_2;
        if (tmp29) {
          if (closure_130_0 !== closure_0(c3[54]).FAKE_PLACEHOLDER_PRIVATE_CHANNEL_ID) {
            const _HermesInternal = HermesInternal;
            const infoResult = logger.info("Waiting for channel " + closure_130_0 + " to be ready before sending.");
            const self = this;
            const self2 = this;
            promise = new Promise((arg0, arg1) => {
              closure_0 = arg0;
              closure_1 = arg1;
              ready.whenReady(closure_1_0, () => {
                logger.info("Channel " + closure_0 + " is ready for sending now.");
                const promise = closure_2_2();
                promise.then(closure_0, closure_1);
              });
            });
          }
        }
        promise = tmp4();
      }
      return promise;
    })();
  },
  getSendMessageOptionsForReply(pendingReply) {
    let obj;
    let obj2;
    let tmp2;
    if (null == pendingReply) {
      obj = {};
    } else {
      const channel = pendingReply.channel;
      const guildId = channel.getGuildId();
      obj = { messageReference: obj2, allowedMentions: tmp2, mediaMention: pendingReply.mediaMention };
      tmp2 = undefined;
      obj2 = { guild_id: guildId, channel_id: pendingReply.channel.id, message_id: pendingReply.message.id };
      if (!pendingReply.shouldMention) {
        const _Object = Object;
        tmp2 = { parse: Object.values(errors), replied_user: false };
        const obj3 = { parse: Object.values(errors), replied_user: false };
      }
    }
    return obj;
  },
  getSendMessageOptionsForStickers(stickers) {
    stickers = stickers.stickers;
    if (null != stickers) {
      if (0 !== stickers.length) {
        let obj;
        if (!tmp) {
          obj = { stickerIds: stickers };
        }
        return obj;
      }
    }
    obj = {};
  },
  getSendMessageOptionsForScheduledMessage(scheduledTimestamp) {
    let obj;
    scheduledTimestamp = scheduledTimestamp.scheduledTimestamp;
    if (null == scheduledTimestamp) {
      obj = {};
    } else {
      obj = { scheduledTimestamp };
    }
    return obj;
  },
  getSendMessageOptions(pendingReply) {
    const obj = {};
    const merged = Object.assign(obj17.getSendMessageOptionsForReply(pendingReply.pendingReply));
    const getSendMessageOptionsForStickers = obj17.getSendMessageOptionsForStickers;
    const obj2 = {};
    const merged1 = Object.assign(pendingReply);
    const merged2 = Object.assign(getSendMessageOptionsForStickers(obj2));
    const getSendMessageOptionsForScheduledMessage = obj17.getSendMessageOptionsForScheduledMessage;
    const obj3 = {};
    const merged3 = Object.assign(pendingReply);
    const merged4 = Object.assign(getSendMessageOptionsForScheduledMessage(obj3));
    return obj;
  },
  sendInvite(arg0, arg1, location, inviteAnalyticsMetadata, arg4) {
    const tmp = getInviteURLDefault(arg1);
    let content = tmp;
    if (null != arg4) {
      const _HermesInternal = HermesInternal;
      content = "" + arg4 + "\n" + tmp;
    }
    const obj = { location, inviteAnalyticsMetadata };
    return obj17._sendMessage(arg0, { content, tts: false, validNonShortcutEmojis: [], invalidEmojis: [] }, obj);
  },
  sendActivityBookmark(arg0, content, location, inviteAnalyticsMetadata) {
    const obj = { content, tts: false, validNonShortcutEmojis: [], invalidEmojis: [] };
    const obj2 = { location, inviteAnalyticsMetadata };
    return obj17._sendMessage(arg0, obj, obj2);
  },
  sendStickers(id, items1, result1, arg3) {
    let tmp;
    let tts;
    let str = result1;
    if (result1 === undefined) {
      str = "";
    }
    let flag = arg4;
    if (arg4 === undefined) {
      flag = false;
    }
    if (typeof str === "string") {
      tmp = { content: str, invalidEmojis: [], validNonShortcutEmojis: [], tts: flag };
      const obj = { content: str, invalidEmojis: [], validNonShortcutEmojis: [], tts: flag };
    } else {
      const obj2 = { tts };
      const merged = Object.assign(str);
      tts = str.tts;
      if (tts == null) {
        tts = flag;
      }
      tmp = obj2;
    }
    const _sendMessage = obj17._sendMessage;
    const obj3 = { stickerIds: items1 };
    const merged1 = Object.assign(arg3);
    return _sendMessage(id, tmp, obj3);
  },
  sendGreetMessage(id, stickerId, sendMessageOptionsForReply) {
    let allowedMentions;
    let channelId;
    let items;
    let messageReference;
    let obj2;
    let obj3;
    let obj4;
    _require = id;
    let closure_1 = stickerId;
    let obj = sendMessageOptionsForReply;
    if (sendMessageOptionsForReply === undefined) {
      obj = {};
    }
    ({ messageReference, allowedMentions } = obj);
    const HTTP = require("HTTPUtils").HTTP;
    const request = { url: closure_29.MESSAGES_GREET(id), body: obj2, oldFormErrors: true, failImmediatelyWhenRateLimited: true, rejectWithError: obj4.rejectWithMigratedError(), context: obj3 };
    const post = HTTP.post;
    obj2 = { sticker_ids: items, allowed_mentions: allowedMentions, message_reference: messageReference };
    items = [stickerId];
    obj3 = { location: constants10.GREET };
    obj4 = require("HTTPUtils");
    const postResult = post(request);
    return postResult.then((body) => {
      let items;
      const obj = SentMessageIntentsHandlerDefault;
      obj.donateSentMessage(body.body.content, channelId);
      obj17.receiveMessage(channelId, body.body);
      const obj3 = { type: "STICKER_TRACK_USAGE", stickerIds: items };
      items = [stickerId];
      const obj2 = DispatcherDefault;
      obj2.dispatch(obj3);
      return body;
    }, (messageId) => {
      logger.log("Failed to send greeting");
      if (429 !== messageId.status) {
        obj17.sendClydeError(channelId, messageId.body.code);
      }
      const obj = DispatcherDefault;
      const obj2 = { type: "MESSAGE_SEND_FAILED", messageId: messageId.body.id, channelId };
      obj.dispatch(obj2);
      throw messageId;
    });
  },
  sendPollMessage(id, poll, arg2) {
    let obj = arg2;
    if (arg2 === undefined) {
      obj = {};
    }
    const _sendMessage = obj17._sendMessage;
    const obj2 = { poll, location: constants10.POLL_CREATION };
    const merged = Object.assign(obj);
    return _sendMessage(id, { content: "", tts: false, validNonShortcutEmojis: [], invalidEmojis: [] }, obj2);
  },
  validateMessage(invalidEmojis, currentUser, arg2) {
    if (invalidEmojis.some((animated) => animated.animated)) {
      let stringResult;
      let str;
      const obj = PremiumUtilsDefault;
      if (!obj.canUseAnimatedEmojis(currentUser)) {
        const intl = intl5.intl;
        stringResult = intl.string(intl5.t["V5/GgC"]);
        str = "INVALID_ANIMATED_EMOJI_BODY";
      }
      return { errorMessage: stringResult, errorMessageName: str };
    }
    const intl2 = intl5.intl;
    stringResult = intl2.string(intl5.t["Q87rI/"]);
    str = "INVALID_EXTERNAL_EMOJI_BODY";
  },
  _sendMessage(arg0, nonce, arg2) {
    let messageByReference;
    let closure_0 = arg0;
    let closure_2 = arg2;
    return (async function(arg0, value) {
      let activity;
      let c1;
      let closure_5;
      let closure_6;
      let currentUser;
      let guildId;
      let invalidEmojis;
      let msg;
      let obj11;
      let obj18;
      let publish;
      let tmp127;
      let tmp187;
      let tmp2;
      let tts;
      if (c9 === 2) {
        c9 = 3;
        const str2 = "Generator functions may not be called on executing generators";
        throw new TypeError("Generator functions may not be called on executing generators");
      } else {
        const tmp195 = tmp2;
        let str3 = "Converting channel to a private channel";
        const tmp196 = globalThis;
        const flag2 = true;
        const str4 = "Activity is required unless it is a non-game stream request.";
        let str5 = "";
        let flag3 = false;
        let str6 = "_sendMessage";
        if (tmp3 === 3) {
          if (arg0 === 1) {
            throw value;
          } else if (arg0 === 2) {
            let obj2 = { value, done: true };
            return obj2;
          } else {
            return { value: "JSON", done: "+95" };
          }
        } else {
          let c7;
          let poll;
          try {
            let message_id;
            let channelId;
            let onAttachmentUploadError;
            let scheduledTimestamp;
            let c11;
            let messageId;
            let uploader;
            let obj10;
            let channel;
            let attachments2;
            let closure_20;
            let file;
            let code;
            let reason;
            let responseBody;
            c9 = 2;
            let tmp4 = c8;
            if (0 === c8) {
              if (arg0 === 1) {
                c9 = 3;
                throw value;
              } else if (arg0 === 2) {
                c9 = 3;
                let obj4 = { value, done: true };
                return obj4;
              } else {
                message_id = tmp;
                channelId = undefined;
                c1 = undefined;
                let _location;
                let inviteAnalyticsMetadata;
                let stickerIds;
                let messageReference;
                poll = undefined;
                let contentInventoryEntry;
                let attachmentsToUpload;
                onAttachmentUploadError = undefined;
                scheduledTimestamp = undefined;
                c11 = undefined;
                let closure_12;
                let DEFAULT;
                let closure_14;
                messageId = undefined;
                uploader = undefined;
                obj10 = undefined;
                channel = undefined;
                attachments2 = undefined;
                closure_20 = undefined;
                file = undefined;
                code = undefined;
                reason = undefined;
                responseBody = undefined;
                value = undefined;
                const promise = nonce(publish[62])(channelId);
                if (null != promise) {
                  const infoResult = logger.info("Converting channel to a private channel");
                  c9 = 3;
                  let obj5 = {
                    value: promise.then((result) => {
                                  logger.info("Finished converting channel to a private channel");
                                  return closure_2_56._sendMessage(result, closure_1_1, guildId);
                                }),
                    done: true
                  };
                  return obj5;
                } else {
                  let SEND;
                  const tmp209 = nonce;
                  const content = nonce.content;
                  ({ invalidEmojis, validNonShortcutEmojis: c1, tts } = nonce);
                  const tmp72 = undefined !== tts && tts;
                  const activityAction = guildId.activityAction;
                  _location = guildId.location;
                  inviteAnalyticsMetadata = guildId.inviteAnalyticsMetadata;
                  stickerIds = guildId.stickerIds;
                  let tmp77 = guildId;
                  messageReference = guildId.messageReference;
                  const allowedMentions = guildId.allowedMentions;
                  poll = guildId.poll;
                  const sharedCustomTheme = guildId.sharedCustomTheme;
                  contentInventoryEntry = guildId.contentInventoryEntry;
                  let attachments = guildId.attachments;
                  attachmentsToUpload = guildId.attachmentsToUpload;
                  onAttachmentUploadError = guildId.onAttachmentUploadError;
                  const announcementSendOptions = guildId.announcementSendOptions;
                  const checkpointCardType = guildId.checkpointCardType;
                  const mediaMention = guildId.mediaMention;
                  scheduledTimestamp = guildId.scheduledTimestamp;
                  const flags = guildId.flags;
                  channelId = flags;
                  if (flags == null) {
                    channelId = 0;
                  }
                  const tmp90 = channelId;
                  const tmp94 = activity(nonce(publish[67])(content), 2);
                  const tmp95 = tmp94[1];
                  let addFlagResult = channelId;
                  let tmp97 = content;
                  if (tmp94[0]) {
                    channelId = tmp95;
                    let obj12 = channelId(publish[68]);
                    addFlagResult = obj12.addFlag(tmp90, constants.SUPPRESS_NOTIFICATIONS);
                    tmp97 = tmp95;
                  }
                  channel = channel.getChannel(channelId);
                  let guild_id;
                  const getGuild = GuildStore.getGuild;
                  if (channel != null) {
                    guild_id = channel.guild_id;
                  }
                  const guild = getGuild(guild_id);
                  let obj13 = channelId(publish[69]);
                  let addFlagResult1 = addFlagResult;
                  if (obj13.canSendGuildOfficialMessages(guild, channel, "_sendMessage")) {
                    let obj14 = channelId(publish[68]);
                    addFlagResult1 = obj14.addFlag(addFlagResult, constants.IS_GUILD_OFFICIAL);
                  }
                  c11 = false;
                  const messageReference2 = guildId.messageReference;
                  let type;
                  if (messageReference2 != null) {
                    type = messageReference2.type;
                  }
                  closure_12 = tmp116;
                  if ("" === tmp97) {
                    if (null == activityAction) {
                      if (null == stickerIds) {
                        if (null == poll) {
                          if (null == sharedCustomTheme) {
                            if (null == contentInventoryEntry) {
                              if (type !== constants3.FORWARD) {
                                if (null == attachments) {
                                  if (null == checkpointCardType) {
                                    if (null == tmp209.components) {
                                      if (null != attachmentsToUpload) {
                                        if (attachmentsToUpload.length > 0) {
                                          c11 = true;
                                        }
                                      }
                                      c9 = 3;
                                      let obj7 = { value: Promise.resolve(), done: true };
                                      return obj7;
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
                  if (null != messageReference) {
                    DEFAULT = constants2.REPLY;
                  } else {
                    DEFAULT = constants2.DEFAULT;
                  }
                  nonce = guildId.nonce;
                  if (nonce == null) {
                    let obj16 = channelId(publish[50]);
                    nonce = obj16.createNonce();
                  }
                  closure_14 = nonce;
                  messageId = nonce;
                  let obj9 = { channelId, content: tmp97, tts: tmp72, type: DEFAULT, messageReference, allowedMentions, flags: tmp127, nonce, poll: obj18.createPollServerDataFromCreateRequest(poll), sharedCustomTheme, mediaMention };
                  tmp127 = undefined;
                  const tmp125 = nonce(publish[48]);
                  if (0 !== addFlagResult1) {
                    tmp127 = addFlagResult1;
                  }
                  obj18 = channelId(publish[70]);
                  const tmp125Result = tmp125(obj9);
                  const tmp132 = false !== guildId.eagerDispatch && null == scheduledTimestamp;
                  if (tmp132) {
                    let obj19 = channelId(publish[71]);
                    let result = obj19.updateComboOnMessageSend(channelId, tmp125Result.id);
                    if (null != stickerIds) {
                      const mapped = stickerIds.map((item) => messageId.getStickerById(item));
                      tmp125Result.sticker_items = mapped.filter((item) => null != item);
                    }
                    let tmp139 = guildId;
                    let flag = true;
                    const receiveMessageResult = closure_1_56.receiveMessage(channelId, tmp125Result, true, guildId);
                  }
                  const tmp143 = c52;
                  if (!tmp143) {
                    if (null != invalidEmojis) {
                      if (invalidEmojis.length > 0) {
                        c52 = true;
                        const validateMessageResult = closure_1_56.validateMessage(invalidEmojis, currentUser.getCurrentUser(), channelId);
                        closure_1_56.sendBotMessage(channelId, validateMessageResult.errorMessage, validateMessageResult.errorMessageName);
                      }
                    }
                  }
                  if (null != announcementSendOptions) {
                    SEND = channelId(publish[72]).MessageDataType.SEND_ANNOUNCEMENT;
                  } else {
                    SEND = channelId(publish[72]).MessageDataType.SEND;
                  }
                  obj10 = { type: SEND, message: obj11 };
                  obj11 = { channelId, content: tmp97, nonce, tts: tmp72, message_reference: messageReference, allowed_mentions: allowedMentions, flags: addFlagResult1, analyticsLocation: _location };
                  activity = tmp209.components;
                  if (null != activity) {
                    obj10.message.components = tmp209.components;
                  }
                  if (null != announcementSendOptions) {
                    obj10.message.create_thread = announcementSendOptions.createThread;
                    activity = obj10.message;
                    ({ threadName: activity.title, publish } = announcementSendOptions);
                    let message = obj10.message;
                    if (publish == null) {
                      publish = false;
                    }
                    message.publish = publish;
                  }
                  if (null != activityAction) {
                    activity = nonce(publish[73]);
                    let guild_id1;
                    const getConfig = activity.getConfig;
                    if (channel != null) {
                      guild_id1 = channel.guild_id;
                    }
                    guildId = guild_id1;
                    if (guild_id1 == null) {
                      guildId = "";
                    }
                    let obj15 = { guildId, location: "MessageActionCreators.sendMessage" };
                    if (!getConfig(obj15).enabled) {
                      let activity1;
                      if (activityAction != null) {
                        activity1 = activityAction.activity;
                      }
                      if (null == activity1) {
                        activity = Promise;
                        let _Error = Error;
                        const self = this;
                        const self2 = this;
                        const str = "Activity is required unless it is a non-game stream request.";
                        const error = new Error("Activity is required unless it is a non-game stream request.");
                        c9 = 3;
                        obj17 = { value: reject(error), done: true };
                        return obj17;
                      }
                    }
                    let session_id;
                    if (activityAction != null) {
                      const activity2 = activityAction.activity;
                      activity = activity2 == null;
                      if (!activity) {
                        session_id = activity2.session_id;
                      }
                    }
                    activity = constants4;
                    let sessionId = session_id;
                    if (activityAction.type !== constants4.JOIN_REQUEST) {
                      activity = activity.STREAM_REQUEST;
                      if (activityAction.type !== activity) {
                        sessionId = session_id;
                        if (null == session_id) {
                          activity = sessionId;
                          sessionId = sessionId.getSessionId();
                        }
                      } else {
                        sessionId = session_id;
                      }
                    }
                    if (null != sessionId) {
                      let obj20 = { type: activityAction.type, session_id: sessionId, target_user_id: null };
                      ({ targetUserId: obj33.target_user_id, activity } = activityAction);
                      let party;
                      if (activity != null) {
                        party = activity.party;
                      }
                      const tmp165 = null != party && null != activity.party.id;
                      if (tmp165) {
                        obj20.party_id = activity.party.id;
                      }
                      let application_id;
                      const message2 = obj10.message;
                      if (activity != null) {
                        application_id = activity.application_id;
                      }
                      message2.application_id = application_id;
                      obj10.message.activity = obj20;
                    }
                  }
                  if (null != poll) {
                    obj10.message.poll = poll;
                  }
                  if (null != sharedCustomTheme) {
                    obj10.message.shared_client_theme = sharedCustomTheme;
                  }
                  if (null != stickerIds) {
                    obj10.message.sticker_ids = stickerIds;
                  }
                  let tmp167 = enabled;
                  if (enabled.isEnabled()) {
                    obj10.message.has_poggermode_enabled = true;
                  }
                  if (null != checkpointCardType) {
                    obj10.message.checkpoint_card_type = checkpointCardType;
                  }
                  if (null != contentInventoryEntry) {
                    obj10.message.content_inventory_entry = contentInventoryEntry;
                  }
                  if (null != mediaMention) {
                    obj10.message.media_mention = mediaMention;
                  }
                  const tmp168 = null != attachments && attachments.length > 0;
                  if (tmp168) {
                    obj10.message.attachments = attachments;
                  }
                  if (null != attachmentsToUpload) {
                    if (attachmentsToUpload.length > 0) {
                      c7 = 1;
                      const tmp183 = channelId(publish[74]);
                      let obj21 = { channelId, nonce, items: attachmentsToUpload, pendingUploadId: guildId.pendingUploadId, message: tmp125Result, shouldUploadFailureSendNotification: tmp187 };
                      const doNotNotifyOnError = guildId.doNotNotifyOnError;
                      tmp187 = !doNotNotifyOnError;
                      const uploadMessageAttachments = tmp183.uploadMessageAttachments;
                      c8 = 2;
                      c9 = 1;
                      let obj22 = { value: uploadMessageAttachments(obj21), done: false };
                      return obj22;
                    }
                  }
                }
              }
            } else if (1 === tmp4) {
              c7 = 0;
              closure_20 = poll;
              file = closure_20.file;
              code = closure_20.code;
              reason = closure_20.reason;
              responseBody = closure_20.responseBody;
              let obj23 = { fileItems: file.items, failureCode: code, errorMessage: msg };
              msg = undefined;
              let logMessageSendFailure = channelId(publish[75]).logMessageSendFailure;
              const tmp59 = channelId(publish[75]);
              if (reason != null) {
                msg = reason.msg;
              }
              let result1 = logMessageSendFailure(obj23);
              if (onAttachmentUploadError != null) {
                tmp65(file, code, reason, responseBody);
              }
              c9 = 3;
              let obj24 = { value: undefined, done: true };
              return obj24;
            } else if (2 === tmp4) {
              if (arg0 === 1) {
                c9 = 3;
                throw value;
              } else if (arg0 === 2) {
                c7 = 0;
                c9 = 3;
                let obj26 = { value, done: true };
                return obj26;
              } else {
                channel = value;
                if (null == channel) {
                  c7 = 0;
                  c9 = 3;
                  return { value: "JSON", done: "+95" };
                } else {
                  let tmp203 = channel;
                  attachments2 = channel.attachments;
                  uploader = channel.uploader;
                  const tmp205 = c11;
                  if (tmp205) {
                    c7 = 0;
                    c9 = 3;
                    return { value: "JSON", done: "+95" };
                  }
                  let tmp45 = attachments2;
                  if (null != attachments2) {
                    obj10.message.attachments = attachments2.map((item, index) => {
                      const obj = channelId(inviteAnalyticsMetadata[47]);
                      return obj.getAttachmentPayload(item, index);
                    });
                  }
                  c7 = 0;
                }
              }
            } else if (3 === tmp4) {
              let tmp18 = activity;
              c7 = 0;
              let closure_26 = poll;
              if (null != uploader) {
                let obj6 = nonce(publish[43]);
                let obj27 = { type: "UPLOAD_FAIL", channelId: closure_133_0, file: uploader._file, messageId, noSendFailed: true };
                let tmp26 = closure_133_0;
                const dispatchResult = obj6.dispatch(obj27);
              }
              if (true !== closure_133_2.doNotNotifyOnError) {
                let obj8 = channelId(publish[77]);
                let result2 = obj8.handleScheduleMessageError(closure_26);
              }
              throw closure_26;
            } else if (arg0 === 1) {
              let num4 = 3;
              c9 = 3;
              throw value;
            } else if (arg0 === 2) {
              c7 = 0;
              c9 = 3;
              let obj28 = { value, done: true };
              return obj28;
            } else {
              if (null != uploader) {
                let tmp5 = activity;
                let obj = nonce(publish[43]);
                let obj29 = { type: "UPLOAD_COMPLETE", channelId: closure_133_0, file: uploader._file, aborted: false };
                const dispatchResult1 = obj.dispatch(obj29);
              }
              let tmp12 = activity;
              let obj3 = channelId(publish[77]);
              let result3 = obj3.showScheduleMessageSuccessToast(scheduledTimestamp);
              c7 = 0;
              c9 = 3;
              let obj30 = { value, done: true };
              return obj30;
            }
            if (null != scheduledTimestamp) {
              const tmp174 = activity;
              let tmp175 = message_id;
              c7 = 2;
              let obj25 = channelId(publish[76]);
              let obj31 = { channelId: closure_133_0, scheduledTimestamp, messageSendData: obj10.message };
              c8 = 4;
              c9 = 1;
              let obj32 = { value: obj25.createScheduledMessage(obj31), done: false };
              return obj32;
            } else {
              const self3 = this;
              const self4 = this;
              const promise2 = new Promise((arg0, arg1) => {
                closure_0 = arg0;
                closure_1 = arg1;
                closure_2 = Date.now();
                const length = closure_1(inviteAnalyticsMetadata[72]).length;
                const rounded = Math.floor(10000 * Math.random());
                logger.info("Queueing message to be sent LogId:" + rounded);
                let obj = closure_1(inviteAnalyticsMetadata[72]);
                obj.enqueue(closure_17, (ok) => {
                  let applicationStatus;
                  let closure_129_0;
                  let closure_129_1;
                  let closure_129_2;
                  let closure_129_3;
                  let err;
                  let flag3;
                  let guild_id;
                  let guild_id1;
                  let message1;
                  let num4;
                  let obj22;
                  let obj33;
                  let obj6;
                  let overrideProperties;
                  let status;
                  let str5;
                  let tmp139;
                  let tmp4;
                  let userId;
                  if (ok.ok) {
                    let str3 = closure_2_2;
                    const tmp77 = null != closure_2_2 && str3 !== constants5.CHAT_INPUT && str3 !== constants5.GIF_REPLY && str3 !== constants5.STICKER_REPLY && str3 !== constants5.OVERLAY;
                    if (!tmp77) {
                      let attachments = ok.body.attachments;
                      const fireMessageSendSurvey = closure_0(dependencyMap[78]).fireMessageSendSurvey;
                      closure_0(dependencyMap[78]);
                      if (attachments == null) {
                        attachments = [];
                      }
                      let obj4 = { attachments, validNonShortcutEmojis: emojiUsed, hasGifMetadata: null != c2.gifMetadata, hasClipUpload: flag3, hasStickers: num4 > 0 };
                      flag3 = undefined;
                      const obj14 = closure_2_8;
                      if (closure_2_8 != null) {
                        flag3 = obj14.some((clip) => null != clip.clip);
                      }
                      if (flag3 == null) {
                        flag3 = false;
                      }
                      num4 = undefined;
                      if (stickerIds != null) {
                        num4 = stickerIds.length;
                      }
                      if (num4 == null) {
                        num4 = 0;
                      }
                      let result = fireMessageSendSurvey(obj4);
                    }
                    const obj15 = nonce(dependencyMap[65]);
                    obj15.donateSentMessage(content, channelId);
                    let obj5 = { sendAnalytics: obj6, poll };
                    obj6 = { duration: tmp, queueSize: length };
                    closure_4_56.receiveMessage(channelId, ok.body, true, obj5);
                    const obj18 = nonce(dependencyMap[58]);
                    request = request.getRequest(obj18.cast(channelId));
                    if (null != request) {
                      ({ guildId, userId, applicationStatus } = request);
                      let obj8 = { guildId, channelId, messageId: ok.body.id, joinRequestStatus: applicationStatus, joinRequestUserId: userId };
                      const obj19 = closure_0(dependencyMap[79]);
                      let result1 = obj19.trackMemberApplicationInterviewMessage(obj8);
                    }
                    let result2 = MessageRoundtripTrackerStore.recordMessageSendApiResponse(closure_2_14);
                    if (closure_2_13 === constants3.REPLY) {
                      const id4 = ok.body.id;
                      if (message_id != null) {
                        message_id = message_id.message_id;
                      }
                      pendingReplyActionSource = pendingReplyActionSource.getPendingReplyActionSource(tmp195);
                      if ("message_swipe" === pendingReplyActionSource) {
                        let message = null;
                        if (null != message_id) {
                          message = MessageStore.getMessage(tmp195, message_id);
                        }
                        channel = ChannelStore.getChannel(tmp195);
                        currentUser = authStore.getCurrentUser();
                        let obj10 = { message_id: id4, channel_id: channelId, guild_id, swipe_action: "reply", is_own_message: tmp139 };
                        guild_id = undefined;
                        let track = nonce(dependencyMap[38]).track;
                        const MESSAGE_SWIPE_ACTION_SENT = constants2.MESSAGE_SWIPE_ACTION_SENT;
                        nonce(dependencyMap[38]);
                        if (channel != null) {
                          guild_id = channel.guild_id;
                        }
                        tmp139 = null != currentUser;
                        if (tmp139) {
                          let id1;
                          id = currentUser.id;
                          if (message != null) {
                            id1 = message.author.id;
                          }
                          tmp139 = id === id1;
                        }
                        track(MESSAGE_SWIPE_ACTION_SENT, obj10);
                      } else if ("message_shortcut" === pendingReplyActionSource) {
                        const channel1 = ChannelStore.getChannel(tmp195);
                        let obj11 = { message_id: id4, channel_id: channelId, guild_id: guild_id1, original_message_id: message_id, action: "reply" };
                        guild_id1 = undefined;
                        const track2 = nonce(dependencyMap[38]).track;
                        const MESSAGE_SHORTCUT_ACTION_SENT = constants2.MESSAGE_SHORTCUT_ACTION_SENT;
                        nonce(dependencyMap[38]);
                        if (channel1 != null) {
                          guild_id1 = channel1.guild_id;
                        }
                        let guild_id2;
                        const collectGuildAnalyticsMetadata = closure_0(dependencyMap[34]).collectGuildAnalyticsMetadata;
                        closure_0(dependencyMap[34]);
                        if (channel1 != null) {
                          guild_id2 = channel1.guild_id;
                        }
                        let merged = Object.assign(collectGuildAnalyticsMetadata(guild_id2));
                        const obj21 = closure_0(dependencyMap[34]);
                        let merged1 = Object.assign(obj21.collectChannelAnalyticsMetadata(channel1));
                        track2(MESSAGE_SHORTCUT_ACTION_SENT, obj11);
                      }
                    }
                    const obj13 = { type: "SLOWMODE_RESET_COOLDOWN", slowmodeType: SlowmodeType.SendMessage, channelId };
                    const obj23 = nonce(dependencyMap[43]);
                    obj23.dispatch(obj13);
                    const obj16 = { type: "EMOJI_TRACK_USAGE", emojiUsed };
                    const obj25 = nonce(dependencyMap[43]);
                    obj25.dispatch(obj16);
                    obj17 = { type: "STICKER_TRACK_USAGE", stickerIds };
                    const obj27 = nonce(dependencyMap[43]);
                    obj27.dispatch(obj17);
                    let obj20 = { type: "LOCAL_MESSAGE_CREATE", message: obj22 };
                    obj22 = { channel_id: channelId, author: authStore.getCurrentUser() };
                    const dispatch2 = nonce(dependencyMap[43]).dispatch;
                    nonce(dependencyMap[43]);
                    dispatch2(obj20);
                    const obj24 = { content, channelId, messageId: ok.body.id, location: str5, inviteAnalyticsMetadata };
                    str5 = str3;
                    if (str3 == null) {
                      str5 = "chat_input";
                    }
                    ({ channelId: closure_129_0, messageId: closure_129_1, location: closure_129_2, inviteAnalyticsMetadata: closure_129_3, overrideProperties, content } = obj24);
                    if (overrideProperties === undefined) {
                      overrideProperties = {};
                    }
                    const id6 = id.getId();
                    const arr3 = nonce(dependencyMap[29])(content);
                    const item = arr3.forEach((url) => {
                      let applicationId;
                      let code;
                      let obj8;
                      let type;
                      let type2;
                      ({ type, code } = url);
                      url = url.url;
                      const obj = closure_2_0(length[30]);
                      if (obj.isApplicationCodedLink(type)) {
                        const tmpResult = closure_2_0(length[30]);
                        const applicationCodedLinkData = tmpResult.getApplicationCodedLinkData(type, code, url);
                        if (null != applicationCodedLinkData) {
                          ({ applicationId, type: type2 } = applicationCodedLinkData);
                          if (closure_2_0(length[31]).CodedLinkType.APP_DIRECTORY_PROFILE === type2) {
                            const tmpResult11 = closure_2_0(length[32]);
                            const result = tmpResult11.trackAppDirectoryProfileEmbed(applicationId);
                            const tmpResult12 = closure_2_0(length[33]);
                            const result1 = tmpResult12.trackAppEmbedLinkSent(code, constants2.APP_DISCOVERY, closure_5);
                          } else if (closure_2_0(length[31]).CodedLinkType.APP_DIRECTORY_STOREFRONT === type2) {
                            const tmpResult13 = closure_2_0(length[32]);
                            const result2 = tmpResult13.trackAppDirectoryProfileEmbed(applicationId, "storefront");
                          } else if (closure_2_0(length[31]).CodedLinkType.APP_DIRECTORY_STOREFRONT_SKU === type2) {
                            const tmpResult14 = closure_2_0(length[32]);
                            const result3 = tmpResult14.trackAppDirectoryProfileEmbed(applicationId, "storefront_sku");
                          } else if (closure_2_0(length[31]).CodedLinkType.ACTIVITY_BOOKMARK === type2) {
                            const params = applicationCodedLinkData.params;
                            const ACTIVITY = constants2.ACTIVITY;
                            let referrerId = params.referrerId;
                            const trackAppEmbedLinkSent = closure_2_0(length[33]).trackAppEmbedLinkSent;
                            const tmpResult15 = closure_2_0(length[33]);
                            if (referrerId == null) {
                              referrerId = closure_5;
                            }
                            const result4 = trackAppEmbedLinkSent(applicationId, ACTIVITY, referrerId, params.customId);
                          } else if (closure_2_0(length[31]).CodedLinkType.APP_OAUTH2_LINK === type2) {
                            const tmpResult16 = closure_2_0(length[33]);
                            const result5 = tmpResult16.trackAppEmbedLinkSent(applicationId, constants2.OAUTH, closure_5);
                            const obj3 = { application_id: applicationId };
                            const obj20 = closure_2_1(length[34]);
                            obj20.trackWithMetadata(closure_2_28.APP_OAUTH2_LINK_EMBED_URL_SENT, obj3);
                          }
                        }
                      } else if (closure_2_0(length[31]).CodedLinkType.INVITE === type) {
                        const obj5 = { inviteKey: code, channelId: channel_id, messageId: message_id, location: _location, inviteAnalyticsMetadata, overrideProperties };
                        closure_2_54(obj5);
                      } else if (closure_2_0(length[31]).CodedLinkType.TEMPLATE === type) {
                        guildTemplate = guildTemplate.getGuildTemplate(code);
                        if (null != guildTemplate) {
                          if (guildTemplate.state !== constants3.RESOLVING) {
                            const obj6 = { guild_template_code: code, guild_template_name: null, guild_template_description: null, guild_template_guild_id: null };
                            ({ name: obj12.guild_template_name, description: obj12.guild_template_description, sourceGuildId: obj12.guild_template_guild_id } = guildTemplate);
                            const obj11 = closure_2_1(length[34]);
                            obj11.trackWithMetadata(closure_2_28.GUILD_TEMPLATE_LINK_SENT, obj6);
                          }
                        }
                      } else if (closure_2_0(length[31]).CodedLinkType.BUILD_OVERRIDE !== type) {
                        if (closure_2_0(length[31]).CodedLinkType.EXPERIMENT !== type) {
                          if (closure_2_0(length[31]).CodedLinkType.MANUAL_BUILD_OVERRIDE !== type) {
                            if (closure_2_0(length[31]).CodedLinkType.EVENT !== type) {
                              if (closure_2_0(length[31]).CodedLinkType.CHANNEL_LINK !== type) {
                                if (closure_2_0(length[31]).CodedLinkType.EMBEDDED_ACTIVITY_INVITE === type) {
                                  const tmpResult17 = closure_2_0(length[33]);
                                  const result6 = tmpResult17.trackAppEmbedLinkSent(code, constants2.ACTIVITY_INVITE, closure_5);
                                } else if (closure_2_0(length[31]).CodedLinkType.GUILD_PRODUCT !== type) {
                                  if (closure_2_0(length[31]).CodedLinkType.SERVER_SHOP !== type) {
                                    if (closure_2_0(length[31]).CodedLinkType.SOCIAL_LAYER_STOREFRONT !== type) {
                                      if (closure_2_0(length[31]).CodedLinkType.SOCIAL_LAYER_STOREFRONT_APP !== type) {
                                        if (closure_2_0(length[31]).CodedLinkType.QUESTS_EMBED === type) {
                                          const tmpResult18 = closure_2_0(length[35]);
                                          const adMetadataSealed = tmpResult18.getAdMetadataSealed(tmp(tmp2[36]).QuestContent.QUESTS_EMBED);
                                          const tmpResult19 = closure_2_0(length[35]);
                                          let adTrafficMetadataSealed = tmpResult19.getAdTrafficMetadataSealed(tmp(tmp2[36]).QuestContent.QUESTS_EMBED, code);
                                          let tmp18 = null;
                                          const obj7 = { questId: code, event: closure_2_28.QUEST_LINK_SHARED, properties: obj8, trackGuildAndChannelMetadata: true, sourceQuestContent: closure_2_0(length[36]).QuestContent.QUESTS_EMBED };
                                          const trackQuestEvent = closure_2_0(length[37]).trackQuestEvent;
                                          closure_2_0(length[37]);
                                          if (null != adMetadataSealed) {
                                            tmp18 = adMetadataSealed;
                                          }
                                          obj8 = { metadata_sealed: tmp18, traffic_metadata_sealed: adTrafficMetadataSealed };
                                          if (adTrafficMetadataSealed == null) {
                                            adTrafficMetadataSealed = null;
                                          }
                                          trackQuestEvent(obj7);
                                        } else if (closure_2_0(length[31]).CodedLinkType.GAME_PROFILE === type) {
                                          const obj9 = { game_id: code };
                                          const obj4 = closure_2_1(length[38]);
                                          obj4.track(closure_2_28.GAME_PROFILE_LINK_EMBED_SENT, obj9);
                                        } else if (closure_2_0(length[31]).CodedLinkType.USER_PROFILE === type) {
                                          const obj10 = { linked_user_id: code, channel_id, message_id, location: _location, is_own_profile: code === closure_5 };
                                          const obj2 = closure_2_1(length[34]);
                                          obj2.trackWithMetadata(closure_2_28.USER_PROFILE_LINK_EMBED_SENT, obj10);
                                        } else if (closure_2_0(length[31]).CodedLinkType.COLLECTIBLES_SHOP !== type) {
                                          if (closure_2_0(length[31]).CodedLinkType.GAME_SERVER_SHARE !== type) {
                                            if (closure_2_0(length[31]).CodedLinkType.GAME_ORGANIZATION_INVITE !== type) {
                                              if (closure_2_0(length[31]).CodedLinkType.CONJURE_PROJECT !== type) {
                                                if (closure_2_0(length[31]).CodedLinkType.USER_WISHLIST !== type) {
                                                  const _Error = Error;
                                                  const _HermesInternal = HermesInternal;
                                                  throw Error("Unknown coded link type: " + type);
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
                      }
                    });
                    let str6 = str3;
                    const id2 = ok.body.id;
                    const tmp167 = channelId;
                    if (str3 == null) {
                      str6 = "chat_input";
                    }
                    closure_0 = tmp167;
                    let closure_3 = c2.isGiftLinkSentOnBehalfOfUser;
                    const obj32 = closure_0(dependencyMap[42]);
                    const findGiftCodesResult = obj32.findGiftCodes(content);
                    const item1 = findGiftCodesResult.forEach((gift_code) => {
                      channel = channel.getChannel(closure_0);
                      if (null != channel) {
                        const obj = { location: str6, gift_code, guild_id: channel.getGuildId(), channel_id: null, channel_type: null, message_id: id2, automatic_send };
                        const trackWithMetadata = closure_2_1(length[34]).trackWithMetadata;
                        const GIFT_CODE_SENT = closure_2_28.GIFT_CODE_SENT;
                        closure_2_1(length[34]);
                        ({ id: obj2.channel_id, type: obj2.channel_type } = channel);
                        trackWithMetadata(GIFT_CODE_SENT, obj);
                      }
                    });
                    if (null != c2.gifMetadata) {
                      const gifMetadata = c2.gifMetadata;
                      const id5 = ok.body.id;
                      const tmp203 = channelId;
                      if (str3 == null) {
                        str3 = "chat_input";
                      }
                      const channel2 = ChannelStore.getChannel(tmp203);
                      if (null != channel2) {
                        const obj26 = { location: str3, message_id: id5, gif_provider: null, load_id: null, source_object: null, gif_url: null, gif_id: null };
                        ({ gif_provider: obj39.gif_provider, load_id: obj39.load_id, source_object: obj39.source_object, gif_url: obj39.gif_url, gif_id: obj39.gif_id } = gifMetadata);
                        const track3 = nonce(dependencyMap[38]).track;
                        const MESSAGE_SENT_WITH_GIF = constants2.MESSAGE_SENT_WITH_GIF;
                        nonce(dependencyMap[38]);
                        const obj40 = closure_0(dependencyMap[34]);
                        const merged2 = Object.assign(obj40.collectGuildAnalyticsMetadata(channel2.getGuildId()));
                        const obj41 = closure_0(dependencyMap[34]);
                        const merged3 = Object.assign(obj41.collectChannelAnalyticsMetadata(channel2));
                        track3(MESSAGE_SENT_WITH_GIF, obj26);
                      }
                    }
                    const id3 = ok.body.id;
                    let attachments1 = ok.body.attachments;
                    if (attachments1 == null) {
                      attachments1 = [];
                    }
                    let items = closure_2_8;
                    if (closure_2_8 == null) {
                      items = [];
                    }
                    closure_0 = tmp174;
                    const tmp175 = message_id;
                    if (items.some((clip) => {
                      clip = clip.clip;
                      let clipMethod;
                      if (clip != null) {
                        clipMethod = clip.clipMethod;
                      }
                      return "manual" === clipMethod;
                    })) {
                      claimClipMessageNotice("manual_sent", id3);
                    }
                    const flatMapResult = items.flatMap((clip) => {
                      let items1;
                      clip = clip.clip;
                      if (null != clip) {
                        const items = [clip.id];
                        items1 = items;
                      } else {
                        items1 = [];
                      }
                      return items1;
                    });
                    if (flatMapResult.length > 0) {
                      const obj28 = { type: "CLIPS_POSTED", clipIds: flatMapResult };
                      const obj34 = nonce(dependencyMap[43]);
                      obj34.dispatch(obj28);
                    }
                    if (attachments1.length === items.length) {
                      const channel3 = ChannelStore.getChannel(tmp174);
                      if (null != channel3) {
                        const messageByReference2 = messageByReference.getMessageByReference(tmp175);
                        const item2 = items.forEach((clip, index) => {
                          clip = clip.clip;
                          if (null != clip) {
                            let someResult = closure_4.state === constants.LOADED;
                            if (someResult) {
                              const attachments = closure_4.message.attachments;
                              someResult = attachments.some((clip_remote_id) => clip_remote_id.clip_remote_id === clip.remoteClipId);
                            }
                            const obj = { channel_id, guild_id: channel3.getGuildId(), channel_type: channel3.type, message_id: id3, attachment_id: attachments1[index].id, is_distributed_clip_reply: someResult };
                            const track = closure_2_1(length[38]).track;
                            const CLIP_SHARED = closure_2_28.CLIP_SHARED;
                            closure_2_1(length[38]);
                            const obj2 = closure_2_2(length[44]);
                            const merged = Object.assign(obj2.getClipBaseProperties(clip));
                            const obj3 = closure_2_2(length[44]);
                            const merged1 = Object.assign(obj3.getClipContextProperties());
                            ({ applicationId: obj.application_id, id: obj.clip_uuid, remoteClipId: obj.remote_clip_id } = clip);
                            track(CLIP_SHARED, obj);
                          }
                        });
                      }
                    }
                    if (null != closure_2_16) {
                      const obj29 = { type: "UPLOAD_COMPLETE", channelId, file: closure_2_16._file, aborted: false };
                      const obj36 = nonce(dependencyMap[43]);
                      obj36.dispatch(obj29);
                    }
                    closure_0(ok);
                  } else {
                    let flag;
                    let EXPLICIT_CONTENT;
                    let obj = { hasErr: ok.hasErr, status, code: tmp4, error: err };
                    status = undefined;
                    const tmp2 = log;
                    log = log.log;
                    if (!ok.hasErr) {
                      status = ok.status;
                    }
                    tmp4 = undefined;
                    if (!ok.hasErr) {
                      const body = ok.body;
                      let code;
                      if (body != null) {
                        code = body.code;
                      }
                      tmp4 = code;
                    }
                    err = undefined;
                    if (ok.hasErr) {
                      err = ok.err;
                    }
                    log("Failed to send message", obj);
                    if (ok.hasErr) {
                      flag = false;
                      if ("ABORTED" === ok.err.code) {
                        flag = true;
                      }
                    } else {
                      flag = false;
                      if (ok.status >= 400) {
                        flag = false;
                        if (ok.status < 500) {
                          flag = false;
                          if (ok.body) {
                            if (ok.body.code === constants.SLOWMODE_RATE_LIMITED) {
                              const retry_after = ok.body.retry_after;
                              flag = false;
                              const tmp26 = null != retry_after && retry_after > 0;
                              if (tmp26) {
                                const obj30 = { type: "SLOWMODE_SET_COOLDOWN", channelId, slowmodeType: SlowmodeType.SendMessage, cooldownMs: retry_after * nonce(dependencyMap[80]).Millis.SECOND };
                                const dispatch = nonce(dependencyMap[43]).dispatch;
                                nonce(dependencyMap[43]);
                                dispatch(obj30);
                                flag = false;
                              }
                            } else {
                              const AUTOMOD_ERROR_CODES = closure_0(dependencyMap[81]).AUTOMOD_ERROR_CODES;
                              if (AUTOMOD_ERROR_CODES.has(ok.body.code)) {
                                let obj3 = nonce(dependencyMap[43]);
                                const obj31 = { type: "MESSAGE_SEND_FAILED_AUTOMOD", messageData, errorResponseBody: obj33 };
                                obj33 = { code: ok.body.code, message: ok.body.message };
                                obj3.dispatch(obj31);
                                flag = false;
                              } else if (ok.body.code === constants.POGGERMODE_TEMPORARILY_DISABLED) {
                                let tmp18 = nonce;
                                let obj2 = nonce(dependencyMap[43]);
                                obj2.dispatch({ type: "POGGERMODE_TEMPORARILY_DISABLED" });
                                flag = false;
                              } else if (ok.body.code === constants.EXPLICIT_CONTENT) {
                                EXPLICIT_CONTENT = constants4.EXPLICIT_CONTENT;
                                flag = false;
                              } else {
                                let tmp12 = null != poll || closure_2_12;
                                if (!tmp12) {
                                  tmp12 = null != closure_2_7;
                                }
                                flag = false;
                                if (!tmp12) {
                                  closure_4_56.sendClydeError(channelId, ok.body.code);
                                  flag = false;
                                }
                              }
                            }
                          }
                        }
                      }
                    }
                    if (flag) {
                      if (null != MessageStore.getMessage(channelId, messageId)) {
                        closure_4_56.deleteMessage(channelId, messageId, true);
                      }
                    } else {
                      if (null != closure_2_16) {
                        let obj7 = nonce(dependencyMap[43]);
                        const obj35 = { type: "UPLOAD_FAIL", channelId, file: closure_2_16._file, messageId, reason: EXPLICIT_CONTENT, noSendFailed: true };
                        obj7.dispatch(obj35);
                      }
                      let hasErr = ok.hasErr;
                      if (!hasErr) {
                        hasErr = EXPLICIT_CONTENT !== constants4.EXPLICIT_CONTENT;
                      }
                      if (!hasErr) {
                        const body2 = ok.body;
                        let attachments2;
                        const sendExplicitMediaClydeError = closure_4_56.sendExplicitMediaClydeError;
                        const tmp45 = channelId;
                        if (body2 != null) {
                          attachments2 = body2.attachments;
                        }
                        let result3 = sendExplicitMediaClydeError(tmp45, attachments2, closure_0(dependencyMap[51]).TrackMediaRedactionContext.EXPLICIT_MEDIA_MESSAGE_SEND_BLOCKED);
                      }
                      let obj9 = nonce(dependencyMap[43]);
                      const obj37 = { type: "MESSAGE_SEND_FAILED", messageId, channelId, shouldNotify: !c2.doNotNotifyOnError, reason: EXPLICIT_CONTENT };
                      obj9.dispatch(obj37);
                      let status1;
                      const logMessageSendFailure = closure_0(dependencyMap[75]).logMessageSendFailure;
                      closure_0(dependencyMap[75]);
                      if (!ok.hasErr) {
                        status1 = ok.status;
                      }
                      const obj38 = { failureCode: status1, errorMessage: message1 };
                      message1 = undefined;
                      if (ok.hasErr) {
                        message1 = ok.err.message;
                      }
                      let result4 = logMessageSendFailure(obj38);
                      const obj12 = nonce(dependencyMap[72]);
                      let result5 = obj12.cancelPendingSendRequests(channelId);
                      const item3 = result5.forEach((messageId) => {
                        logger.log("Cancelling pending message", messageId.nonce);
                        const obj = closure_1_1(length[43]);
                        const obj2 = { type: "MESSAGE_SEND_FAILED", messageId: messageId.nonce, channelId: messageId.channelId };
                        obj.dispatch(obj2);
                      });
                    }
                    nonce(ok);
                  }
                }, rounded);
              });
              c9 = 3;
              const obj55 = { value: promise2, done: true };
              return obj55;
            }
          } catch (tmp190) {
            poll = tmp190;
            if (0 === c7) {
              c9 = 3;
              throw tmp190;
            } else if (1 === tmp192) {
              c8 = 1;
            } else {
              c8 = 3;
            }
          }
        }
      }
    })();
  },
  startEditMessage(channelId, messageId, content, source) {
    const obj = DispatcherDefault;
    const obj2 = { type: "MESSAGE_START_EDIT", channelId, messageId, content, source };
    obj.dispatch(obj2);
  },
  startEditMessageRecord(id, flags, source) {
    const obj = FlagUtils;
    if (obj.hasFlag(flags.flags, closure_34.IS_COMPONENTS_V2)) {
      const components = flags.components;
      const found = components.filter((type) => type.type === require("Server").ComponentType.TEXT_DISPLAY);
      if (found.length > 0) {
        const mapped = found.map((content) => content.content);
        const joined = mapped.join("\n");
        const obj3 = { type: "MESSAGE_START_EDIT", channelId: id, messageId: flags.id, content: joined, source };
        const obj5 = DispatcherDefault;
        obj5.dispatch(obj3);
      }
    }
    const obj2 = DispatcherDefault;
    const obj4 = { type: "MESSAGE_START_EDIT", channelId: id, messageId: flags.id, content: flags.content, source };
    obj2.dispatch(obj4);
  },
  updateEditMessage(channelId, textValue, richValue) {
    const obj = DispatcherDefault;
    const obj2 = { type: "MESSAGE_UPDATE_EDIT", channelId, textValue, richValue };
    obj.dispatch(obj2);
  },
  endEditMessage(id, response) {
    const obj = DispatcherDefault;
    const obj2 = { type: "MESSAGE_END_EDIT", channelId: id, response };
    obj.dispatch(obj2);
  },
  editMessage(id, id2, parsed) {
    let closure_0 = id;
    let closure_1 = id2;
    ({ content: importAll, components: dependencyMap } = parsed);
    return (async (arg0, value) => {
      let message;
      function tryTrackEditMessageSwipeSend(message_id, channel_id) {
        let guild_id;
        if ("message_swipe" === editActionSource.getEditActionSource(channel_id)) {
          channel = channel.getChannel(channel_id);
          const obj = { message_id, channel_id, guild_id, swipe_action: "edit", is_own_message: true };
          guild_id = undefined;
          const track = messageId(closure_1_3[38]).track;
          const MESSAGE_SWIPE_ACTION_SENT = constants2.MESSAGE_SWIPE_ACTION_SENT;
          messageId(closure_1_3[38]);
          if (channel != null) {
            guild_id = channel.guild_id;
          }
          track(MESSAGE_SWIPE_ACTION_SENT, obj);
        }
      }
      function getAllowedMentionsForMessageEdit(arg0, arg1) {
        message = closure_1_22.getMessage(arg0, arg1);
        if (null != message) {
          if (message.type === constants4.REPLY) {
            messageByReference = messageByReference.getMessageByReference(message.messageReference);
            if (messageByReference.state === constants.LOADED) {
              const mentions = message.mentions;
              if (!mentions.includes(messageByReference.message.author.id)) {
                const _Object = Object;
                const obj = { parse: Object.values(closure_1_37), replied_user: false };
                return obj;
              }
            }
          }
        }
      }
      function getIsCrosspostedForMessageEdit(arg0, arg1) {
        message = closure_1_22.getMessage(arg0, arg1);
        const hasFlagResult = null != message && message.hasFlag(constants3.CROSSPOSTED);
        return hasFlagResult;
      }
      if (c3 === 2) {
        c3 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else {
        let tmp38 = value;
        if (tmp4 === 3) {
          if (arg0 === 1) {
            throw value;
          } else if (arg0 === 2) {
            let obj3 = { value, done: true };
            return obj3;
          } else {
            return { value: "JSON", done: "+95" };
          }
        } else {
          try {
            let allowed_mentions;
            let isCrossposted;
            let message2;
            let allTextDisplayContent;
            let allTextDisplayContent2;
            let obj7;
            c3 = 2;
            if (0 === c2) {
              if (arg0 === 1) {
                c3 = 3;
                throw value;
              } else if (arg0 === 2) {
                c3 = 3;
                let obj4 = { value, done: true };
                return obj4;
              } else {
                allowed_mentions = undefined;
                isCrossposted = undefined;
                message2 = undefined;
                let closure_3;
                allTextDisplayContent = undefined;
                allTextDisplayContent2 = undefined;
                obj7 = undefined;
                tryTrackEditMessageSwipeSend(isCrossposted, allowed_mentions);
                c2 = 1;
                const obj9 = isCrossposted(c3[83]);
                c3 = 1;
                let obj5 = { value: obj9.unarchiveThreadIfNecessary(allowed_mentions), done: false };
                return obj5;
              }
            } else if (arg0 === 1) {
              c3 = 3;
              throw value;
            } else if (arg0 === 2) {
              c3 = 3;
              let obj6 = { value, done: true };
              return obj6;
            } else {
              allowed_mentions = getAllowedMentionsForMessageEdit(closure_129_0, closure_129_1);
              isCrossposted = getIsCrosspostedForMessageEdit(closure_129_0, closure_129_1);
              message2 = message.getMessage(closure_129_0, closure_129_1);
              closure_3 = false;
              if (null != message2) {
                if (message2.hasFlag(IS_COMPONENTS_V2.IS_COMPONENTS_V2)) {
                  if (null != closure_129_3) {
                    let obj = allowed_mentions(c3[84]);
                    allTextDisplayContent = obj.getAllTextDisplayContent(message2.components);
                    let tmp17 = allowed_mentions;
                    let obj2 = allowed_mentions(c3[84]);
                    allTextDisplayContent2 = obj2.getAllTextDisplayContent(closure_129_3);
                    closure_3 = allTextDisplayContent !== allTextDisplayContent2;
                  }
                }
                closure_3 = message2.content !== closure_129_2;
              }
              obj7 = { channelId: closure_129_0, messageId: closure_129_1, content: closure_129_2, isCrossposted, allowed_mentions, components: closure_129_3 };
              const tmp32 = isCrossposted(c3[72]);
              const obj8 = { type: allowed_mentions(c3[72]).MessageDataType.EDIT, message: obj7 };
              const enqueue = tmp32.enqueue;
              enqueue(obj8, (hasErr) => {
                let obj4;
                let hasItem = !hasErr.hasErr;
                if (hasItem) {
                  const AUTOMOD_ERROR_CODES = channelId(dependencyMap[81]).AUTOMOD_ERROR_CODES;
                  hasItem = AUTOMOD_ERROR_CODES.has(hasErr.body.code);
                }
                if (hasItem) {
                  const obj3 = { type: "MESSAGE_EDIT_FAILED_AUTOMOD", messageData: { type: channelId(dependencyMap[72]).MessageDataType.EDIT, message }, errorResponseBody: obj4 };
                  obj4 = { code: hasErr.body.code, message: hasErr.body.message };
                  const obj2 = messageId(dependencyMap[43]);
                  obj2.dispatch(obj3);
                }
                if (hasItem) {
                  const AccessibilityAnnouncer3 = channelId(dependencyMap[85]).AccessibilityAnnouncer;
                  const announce3 = AccessibilityAnnouncer3.announce;
                  const intl3 = channelId(dependencyMap[45]).intl;
                  announce3(intl3.string(channelId(dependencyMap[45]).t.Hym4ix));
                } else {
                  if (!hasErr.hasErr) {
                    if (hasErr.ok) {
                      const AccessibilityAnnouncer = channelId(dependencyMap[85]).AccessibilityAnnouncer;
                      const announce = AccessibilityAnnouncer.announce;
                      const intl = channelId(dependencyMap[45]).intl;
                      announce(intl.string(channelId(dependencyMap[45]).t["0x1HBD"]));
                      const tmp17 = closure_1_3;
                      if (tmp17) {
                        const obj5 = channelId(dependencyMap[86]);
                        obj5.fireSurveyAction(channelId(dependencyMap[87]).SurveyActionTypes.MESSAGE_EDITED);
                      }
                    }
                  }
                  const AccessibilityAnnouncer2 = channelId(dependencyMap[85]).AccessibilityAnnouncer;
                  const announce2 = AccessibilityAnnouncer2.announce;
                  const intl2 = channelId(dependencyMap[45]).intl;
                  announce2(intl2.string(channelId(dependencyMap[45]).t.Atp7FP));
                }
                let tmp38;
                const obj6 = endEditMessage;
                endEditMessage = endEditMessage.endEditMessage;
                if (!hasErr.hasErr) {
                  tmp38 = hasErr;
                }
                endEditMessage(channelId, tmp38);
                const obj7 = { channelId, messageId };
                obj6.focusMessage(obj7);
              });
              c3 = 3;
              return { value: "JSON", done: "+95" };
            }
          } catch (tmp37) {
            c3 = 3;
            throw tmp37;
          }
        }
      }
    })();
  },
  suppressEmbeds(id, id2) {
    let closure_0 = id;
    let closure_1 = id2;
    return (async (arg0, value) => {
      let closure_0;
      let closure_1;
      let obj6;
      let obj8;
      let obj9;
      if (c3 === 2) {
        c3 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp3 === 3) {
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
          let tmp;
          c3 = 2;
          if (0 === c2) {
            if (arg0 === 1) {
              c3 = 3;
              throw value;
            } else if (arg0 === 2) {
              c3 = 3;
              const obj4 = { value, done: true };
              return obj4;
            } else {
              tmp = undefined;
              c2 = 1;
              const obj2 = tmp4(c3[83]);
              c3 = 1;
              const obj5 = { value: obj2.unarchiveThreadIfNecessary(tmp), done: false };
              return obj5;
            }
          } else if (arg0 === 1) {
            c3 = 3;
            throw value;
          } else if (arg0 === 2) {
            c3 = 3;
            const obj = { value, done: true };
            return obj;
          } else {
            tmp = message.getMessage(closure_129_0, closure_129_1);
            if (null != tmp) {
              const HTTP = tmp(c3[52]).HTTP;
              const request = { url: closure_1_29.MESSAGE(closure_129_0, closure_129_1), body: obj6, oldFormErrors: true, rejectWithError: obj9.rejectWithMigratedError() };
              const patch = HTTP.patch;
              obj6 = { flags: obj8.setFlag(tmp.flags, constants.SUPPRESS_EMBEDS, true) };
              obj8 = tmp(c3[68]);
              obj9 = tmp(c3[52]);
              patch(request);
            }
            c3 = 3;
            return { value: "JSON", done: "+95" };
          }
        } catch (tmp8) {
          c3 = 3;
          throw tmp8;
        }
      }
    })();
  },
  patchMessageGuildOfficial(id, id2, arg2) {
    let closure_0 = id;
    let closure_1 = id2;
    let closure_2 = arg2;
    return (async (arg0, value) => {
      let closure_0;
      let closure_1;
      let obj6;
      let obj8;
      let obj9;
      if (c3 === 2) {
        c3 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp3 === 3) {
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
          let tmp;
          c3 = 2;
          if (0 === c2) {
            if (arg0 === 1) {
              c3 = 3;
              throw value;
            } else if (arg0 === 2) {
              c3 = 3;
              const obj4 = { value, done: true };
              return obj4;
            } else {
              tmp = undefined;
              c2 = 1;
              const obj2 = tmp4(c3[83]);
              c3 = 1;
              const obj5 = { value: obj2.unarchiveThreadIfNecessary(tmp), done: false };
              return obj5;
            }
          } else if (arg0 === 1) {
            c3 = 3;
            throw value;
          } else if (arg0 === 2) {
            c3 = 3;
            const obj = { value, done: true };
            return obj;
          } else {
            tmp = message.getMessage(closure_129_0, closure_129_1);
            if (null != tmp) {
              const HTTP = tmp(c3[52]).HTTP;
              const request = { url: closure_1_29.MESSAGE(closure_129_0, closure_129_1), body: obj6, oldFormErrors: true, rejectWithError: obj9.rejectWithMigratedError() };
              const patch = HTTP.patch;
              obj6 = { flags: obj8.setFlag(tmp.flags, constants.IS_GUILD_OFFICIAL, closure_129_2) };
              obj8 = tmp(c3[68]);
              obj9 = tmp(c3[52]);
              patch(request);
            }
            c3 = 3;
            return { value: "JSON", done: "+95" };
          }
        } catch (tmp8) {
          c3 = 3;
          throw tmp8;
        }
      }
    })();
  },
  patchMessageAttachments(channel_id, id, found) {
    let closure_0 = channel_id;
    let closure_2 = found;
    return (async () => {
      let c2;
      let closure_0;
      let obj7;
      let obj9;
      let v1;
      const obj3 = id(dependencyMap[83]);
      await obj3.unarchiveThreadIfNecessary(tmp3);
      const HTTP = tmp3(dependencyMap[52]).HTTP;
      const request = { url: closure_1_29.MESSAGE(closure_128_0, closure_128_1), body: obj7, oldFormErrors: true, rejectWithError: obj9.rejectWithMigratedError() };
      const patch = HTTP.patch;
      obj7 = { attachments: closure_128_2 };
      obj9 = tmp3(dependencyMap[52]);
      return patch(request);
    })();
  },
  deleteMessage(arg0, arg1) {
    let closure_0 = arg0;
    let closure_1 = arg1;
    let flag = arg2;
    if (arg2 === undefined) {
      flag = false;
    }
    return (async (arg0, value) => {
      let obj7;
      function dispatchDelete() {
        const obj = id(c3[43]);
        const obj2 = { type: "MESSAGE_DELETE", id, channelId, local };
        const dispatchResult = obj.dispatch(obj2);
        dispatchResult.then(f147217);
      }
      const f147217 = () => {
        const AccessibilityAnnouncer = channelId(closure_1_3[85]).AccessibilityAnnouncer;
        const announce = AccessibilityAnnouncer.announce;
        const intl = channelId(closure_1_3[45]).intl;
        announce(intl.string(channelId(closure_1_3[45]).t.RYMs7s));
      };
      if (c3 === 2) {
        c3 = 3;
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
          let channelId;
          c3 = 2;
          if (0 === c2) {
            if (arg0 === 1) {
              c3 = 3;
              throw value;
            } else if (arg0 === 2) {
              c3 = 3;
              const obj4 = { value, done: true };
              return obj4;
            } else {
              id = tmp3;
              channelId = tmp3;
              const tmp4 = flag;
              if (tmp4) {
                dispatchDelete();
              } else {
                let obj2 = id(c3[83]);
                c2 = 1;
                c3 = 1;
                const obj5 = { value: obj2.unarchiveThreadIfNecessary(channelId), done: false };
                return obj5;
              }
            }
          } else if (arg0 === 1) {
            c3 = 3;
            throw value;
          } else if (arg0 === 2) {
            c3 = 3;
            let obj = { value, done: true };
            return obj;
          } else {
            const HTTP = channelId(c3[52]).HTTP;
            const obj6 = { url: closure_1_29.MESSAGE(closure_129_0, closure_129_1), oldFormErrors: true, rejectWithError: obj7.rejectWithMigratedError() };
            const del = HTTP.del;
            obj7 = channelId(c3[52]);
            const delResult = del(obj6);
            const nextPromise = delResult.then(() => {
              const obj = id(c3[43]);
              const obj2 = { type: "MESSAGE_DELETE", id, channelId, local };
              const dispatchResult = obj.dispatch(obj2);
              dispatchResult.then(f147217);
            });
          }
          c3 = 3;
          return { value: "JSON", done: "+95" };
        } catch (tmp9) {
          c3 = 3;
          throw tmp9;
        }
      }
    })();
  },
  dismissAutomatedMessage(message) {
    if (null != message.loggingName) {
      const obj2 = { message_name: message.loggingName, message_author: message.author.username };
      const obj = AppAnalyticsUtilsDefault;
      obj.trackWithMetadata(constants.AUTOMATED_MESSAGE_DISMISSED, obj2);
    }
    const obj3 = PremiumGiftingIntentActionCreators;
    const result = obj3.logGiftIntentMessageDismissed(message.channel_id, message.id);
    this.deleteMessage(message.channel_id, message.id, true);
  },
  revealMessage(id, messageId) {
    const obj = DispatcherDefault;
    const obj2 = { type: "MESSAGE_REVEAL", channelId: id, messageId };
    obj.dispatch(obj2);
  },
  crosspostMessage(id, id2) {
    let closure_0 = id;
    let closure_1 = id2;
    return (async () => {
      let c4;
      let c5;
      let closure_1;
      let formatToPlainStringResult;
      let intl3;
      let intl4;
      let obj9;
      let tmp;
      let body = tmp4;
      const HTTP = body(c3[52]).HTTP;
      const obj4 = { url: closure_1_29.MESSAGE_CROSSPOST(body, tmp), oldFormErrors: true, failImmediatelyWhenRateLimited: true, rejectWithError: obj9.rejectWithMigratedError() };
      const post = HTTP.post;
      obj9 = body(c3[52]);
      await post(obj4);
      tmp = closure_2;
      if (429 === tmp.status) {
        const intl2 = body(c3[45]).intl;
        const formatToPlainString = intl2.formatToPlainString;
        const obj6 = { retryAfter: Math.floor(tmp.body.retry_after / 60) };
        const _Math = Math;
        const v77cuqz = body(c3[45]).t["77cuqz"];
        formatToPlainStringResult = formatToPlainString(v77cuqz, obj6);
      } else {
        const intl = body(c3[45]).intl;
        formatToPlainStringResult = intl.string(body(c3[45]).t.z2gyNF);
      }
      body = formatToPlainStringResult;
      const obj7 = { title: intl3.string(body(c3[45]).t.Vd1hs6), body, confirmText: intl4.string(body(c3[45]).t.BddRzS) };
      const show = tmp(c3[89]).show;
      const tmp27 = tmp(c3[89]);
      intl3 = body(c3[45]).intl;
      intl4 = body(c3[45]).intl;
      show(obj7);
      await "JSON";
      return arg1;
    })();
  },
  trackInvite
};
let result = size.fileFinishedImporting("actions/MessageActionCreators.tsx");

export default obj17;
