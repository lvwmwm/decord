// Module ID: 12019
// Function ID: 12020
// Name: MessageViewTrackingManager
// Dependencies: [1071, 1267, 7861, 1258, 7785, 1460, 1259, 2]

// Module 12019 (MessageViewTrackingManager)
import Constants from "Constants" /* 1071 */;
import GlobalUtils from "GlobalUtils" /* 1258 */;
import AnalyticsUtilsDefault from "AnalyticsUtils" /* 1259 */;
import discord_common_AnalyticsUtils from "discord_common/AnalyticsUtils" /* 1267 */;
import LRUCacheDefault from "LRUCache" /* 1460 */;
import AnalyticsLocationDefault from "AnalyticsLocation" /* 7861 */;
import AutomaticLifecycleManager from "AutomaticLifecycleManager" /* 7785 */;
import size from "module_2" /* 2 */;

let set;

function getAnalyticsConfig(type) {
  let items;
  let items1;
  let obj;
  let obj21;
  let obj23;
  let obj25;
  let obj4;
  let obj8;
  type = type.type;
  if (obj.ANNOUNCEMENT === type) {
    const obj2 = { event: AnalyticEvents.ANNOUNCEMENT_MESSAGE_VIEWED, properties: obj4 };
    obj4 = { message_id: null, channel_id: null, guild_id: null, source_channel_id: null, source_guild_id: null };
    ({ messageId: obj11.message_id, channelId: obj11.channel_id, guildId: obj11.guild_id, sourceChannelId: obj11.source_channel_id, sourceGuildId: obj11.source_guild_id } = type);
    return obj2;
  } else if (obj.APP_EMBED === type) {
    const obj6 = { event: AnalyticEvents.APP_EMBED_VIEWED, properties: obj8 };
    obj8 = { application_id: null, link_type: null, message_id: null, channel_id: null, guild_id: null };
    ({ applicationId: obj9.application_id, linkType: obj9.link_type, messageId: obj9.message_id, channelId: obj9.channel_id, guildId: obj9.guild_id } = type);
    return obj6;
  } else if (obj.OFFICIAL_MESSAGE === type) {
    const obj10 = { event: AnalyticEvents.OFFICIAL_MESSAGE_VIEWED, properties: obj21 };
    obj21 = { message_id: null, channel_id: null, guild_id: null };
    ({ messageId: obj7.message_id, channelId: obj7.channel_id, guildId: obj7.guild_id } = type);
    return obj10;
  } else if (obj.VOICE_INVITE_EMBED === type) {
    const obj22 = { event: discord_common_AnalyticsUtils.ImpressionNames.VOICE_INVITE_EMBED, properties: obj23 };
    ({ inviteCode: obj5.invite_code, inviteGuildId: obj5.invite_guild_id, inviteChannelId: obj5.invite_channel_id, inviteInstanceId: obj5.invite_instance_id, hasActiveStream: obj5.has_active_stream } = type);
    obj23 = { impression_type: discord_common_AnalyticsUtils.ImpressionTypes.VIEW, invite_code: null, invite_guild_id: null, invite_channel_id: null, invite_instance_id: null, has_active_stream: null, location_stack: items };
    items = [AnalyticsLocationDefault.INVITE_EMBED];
    return obj22;
  } else if (obj.GAME_ORGANIZATION_INVITE_EMBED === type) {
    const obj24 = { event: discord_common_AnalyticsUtils.ImpressionNames.GAME_ORGANIZATION_INVITE_EMBED, properties: obj25 };
    ({ guildId: obj3.guild_id, channelId: obj3.channel_id, inviteCode: obj3.invite_code, applicationId: obj3.application_id, gameOrganizationId: obj3.game_organization_id, linkedGuildId: obj3.linked_guild_id, isInviter: obj3.is_inviter, ctaState: obj3.cta_state, characterMode: obj3.character_mode, errorState: obj3.error_state, errorCode: obj3.error_code, statusCode: obj3.status_code } = type);
    obj25 = { impression_type: discord_common_AnalyticsUtils.ImpressionTypes.VIEW, guild_id: null, channel_id: null, invite_code: null, application_id: null, game_organization_id: null, linked_guild_id: null, is_inviter: null, cta_state: null, character_mode: null, error_state: null, error_code: null, status_code: null, location_stack: items1 };
    items1 = [AnalyticsLocationDefault.GAME_ORGANIZATION_INVITE_EMBED];
    return obj24;
  } else {
    obj = GlobalUtils;
    return obj.assertNever(type);
  }
}
function getMessageViewKey(type) {
  if (type.type !== obj.VOICE_INVITE_EMBED) {
    let combined;
    if (type.type !== tmp.GAME_ORGANIZATION_INVITE_EMBED) {
      const _HermesInternal = HermesInternal;
      combined = "" + type.messageId + "-" + type.type;
    }
    return combined;
  }
  combined = "" + type.messageId + "-" + type.inviteCode + "-" + type.type;
}
const AnalyticEvents = Constants.AnalyticEvents;
const MessageViewTrackingType = { ANNOUNCEMENT: "announcement", APP_EMBED: "app_embed", OFFICIAL_MESSAGE: "official_message", VOICE_INVITE_EMBED: "voice_invite_embed", GAME_ORGANIZATION_INVITE_EMBED: "game_organization_invite_embed" };
class MessageViewTrackingManager extends AutomaticLifecycleManager {
  constructor() {
    const applyArgumentsResult = HermesBuiltin.applyArguments(this, new.target);
    applyArgumentsResult.currentlyVisibleMessageTimers = {};
    applyArgumentsResult.viewsInCurrentChannel = new Set();
    new Set();
    applyArgumentsResult.recentViewTimes = new LRUCacheDefault({ max: 500, maxAge: 60000 });
    applyArgumentsResult.batchBuffer = [];
    applyArgumentsResult.batchTimerId = null;
    applyArgumentsResult.actions = {
      CHANNEL_SELECT() {
        return applyArgumentsResult.handleChannelSelect();
      }
    };
    new LRUCacheDefault({ max: 500, maxAge: 60000 });
    return applyArgumentsResult;
  }
  handleMessageBecameVisible(type) {
    const self = this;
    let closure_1 = type;
    if (type.type !== obj.VOICE_INVITE_EMBED) {
      let combined;
      if (type.type !== tmp.GAME_ORGANIZATION_INVITE_EMBED) {
        const _HermesInternal = HermesInternal;
        combined = "" + type.messageId + "-" + type.type;
      }
      if (null == self.currentlyVisibleMessageTimers[combined]) {
        let viewsInCurrentChannel = self.viewsInCurrentChannel;
        if (!viewsInCurrentChannel.has(combined)) {
          let recentViewTimes = self.recentViewTimes;
          const value = recentViewTimes.get(combined);
          if (null == value) {
            const _setTimeout = setTimeout;
            self.currentlyVisibleMessageTimers[combined] = setTimeout(() => {
              delete self.currentlyVisibleMessageTimers[combined];
              const viewsInCurrentChannel = self.viewsInCurrentChannel;
              viewsInCurrentChannel.add(combined);
              const recentViewTimes = self.recentViewTimes;
              const result = recentViewTimes.set(combined, Date.now());
              self.bufferViewTrack(closure_1);
            }, 1000);
          } else {
            const _Date = Date;
          }
        }
      }
    }
    combined = "" + type.messageId + "-" + type.inviteCode + "-" + type.type;
  }
  handleMessageLostVisibility(arg0, arg1, arg2) {
    let combined;
    if (null != arg2) {
      const _HermesInternal2 = HermesInternal;
      combined = "" + arg0 + "-" + arg2 + "-" + arg1;
    } else {
      const _HermesInternal = HermesInternal;
      combined = "" + arg0 + "-" + arg1;
    }
    if (null != this.currentlyVisibleMessageTimers[combined]) {
      const _clearTimeout = clearTimeout;
      clearTimeout(this.currentlyVisibleMessageTimers[combined]);
      delete tmp7.currentlyVisibleMessageTimers[tmp2];
    }
  }
  handleMessageListVisibilityChange(items, ANNOUNCEMENT) {
    const self = this;
    const tmp = items[Symbol.iterator]();
    while (tmp !== undefined) {
      let result = self.handleMessageBecameVisible(tmp2);
      continue;
    }
    const keys = Object.keys(self.currentlyVisibleMessageTimers);
    if (keys.length > 0) {
      const _Set = Set;
      const self2 = this;
      const self3 = this;
      set = new Set(items.map(getMessageViewKey));
      const iter = keys[Symbol.iterator]();
      const nextResult = iter.next();
      while (iter !== undefined) {
        let tmp6 = nextResult;
        let _HermesInternal = HermesInternal;
        let endsWithResult = nextResult.endsWith("-" + ANNOUNCEMENT);
        if (endsWithResult) {
          endsWithResult = !set.has(tmp6);
        }
        if (endsWithResult) {
          let clearTimerResult = self.clearTimer(tmp6);
        }
        continue;
      }
    }
  }
  clearTimer(arg0) {
    if (null != this.currentlyVisibleMessageTimers[arg0]) {
      const _clearTimeout = clearTimeout;
      clearTimeout(this.currentlyVisibleMessageTimers[arg0]);
      delete tmp.currentlyVisibleMessageTimers[tmp2];
    }
  }
  handleChannelSelect() {
    const self = this;
    const values = Object.values(this.currentlyVisibleMessageTimers);
    for (const item10010 of values) {
      let _clearTimeout = clearTimeout;
      let clearTimeoutResult = clearTimeout(item10010);
      continue;
    }
    self.currentlyVisibleMessageTimers = {};
    const viewsInCurrentChannel = self.viewsInCurrentChannel;
    viewsInCurrentChannel.clear();
    self.drainBuffer();
  }
  drainBuffer() {
    const self = this;
    const tmp = this.batchBuffer[Symbol.iterator]();
    while (tmp !== undefined) {
      let tmp4 = getAnalyticsConfig(tmp2);
      let obj = AnalyticsUtilsDefault;
      let trackResult = obj.track(tmp4.event, tmp4.properties);
      continue;
    }
    self.batchBuffer = [];
    if (null != self.batchTimerId) {
      const _clearTimeout = clearTimeout;
      clearTimeout(self.batchTimerId);
      self.batchTimerId = null;
    }
  }
  bufferViewTrack(arg0) {
    const self = this;
    if (this.batchBuffer.length >= 10) {
      self.drainBuffer();
    }
    const batchBuffer = self.batchBuffer;
    batchBuffer.push(arg0);
    if (null == self.batchTimerId) {
      const _setTimeout = setTimeout;
      self.batchTimerId = setTimeout(() => self.drainBuffer(), 2000);
    }
  }
}
const prototype = MessageViewTrackingManager.prototype;
const messageViewTrackingManager = new MessageViewTrackingManager();
let result = size.fileFinishedImporting("modules/messages/MessageViewTrackingManager.tsx");

export default messageViewTrackingManager;
export { MessageViewTrackingType };
