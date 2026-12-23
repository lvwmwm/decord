// Module ID: 11492
// Function ID: 11493
// Name: useNativeForumPostHandlers
// Dependencies: [19, 5835, 5250, 5340, 1392, 8451, 11493, 1071, 1113, 8630, 6022, 6920, 1384, 9274, 1499, 9103, 1383, 5836, 5837, 8448, 5965, 38, 5991, 11494, 11963, 11962, 2]
// Exports: default

// Module 11492 (useNativeForumPostHandlers)
import _modDef38 from "module_38" /* 38 */;
import ThreadConstants from "ThreadConstants" /* 1113 */;
import PlatformUtils from "PlatformUtils" /* 1383 */;
import HapticUtils from "HapticUtils" /* 5836 */;
import haptics_HapticFeedbackTypesDefault from "haptics/HapticFeedbackTypes" /* 5837 */;
import transitionToChannel from "transitionToChannel" /* 5965 */;
import ChatInputUtils from "ChatInputUtils" /* 5991 */;
import useChannelName from "useChannelName" /* 6022 */;
import utils_ChannelUtils from "utils/ChannelUtils" /* 6920 */;
import Tracking from "Tracking" /* 8448 */;
import MessageReactionsTypes from "MessageReactionsTypes" /* 8630 */;
import openMediaModal from "openMediaModal" /* 9103 */;
import messages_MessagesUtils from "messages/MessagesUtils" /* 11962 */;
import reactions_ReactionUtils from "reactions/ReactionUtils" /* 11963 */;
import react from "react" /* 19 */;
import ActionSheetStore from "ActionSheetStore" /* 5835 */;
import ChannelStore from "ChannelStore" /* 5250 */;
import RelationshipStore from "RelationshipStore" /* 5340 */;
import UserStore from "UserStore" /* 1392 */;
import ForumPostMessagesStore from "ForumPostMessagesStore" /* 8451 */;
import ForumPostRecentMessageStore from "ForumPostRecentMessageStore" /* 11493 */;
import Constants from "Constants" /* 1071 */;
import size_mod from "module_2" /* 2 */;

let containerRef, src;

let closure_12;
let closure_14;
let map1;
let unpackModuleId;
({ AnalyticsObjectTypes: unpackModuleId, AnalyticsPages: closure_12, AnalyticsSections: map1, EMPTY_STRING_SNOWFLAKE_ID: closure_14 } = Constants);
let closure_15 = ThreadConstants.OpenThreadAnalyticsLocations;
let size = size_mod;
let result = size.fileFinishedImporting("modules/forums/native/posts/hooks/useNativeForumPostHandlers.tsx");

