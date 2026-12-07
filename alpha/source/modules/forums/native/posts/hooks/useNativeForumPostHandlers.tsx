// Module ID: 10961
// Function ID: 10962
// Name: useNativeForumPostHandlers
// Dependencies: [19, 5618, 5035, 5128, 1389, 8214, 10962, 1071, 1112, 8389, 38, 5804, 6698, 1382, 9006, 1495, 8838, 1381, 5619, 5620, 8211, 5748, 5773, 10963, 11440, 11439, 2]
// Exports: default

// Module 10961 (useNativeForumPostHandlers)
import _modDef38 from "module_38" /* 38 */;
import ThreadConstants from "ThreadConstants" /* 1112 */;
import PlatformUtils from "PlatformUtils" /* 1381 */;
import HapticUtils from "HapticUtils" /* 5619 */;
import haptics_HapticFeedbackTypesDefault from "haptics/HapticFeedbackTypes" /* 5620 */;
import transitionToChannel from "transitionToChannel" /* 5748 */;
import ChatInputUtils from "ChatInputUtils" /* 5773 */;
import useChannelName from "useChannelName" /* 5804 */;
import utils_ChannelUtils from "utils/ChannelUtils" /* 6698 */;
import Tracking from "Tracking" /* 8211 */;
import MessageReactionsTypes from "MessageReactionsTypes" /* 8389 */;
import openMediaModal from "openMediaModal" /* 8838 */;
import messages_MessagesUtils from "messages/MessagesUtils" /* 11439 */;
import reactions_ReactionUtils from "reactions/ReactionUtils" /* 11440 */;
import react from "react" /* 19 */;
import ActionSheetStore from "ActionSheetStore" /* 5618 */;
import ChannelStore from "ChannelStore" /* 5035 */;
import RelationshipStore from "RelationshipStore" /* 5128 */;
import UserStore from "UserStore" /* 1389 */;
import ForumPostMessagesStore from "ForumPostMessagesStore" /* 8214 */;
import ForumPostRecentMessageStore from "ForumPostRecentMessageStore" /* 10962 */;
import Constants from "Constants" /* 1071 */;
import size_mod from "module_2" /* 2 */;

let containerRef, src;

let closure_12;
let closure_14;
let map1;
let tmp2;
let unpackModuleId;
const showLongPressForumPostActionSheetDefault = tmp2(10963);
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
    NORMAL = threadId(8389).ReactionTypes.NORMAL;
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
    _modDef38(null != channel, "[Forum Post Handlers] Thread cannot be null.");
    let obj = useChannelName;
    const channelName = obj.computeChannelName(channel, UserStore, RelationshipStore, false);
    let obj2 = utils_ChannelUtils;
    const channelIcon = obj2.getChannelIcon(channel);
    const mapped = mediaItems.map((src) => {
      let tmp11;
      let tmp12;
      src = src.src;
      const obj = NORMAL(closure_2_3[13]);
      const toURLSafeResult = obj.toURLSafe(src);
      let animatedMediaUrl = src;
      if (null != toURLSafeResult) {
        const obj2 = callback1(closure_2_3[14]);
        let srcIsAnimated = obj2.isAttachmentPathUrl(toURLSafeResult);
        const tmp4 = callback1;
        if (!srcIsAnimated) {
          const tmp4Result = tmp4(closure_2_3[14]);
          srcIsAnimated = tmp4Result.isExternalProxiedAttachmentUrl(toURLSafeResult);
        }
        const pathname = toURLSafeResult.pathname;
        const getAnimatedMediaUrl = threadId(closure_2_3[15]).getAnimatedMediaUrl;
        const tmp6 = threadId(closure_2_3[15]);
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
  }, items);
  const callback1 = react.useCallback(() => {
    let obj3;
    const obj = PlatformUtils;
    if (obj.isAndroid()) {
      const tmpResult = HapticUtils;
      const result = tmpResult.triggerHapticFeedback(haptics_HapticFeedbackTypesDefault.IMPACT_LIGHT);
    }
    const channel = ChannelStore.getChannel(threadId);
    _modDef38(null != channel, "[Forum Post Handlers] Thread cannot be null.");
    const channel1 = ChannelStore.getChannel(channel.parent_id);
    _modDef38(null != channel1, "[Forum Post Handlers] Parent channel cannot be null.");
    const obj2 = { guildId: channel1.guild_id, channelId: channel1.id, postId: threadId, location: obj3 };
    obj3 = { page: constants.GUILD_CHANNEL, section: map1.FORUM_CHANNEL_POST };
    const tmpResult3 = Tracking;
    const result1 = tmpResult3.trackForumPostClicked(obj2);
    const obj4 = { source: constants.FORUM, navigationReplace: false };
    const tmpResult4 = transitionToChannel;
    tmpResult4.transitionToThread(channel, obj4);
  }, items1);
  const items2 = [callback1, threadId];
  const items3 = [threadId];
  const callback2 = react.useCallback(() => {
    let obj5;
    const channel = ChannelStore.getChannel(threadId);
    _modDef38(null != channel, "[Forum Post Handlers] Thread cannot be null.");
    const channel1 = ChannelStore.getChannel(channel.parent_id);
    _modDef38(null != channel1, "[Forum Post Handlers] Parent channel cannot be null.");
    const messageState = ForumPostRecentMessageStore.getMessageState(threadId);
    const message = messageState.message;
    const tmp = threadId;
    if (messageState.loaded) {
      if (null != message) {
        const obj3 = { guildId: null, channelId: null, postId: tmp, location: obj5 };
        ({ guild_id: obj2.guildId, id: obj2.channelId } = channel1);
        obj5 = { page: constants.GUILD_CHANNEL, section: map1.FORUM_CHANNEL_POST };
        const obj = Tracking;
        const result = obj.trackForumPostClicked(obj3);
        const obj8 = { source: constants.FORUM, navigationReplace: false };
        const obj4 = transitionToChannel;
        const result1 = obj4.transitionToThreadMessage(channel, message.id, obj8);
      }
    }
    callback1();
  }, items2);
  const items4 = [threadId];
  const callback3 = react.useCallback(() => {
    const channel = ChannelStore.getChannel(threadId);
    _modDef38(null != channel, "[Forum Post Handlers] Thread cannot be null.");
    const channel1 = ChannelStore.getChannel(channel.parent_id);
    _modDef38(null != channel1, "[Forum Post Handlers] Parent channel cannot be null.");
    const tmp6 = _modDef38;
    tmp6(channel1.isForumLikeChannel(), "Forum parents must be forum channels");
    let tmp8 = null != ActionSheetStore.getContent();
    if (!tmp8) {
      tmp8 = null == UserStore.getUser(channel.ownerId);
    }
    if (!tmp8) {
      const obj2 = ChatInputUtils;
      obj2.dismissKeyboard();
      showLongPressForumPostActionSheetDefault(channel, channel1);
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
    _modDef38(null != channel, "[Forum Post Handlers] Thread cannot be null.");
    const firstMessage = ForumPostMessagesStore.getMessage(threadId).firstMessage;
    _modDef38(null != firstMessage, "[Forum Post Handlers] Message cannot be null.");
    const tmp = threadId;
    if (disableReactionCreates) {
      if (disableReactionUpdates) {
        const obj3 = { messageId: firstMessage.id, channelId: tmp, reactions: firstMessage.reactions, location: obj4 };
        obj4 = { object: locationAnalyticsObject, objectType: unpackModuleId.CANT_ADD_OR_REMOVE };
        const obj2 = reactions_ReactionUtils;
        obj2.handleViewReactions(obj3);
      }
    }
    const tmp6 = null != reaction && reaction.burst_count > 0;
    const obj = messages_MessagesUtils;
    const result = obj.handleAddOrRemoveReaction(firstMessage.id, channel, reaction, tmp6, reactionLocation);
  }, items4);
  const items6 = [threadId];
  const callback5 = react.useCallback((emoji) => {
    const firstMessage = ForumPostMessagesStore.getMessage(threadId).firstMessage;
    _modDef38(null != firstMessage, "[Forum Post Handlers] Message cannot be null.");
    const obj = reactions_ReactionUtils;
    const obj2 = { messageId: firstMessage.id, channelId: threadId, emoji: emoji.emoji, reactions: firstMessage.reactions };
    obj.handleViewReactions(obj2);
  }, items5);
  const items7 = [threadId, NORMAL];
  const callback6 = react.useCallback(() => {
    const firstMessage = ForumPostMessagesStore.getMessage(threadId).firstMessage;
    _modDef38(null != firstMessage, "[Forum Post Handlers] Message cannot be null.");
    const obj = reactions_ReactionUtils;
    const obj2 = { messageId: firstMessage.id, channelId: threadId, reactions: firstMessage.reactions };
    obj.handleViewReactions(obj2);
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
      _modDef38(null != channel, "[Forum Post Handlers] Thread cannot be null.");
      const firstMessage = ForumPostMessagesStore.getMessage(threadId).firstMessage;
      _modDef38(null != firstMessage, "[Forum Post Handlers] Message cannot be null.");
      const obj = messages_MessagesUtils;
      const result = obj.handleAddOrRemoveReaction(firstMessage.id, channel, null, NORMAL === MessageReactionsTypes.ReactionTypes.BURST);
    }, items7),
    onTapMostRecentMessage: callback2
  };
  return obj;
};