export default function useNativeForumPostHandlers(threadId) {
  threadId = threadId.threadId;
  let NORMAL = threadId.reactionType;
  if (NORMAL === undefined) {
    let tmp = threadId;
    let tmp2 = dependencyMap;
    NORMAL = threadId(8630).ReactionTypes.NORMAL;
  }
  const items = [threadId];
  const items1 = [threadId];
  const callback = react.useCallback((containerRef) => {
    let closure_129_0;
    let initialIndex;
    let mediaItems;
    ({ messageId: closure_129_0, mediaItems, initialIndex } = containerRef);
    containerRef = containerRef.containerRef;
    if (initialIndex === undefined) {
      initialIndex = 0;
    }
    const channel = ChannelStore.getChannel(threadId);
    if (null != channel) {
      let obj = useChannelName;
      let tmp4 = UserStore;
      let tmp6 = obj;
      const channelName = obj.computeChannelName(channel, UserStore, RelationshipStore, false);
      let obj2 = utils_ChannelUtils;
      const channelIcon = obj2.getChannelIcon(channel);
      const mapped = mediaItems.map((src) => {
        let tmp11;
        let tmp12;
        src = src.src;
        const obj = NORMAL(closure_2_3[12]);
        const toURLSafeResult = obj.toURLSafe(src);
        let animatedMediaUrl = src;
        if (null != toURLSafeResult) {
          const obj2 = callback1(closure_2_3[13]);
          let srcIsAnimated = obj2.isAttachmentPathUrl(toURLSafeResult);
          const tmp4 = callback1;
          if (!srcIsAnimated) {
            const tmp4Result = tmp4(closure_2_3[13]);
            srcIsAnimated = tmp4Result.isExternalProxiedAttachmentUrl(toURLSafeResult);
          }
          const pathname = toURLSafeResult.pathname;
          const getAnimatedMediaUrl = threadId(closure_2_3[14]).getAnimatedMediaUrl;
          const tmp6 = threadId(closure_2_3[14]);
          if (srcIsAnimated) {
            srcIsAnimated = src.srcIsAnimated;
          }
          animatedMediaUrl = getAnimatedMediaUrl(src, pathname, srcIsAnimated, true);
        }
        size = { uri: animatedMediaUrl, sourceURI: animatedMediaUrl, guildId: channel.guild_id, messageId: tmp12, channelId: tmp11.id, mediaIndex: null, width: null, height: null, accessoryType: null, attachmentId: null };
        tmp12 = closure_1_0;
        tmp11 = channel;
        if (closure_1_0 == null) {
          tmp12 = closure_2_14;
        }
        ({ mediaIndex: obj4.mediaIndex, width: obj4.width, height: obj4.height, type: obj4.accessoryType, attachmentId: obj4.attachmentId } = src);
        return size;
      });
      const obj4 = { initialIndex, initialSources: mapped, channelId: channel.id, contextName: channelName, contextIcon: channelIcon, originViewOrOriginLayout: containerRef.current };
      const obj3 = openMediaModal;
      obj3.openMediaModal(obj4);
    }
  }, items);
  const callback1 = react.useCallback(() => {
    let obj3;
    const channel = ChannelStore.getChannel(threadId);
    const obj = ChannelStore;
    const tmp = threadId;
    if (null != channel) {
      const channel1 = obj.getChannel(channel.parent_id);
      if (null != channel1) {
        const obj8 = PlatformUtils;
        if (obj8.isAndroid()) {
          const tmp11Result = HapticUtils;
          const result = tmp11Result.triggerHapticFeedback(haptics_HapticFeedbackTypesDefault.IMPACT_LIGHT);
        }
        const obj2 = { guildId: null, channelId: null, postId: tmp, location: obj3 };
        ({ guild_id: obj4.guildId, id: obj4.channelId } = channel1);
        obj3 = { page: constants.GUILD_CHANNEL, section: map1.FORUM_CHANNEL_POST };
        const tmp11Result3 = Tracking;
        const result1 = tmp11Result3.trackForumPostClicked(obj2);
        const obj5 = { source: constants.FORUM, navigationReplace: false };
        const tmp11Result4 = transitionToChannel;
        tmp11Result4.transitionToThread(channel, obj5);
      }
    }
  }, items1);
  const items2 = [callback1, threadId];
  const items3 = [threadId];
  const callback2 = react.useCallback(() => {
    let obj6;
    const channel = ChannelStore.getChannel(threadId);
    const obj = ChannelStore;
    if (null != channel) {
      const channel1 = obj.getChannel(channel.parent_id);
      if (null != channel1) {
        const messageState = ForumPostRecentMessageStore.getMessageState(tmp);
        const message = messageState.message;
        if (messageState.loaded) {
          if (null != message) {
            const obj4 = { guildId: null, channelId: null, postId: threadId, location: obj6 };
            ({ guild_id: obj3.guildId, id: obj3.channelId } = channel1);
            obj6 = { page: constants.GUILD_CHANNEL, section: map1.FORUM_CHANNEL_POST };
            const obj2 = Tracking;
            const result = obj2.trackForumPostClicked(obj4);
            const obj9 = { source: constants.FORUM, navigationReplace: false };
            const obj5 = transitionToChannel;
            const result1 = obj5.transitionToThreadMessage(channel, message.id, obj9);
          }
        }
        callback1();
      }
    }
  }, items2);
  const items4 = [threadId];
  const callback3 = react.useCallback(() => {
    const channel = ChannelStore.getChannel(threadId);
    const obj = ChannelStore;
    if (null != channel) {
      const channel1 = obj.getChannel(channel.parent_id);
      if (null != channel1) {
        const tmp8 = _modDef38;
        tmp8(channel1.isForumLikeChannel(), "Forum parents must be forum channels");
        let tmp2 = null != ActionSheetStore.getContent();
        const tmp6 = importDefault;
        if (!tmp2) {
          tmp2 = null == UserStore.getUser(channel.ownerId);
        }
        if (!tmp2) {
          const obj2 = ChatInputUtils;
          obj2.dismissKeyboard();
          tmp6(11494)(channel, channel1);
        }
      }
    }
  }, items3);
  const items5 = [threadId];
  const callback4 = react.useCallback((arg0) => {
    let disableReactionCreates;
    let disableReactionUpdates;
    let locationAnalyticsObject;
    let obj4;
    let reaction;
    let reactionLocation;
    ({ reaction, reactionLocation } = arg0);
    ({ disableReactionCreates, disableReactionUpdates, locationAnalyticsObject } = arg0);
    const channel = ChannelStore.getChannel(threadId);
    if (null != channel) {
      const firstMessage = ForumPostMessagesStore.getMessage(tmp).firstMessage;
      if (null != firstMessage) {
        if (disableReactionCreates) {
          if (disableReactionUpdates) {
            const obj3 = { messageId: firstMessage.id, channelId: threadId, reactions: firstMessage.reactions, location: obj4 };
            obj4 = { object: locationAnalyticsObject, objectType: unpackModuleId.CANT_ADD_OR_REMOVE };
            const obj2 = reactions_ReactionUtils;
            obj2.handleViewReactions(obj3);
          }
        }
        const tmp3 = null != reaction && reaction.burst_count > 0;
        const obj = messages_MessagesUtils;
        const result = obj.handleAddOrRemoveReaction(firstMessage.id, channel, reaction, tmp3, reactionLocation);
      }
    }
  }, items4);
  const items6 = [threadId];
  const callback5 = react.useCallback((emoji) => {
    const firstMessage = ForumPostMessagesStore.getMessage(threadId).firstMessage;
    const tmp = threadId;
    if (null != firstMessage) {
      const obj2 = { messageId: firstMessage.id, channelId: tmp, emoji: emoji.emoji, reactions: firstMessage.reactions };
      const obj = reactions_ReactionUtils;
      obj.handleViewReactions(obj2);
    }
  }, items5);
  const items7 = [threadId, NORMAL];
  const callback6 = react.useCallback(() => {
    const firstMessage = ForumPostMessagesStore.getMessage(threadId).firstMessage;
    const tmp = threadId;
    if (null != firstMessage) {
      const obj2 = { messageId: firstMessage.id, channelId: tmp, reactions: firstMessage.reactions };
      const obj = reactions_ReactionUtils;
      obj.handleViewReactions(obj2);
    }
  }, items6);
  let obj = {
    onTapMedia: callback,
    onTapPost: callback1,
    onLongTapPost: callback3,
    onTapReaction: callback4,
    onLongTapReaction: callback5,
    onTapReactionCount: callback6,
    onTapAddReaction: react.useCallback(() => {
      const channel = ChannelStore.getChannel(threadId);
      const tmp = threadId;
      if (null != channel) {
        const firstMessage = ForumPostMessagesStore.getMessage(tmp).firstMessage;
        if (null != firstMessage) {
          const id = firstMessage.id;
          const obj = messages_MessagesUtils;
          const result = obj.handleAddOrRemoveReaction(id, channel, null, NORMAL === MessageReactionsTypes.ReactionTypes.BURST);
        }
      }
    }, items7),
    onTapMostRecentMessage: callback2
  };
  return obj;
};
