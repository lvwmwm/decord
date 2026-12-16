// Module ID: 12007
// Function ID: 12008
// Name: MessagesRenderer
// Dependencies: [5, 32, 19, 10021, 5223, 5242, 5498, 8492, 1071, 21, 9, 12008, 11616, 11986, 12011, 12014, 8491, 11659, 11966, 6021, 572, 12, 11, 12016, 9815, 11663, 11658, 12018, 6133, 12019, 12020, 12021, 13103, 6629, 1245, 11661, 12359, 13110, 11982, 558, 5932, 5940, 11992, 13111, 12356, 12079, 1382, 1633, 6179, 13112, 2]

// Module 12007 (MessagesRenderer)
import SnowflakeUtilsDefault from "SnowflakeUtils" /* 11 */;
import _modDef12 from "module_12" /* 12 */;
import shallowEqualDefault from "shallowEqual" /* 558 */;
import DispatcherDefault from "Dispatcher" /* 572 */;
import SentryUtilsDefault from "SentryUtils" /* 1245 */;
import PlatformUtils from "PlatformUtils" /* 1382 */;
import GuildMemberStore from "GuildMemberStore" /* 5223 */;
import CodedLink from "CodedLink" /* 5932 */;
import InviteTypeUtils from "InviteTypeUtils" /* 5940 */;
import MessageActionCreatorsDefault from "MessageActionCreators" /* 6133 */;
import QuestTypes from "QuestTypes" /* 6179 */;
import flow_Client from "flow/Client" /* 6629 */;
import RowGeneratorConstants from "RowGeneratorConstants" /* 8492 */;
import QuestActionCreators from "QuestActionCreators" /* 9815 */;
import useChatBottomManagerUIStore from "useChatBottomManagerUIStore" /* 10021 */;
import messages_MessagesUtils from "messages/MessagesUtils" /* 11616 */;
import computeScrollData from "computeScrollData" /* 11658 */;
import NativeChatUtilsDefault from "NativeChatUtils" /* 11659 */;
import ChatChangesetUpdateTracker from "ChatChangesetUpdateTracker" /* 11661 */;
import MessageImpressionAnalyticsHelpers from "MessageImpressionAnalyticsHelpers" /* 11663 */;
import useSocialLayerStorefrontEmbedData from "useSocialLayerStorefrontEmbedData" /* 11992 */;
import openMediaModalOverlayAltTextSheetDefault from "openMediaModalOverlayAltTextSheet" /* 12008 */;
import MessagesHandlers from "MessagesHandlers" /* 12021 */;
import MessageDataSnowflakeUtils from "MessageDataSnowflakeUtils" /* 12079 */;
import NavigationSpanTrackerDefault from "NavigationSpanTracker" /* 12359 */;
import NavigationTTIDefinition from "NavigationTTIDefinition" /* 13110 */;
import MessagesUtilsDefault from "MessagesUtils" /* 13111 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import _slicedToArray_mod from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import PermissionStore from "PermissionStore" /* 5242 */;
import ReadStateStore from "ReadStateStore" /* 5498 */;
import Constants from "Constants" /* 1071 */;
import Fragment from "Fragment" /* 21 */;
import size_mod from "module_2" /* 2 */;

let _undefined, _undefined2, author, c1, c2, closure_19, closure_26, closure_3, constants, firstIgnoredScrollEventTimestampRef, invites, onMediaPlayFinishedAnalytics, onTapShowAltText, playbackSpeedEnabled, set, shouldForceRender, startOrCancelChannelLatestMessagesLoad;

let closure_12;
let closure_14;
let closure_15;
let closure_16;
let closure_17;
let closure_18;
let map1;
let tmp;
let unpackModuleId;
const KeyboardTypes = tmp(1633);
function handleTapShowAltText(description) {
  openMediaModalOverlayAltTextSheetDefault({ description: description.nativeEvent.description });
}
function handleMediaPlayFinishedAnalytics(nativeEvent) {
  nativeEvent = nativeEvent.nativeEvent;
  const obj = messages_MessagesUtils;
  const result = obj.handleMediaPlayFinishedAnalytics(nativeEvent);
}
function isLoadingAtTop(arg0, arg1) {
  const tmp = arg1;
  if (tmp) {
    const iter = arg0[Symbol.iterator]();
    const nextResult = iter.next();
    while (iter !== undefined) {
      if (nextResult.changeType === Changeset.INSERT) {
        let tmp9 = nextResult.index <= 1;
        iter.return();
        return tmp9;
      }
    }
    return false;
  } else {
    return false;
  }
}
let _slicedToArray = _slicedToArray_mod;
let closure_6 = useChatBottomManagerUIStore.updateShouldShowJumpToPresentButton;
let closure_7 = GuildMemberStore.getUserCommunicationDisabledVersion;
const Changeset = RowGeneratorConstants.Changeset;
({ ActivityActionTypes: unpackModuleId, MAX_MESSAGES_PER_CHANNEL: closure_12, MessageFlags: map1, MessageTypes: closure_14, Permissions: closure_15 } = Constants);
({ jsx: closure_16, Fragment: closure_17, jsxs: closure_18 } = Fragment);
class MessagesRenderer {
  constructor(ref) {
    let _undefined3;
    let _undefined4;
    let _undefined5;
    let c16;
    let c19;
    let c20;
    let c21;
    let c22;
    let c23;
    let c24;
    let c25;
    let c26;
    let c28;
    let c3;
    let c36;
    let c37;
    let c4;
    let channelLatestMessageLoadingStatsManager;
    let first2;
    let handleScrollPosition;
    let hasJumpedToOriginalPost;
    let items5;
    let loadMoreAfter;
    let loadMoreBefore;
    let scrollToTopMessage;
    let updateNativeRows;
    const f103506 = (id) => id.id;
    ref = ref.ref;
    const merged = Object.assign(ref, Object.assign({ ref: 0 }));
    let chatManager;
    c3 = undefined;
    _slicedToArray = undefined;
    first2 = undefined;
    closure_6 = undefined;
    c16 = undefined;
    onTapShowAltText = undefined;
    onMediaPlayFinishedAnalytics = undefined;
    isLoadingAtTop = undefined;
    c22 = undefined;
    c23 = undefined;
    c24 = undefined;
    c25 = undefined;
    c26 = undefined;
    updateNativeRows = undefined;
    c28 = undefined;
    let closure_29;
    let ref7;
    c36 = undefined;
    c37 = undefined;
    ref = undefined;
    function handleVisibleMessagesChange(arg0) {
      let firstVisibleMessagePercentVisible;
      let firstVisibleMessageRowIndex;
      let lastVisibleMessagePercentVisible;
      let lastVisibleMessageRowIndex;
      let source;
      ({ firstVisibleMessageRowIndex, lastVisibleMessageRowIndex } = arg0);
      ({ firstVisibleMessagePercentVisible, lastVisibleMessagePercentVisible, source } = arg0);
      closure_29(firstVisibleMessageRowIndex, lastVisibleMessageRowIndex);
      const obj = messages_MessagesUtils;
      const obj2 = { firstVisibleMessageRowIndex, lastVisibleMessageRowIndex, firstVisibleMessagePercentVisible, lastVisibleMessagePercentVisible, chatManager, channelId: merged.channelId };
      const visibleMessages = obj.getVisibleMessages(obj2);
      if (visibleMessages.length > 0) {
        const obj3 = { visibleMessages, source };
        const tmp2Result = QuestActionCreators;
        const result = tmp2Result.questsVisibleMobileMessagesChanged(obj3);
        const tmp2Result6 = MessageImpressionAnalyticsHelpers;
        const result1 = tmp2Result6.handleAnnouncementMessageViewTracking(visibleMessages, tmp4.shouldTrackAnnouncementMessageViews, tmp4.guildId, tmp4.channel);
        const tmp2Result7 = MessageImpressionAnalyticsHelpers;
        const result2 = tmp2Result7.handleOfficialMessageViewTracking(visibleMessages, tmp4.shouldTrackOfficialMessageViews, tmp4.guildId, tmp4.channel);
        const tmp2Result8 = MessageImpressionAnalyticsHelpers;
        const result3 = tmp2Result8.handleRichPresenceInviteEmbedViewTracking(visibleMessages, tmp4.shouldTrackRichPresenceInviteEmbedViews, tmp4.guildId, tmp4.channel);
        const tmp2Result9 = MessageImpressionAnalyticsHelpers;
        const result4 = tmp2Result9.handleVoiceInviteEmbedViewTracking(visibleMessages, tmp4.shouldTrackVoiceInviteEmbedViews, tmp4.guildId, tmp4.channel);
        const tmp2Result10 = MessageImpressionAnalyticsHelpers;
        const result5 = tmp2Result10.handleGameOrganizationInviteEmbedViewTracking(visibleMessages, tmp4.guildId, tmp4.channel);
      }
    }
    function findMessageIndex(handleVisibleMessagesChange) {
      if (null != handleVisibleMessagesChange) {
        const obj = computeScrollData;
        return obj.findMessageRowIndex(first.getPreviousRows(), handleVisibleMessagesChange);
      }
    }
    let current = function _handleTapNavBar() {
      let obj = _asyncToGenerator(async (arg0, value) => {
        let channel;
        let obj6;
        let useReducedMotion;
        let v1;
        if (c2 === 2) {
          c2 = 3;
          throw new TypeError("Generator functions may not be called on executing generators");
        } else if (tmp3 === 3) {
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
            c2 = 2;
            if (0 === c1) {
              if (arg0 === 1) {
                c2 = 3;
                throw value;
              } else if (arg0 === 2) {
                c2 = 3;
                const obj4 = { value, done: true };
                return obj4;
              } else {
                let closure_0 = tmp;
                useReducedMotion = undefined;
                ({ channel, useReducedMotion } = merged);
                if (channel.isForumPost()) {
                  if (!ref2.current) {
                    const obj2 = c1(c2[22]);
                    if (null == callback2(obj2.castChannelIdAsMessageId(channel.id))) {
                      const obj5 = { channelId: channel.id, jump: obj6, limit };
                      obj6 = { messageId: channel.id, flash: false };
                      const tmp10Result = c1(c2[28]);
                      c1 = 1;
                      c2 = 1;
                      const obj7 = { value: tmp10Result.fetchMessages(obj5), done: false };
                      return obj7;
                    } else {
                      const tmp10Result3 = c1(c2[22]);
                      const tmp24 = findMessageIndex(tmp10Result3.castChannelIdAsMessageId(channel.id));
                      if (null == tmp24) {
                        c2 = 3;
                        return { value: "IconComponent", done: "IconComponent" };
                      } else {
                        const obj8 = { animated: !useReducedMotion };
                        const tmp10Result4 = c1(c2[17]);
                        tmp10Result4.scrollTo(ref.current, tmp24, obj8);
                        const _setTimeout2 = setTimeout;
                        const timerId = setTimeout(() => closure_2_26(!closure_1_0), 10 * tmp24);
                      }
                    }
                  }
                }
              }
            } else if (arg0 === 1) {
              c2 = 3;
              throw value;
            } else if (arg0 === 2) {
              c2 = 3;
              const obj = { value, done: true };
              return obj;
            } else {
              const _setTimeout = setTimeout;
              const timerId1 = setTimeout(() => closure_2_26(!closure_1_0), 50);
            }
            c2 = 3;
            return { value: "IconComponent", done: "IconComponent" };
          } catch (tmp18) {
            c2 = 3;
            throw tmp18;
          }
        }
      });
      return obj(...arguments);
    };
    function scrollToBottom() {
      let flag = arg0;
      if (arg0 === undefined) {
        flag = true;
      }
      const obj = { eventTimestamp: Date.now(), isAtBottom: true };
      _undefined3(obj);
      scrollToBottom = NativeChatUtilsDefault.scrollToBottom;
      current = ref6.current;
      NativeChatUtilsDefault;
      if (flag) {
        flag = !merged.useReducedMotion;
      }
      scrollToBottom(current, flag);
    }
    function jumpToPresent() {
      let channel;
      let messages;
      ({ messages, channel } = merged);
      if (null == messages.jumpReturnTargetId) {
        if (!messages.loadingMore) {
          if (messages.hasMoreAfter) {
            const obj2 = { channelId: channel.id, limit, jump: { present: true } };
            const obj5 = MessageActionCreatorsDefault;
            const messages1 = obj5.fetchMessages(obj2);
          } else {
            const _Date = Date;
            const obj3 = { eventTimestamp: Date.now(), isAtBottom: true };
            _undefined3(obj3);
            const obj4 = NativeChatUtilsDefault;
            obj4.scrollToBottom(ref6.current, !tmp.useReducedMotion);
          }
        }
      } else {
        const obj6 = { channelId: channel.id, messageId: messages.jumpReturnTargetId, flash: true };
        const obj = MessageActionCreatorsDefault;
        obj.jumpToMessage(obj6);
      }
    }
    function scrollToNewMessages() {
      let id = ReadStateStore.ackMessageId(merged.channel.id);
      const obj = { channelId: merged.channel.id, messageId: id, offset: 1, context: "Mark As Read" };
      const jumpToMessage = MessageActionCreatorsDefault.jumpToMessage;
      MessageActionCreatorsDefault;
      const tmp = merged;
      if (id == null) {
        id = tmp.channel.id;
      }
      jumpToMessage(obj);
    }
    function getChatRef() {
      return ref6;
    }
    function clearRowsState(reason) {
      let obj3;
      let obj4;
      ref1.current = false;
      c19.current = false;
      c21.current = false;
      c20.current = false;
      c22.current = false;
      c23.current = false;
      c24.current = false;
      ref2.current = false;
      ref3.current = [];
      ref5.current = false;
      ref4.current = null;
      size = chatUpdatesQueue.blockers.size;
      const length2 = first.getPreviousRows().length;
      first.clear();
      chatUpdatesQueue.clear();
      const obj = NativeChatUtilsDefault;
      const clearRowsResult = obj.clearRows(ref6.current);
      const tmp4 = SentryUtilsDefault;
      const addBreadcrumb = tmp4.addBreadcrumb;
      const obj2 = { category: "chat.queue.clear", message: "clearRows (" + reason + "): queue=" + chatUpdatesQueue.queue.length + " blockers=" + size + " jsRows=" + length2, data: obj3 };
      obj3 = { reason, changesetUpdateId: obj4.getChangesetIdForChat(ref6.current), queueLength: chatUpdatesQueue.queue.length, blockers: size, chatManagerRows: length2 };
      obj4 = ChatChangesetUpdateTracker;
      addBreadcrumb(obj2);
      return clearRowsResult;
    }
    function clearRows() {
      const tmp = clearRowsState("channel-change");
      if (null != tmp) {
        const obj = NavigationSpanTrackerDefault;
        const result = obj.recordExpectedChangesetForDestination(NavigationTTIDefinition.CHANNEL_NAVIGATION_TTI, merged.channelId, tmp);
      }
      closure_6(merged.channelId, merged.screenIndex, false);
    }
    let tmp3 = chatManager;
    const tmp2 = merged;
    current = merged(chatManager[14]);
    const isVoiceMessagePlaybackSpeedEnabled = current.useIsVoiceMessagePlaybackSpeedEnabled("MessagesRenderer");
    let obj2 = first2;
    let tmp5 = _slicedToArray;
    chatManager = _slicedToArray(first2.useState(() => {
      const tmp = new isVoiceMessagePlaybackSpeedEnabled(first[15])();
      return tmp;
    }), 1)[0];
    const first1 = _slicedToArray(first2.useState(() => {
      const tmp = new isVoiceMessagePlaybackSpeedEnabled(first[16])();
      return tmp;
    }), 1)[0];
    const tmp8 = _slicedToArray(first2.useState(false), 2);
    [c3, c4] = tmp8;
    [first2, closure_6] = first2.useState(false);
    const ref1 = first2.useRef(false);
    const ref2 = first2.useRef(false);
    const ref3 = first2.useRef([]);
    const ref4 = first2.useRef(null);
    const ref5 = first2.useRef(false);
    const ref6 = first2.useRef(null);
    const callback = first2.useCallback((rows) => {
      let HACK_iOSForceAnimations;
      let forceReload;
      let hasMoreMessagesAfter;
      let isAnimated;
      let scrollData;
      ({ rows, hasMoreMessagesAfter, scrollData, HACK_iOSForceAnimations, forceReload, isAnimated } = rows);
      const tmp = isLoadingAtTop(rows.rows, ref2.current);
      const obj = NativeChatUtilsDefault;
      obj.updateRows(ref6.current, { rows, isLoadingAtTop: tmp, scrollData, HACK_iOSForceAnimations, forceReload, isAnimated });
      ref2.current = hasMoreMessagesAfter;
    }, []);
    let obj3 = merged(chatManager[18]);
    const chatUpdatesQueue = obj3.useChatUpdatesQueue(ref6, callback);
    let items = [, ];
    ({ canChat: arr[0], channel: arr[1] } = merged);
    const items1 = [merged.channelId];
    const callback1 = first2.useCallback(() => {
      let canChat = merged.canChat && PermissionStore.can(callback3.ADD_REACTIONS, tmp.channel);
      if (!canChat) {
        const channel = tmp.channel;
        canChat = channel.isPrivate();
      }
      return canChat;
    }, items);
    const effect = first2.useEffect(() => {
      function handleLoadMessagesFailure(jump) {
        jump = jump.jump;
        if (jump.channelId === handleLoadMessagesFailure.channelId) {
          let messageId;
          if (jump != null) {
            messageId = jump.messageId;
          }
          if (null != messageId) {
            if (jump.flash) {
              const obj2 = merged(first[19]);
              const result = obj2.presentMessageJumpLoadFailed();
            }
          }
          const obj = merged(first[19]);
          const result1 = obj.presentMessagesLoadFailed();
        }
      }
      let obj = isVoiceMessagePlaybackSpeedEnabled(first[20]);
      const subscription = obj.subscribe("LOAD_MESSAGES_FAILURE", handleLoadMessagesFailure);
      return () => {
        const obj = DispatcherDefault;
        obj.unsubscribe("LOAD_MESSAGES_FAILURE", handleLoadMessagesFailure);
      };
    }, items1);
    const items2 = [merged.messages];
    const callback2 = first2.useCallback((arg0) => {
      let closure_0 = arg0;
      const messages = merged.messages;
      const arr = _modDef12;
      return arr.find(messages.toArray(), (id) => id.id === closure_0 || id.nonce === closure_0);
    }, items2);
    const items3 = [, , ];
    ({ channel: arr4[0], channelId: arr4[1] } = merged);
    items3[2] = merged.messages.jumpTargetId;
    let callback3 = first2.useCallback((arg0) => {
      const channel = merged.channel;
      let isForumPostResult = channel.isForumPost();
      if (isForumPostResult) {
        const obj = SnowflakeUtilsDefault;
        isForumPostResult = obj.castChannelIdAsMessageId(tmp.channelId) === tmp.messages.jumpTargetId;
      }
      if (isForumPostResult) {
        isForumPostResult = !arg0;
      }
      return isForumPostResult;
    }, items3);
    let tmp23 = isVoiceMessagePlaybackSpeedEnabled;
    let obj4 = { channelId: merged.channelId, jumpTargetId: merged.messages.jumpTargetId, oldestUnreadMessageId: merged.oldestUnreadMessageId, shouldJumpToOriginalPost: callback3 };
    let tmp24 = isVoiceMessagePlaybackSpeedEnabled(chatManager[23])(obj4);
    ({ startOrCancelLatestMessagesLoad: c16, channelLatestMessageLoadingStatsManager } = tmp24);
    let obj5 = {
      chatRef: ref6,
      chatManager,
      chatUpdatesQueue,
      pendingUpdatesQueueRef: ref3,
      animatedRef: ref1,
      fetchMoreBefore() {
        let id;
        const messages = merged.messages;
        let hasMoreBefore = messages.hasMoreBefore;
        const channelId = merged.channelId;
        if (hasMoreBefore) {
          hasMoreBefore = !messages.loadingMore;
        }
        if (hasMoreBefore) {
          const obj = { channelId, before: id, limit };
          const fetchMessages = MessageActionCreatorsDefault.fetchMessages;
          MessageActionCreatorsDefault;
          const firstResult = messages.first();
          id = undefined;
          if (firstResult != null) {
            id = firstResult.id;
          }
          const messages1 = fetchMessages(obj);
        }
      },
      fetchMoreAfter() {
        let id;
        const messages = merged.messages;
        let hasMoreAfter = messages.hasMoreAfter;
        const channelId = merged.channelId;
        if (hasMoreAfter) {
          hasMoreAfter = !messages.loadingMore;
        }
        if (hasMoreAfter) {
          const obj = { channelId, after: id, limit };
          const fetchMessages = MessageActionCreatorsDefault.fetchMessages;
          MessageActionCreatorsDefault;
          const lastResult = messages.last();
          id = undefined;
          if (lastResult != null) {
            id = lastResult.id;
          }
          const messages1 = fetchMessages(obj);
        }
      },
      handleVisibleMessagesChange,
      applyNativeRowsUpdate: callback,
      messages: merged.messages,
      channel: merged.channel,
      channelId: merged.channelId,
      screenIndex: merged.screenIndex,
      onScroll: merged.onScroll,
      useReducedMotion: merged.useReducedMotion,
      isStaff: merged.isStaff,
      visibleMessagesWindowHandler: merged.visibleMessagesWindowHandler
    };
    let tmp25 = isVoiceMessagePlaybackSpeedEnabled(chatManager[27])(obj5);
    ({ hasHandledScrollRef: c19, isAtBottomRef: c20, isNearBottomRef: c21, isNearTopRef: c22, deceleratingRef: c23, draggingRef: c24, firstIgnoredScrollEventTimestampRef: c25, scrollToTop: c26, updateNativeRows } = tmp25);
    ({ handleScrollCallbacks: c28, loadMoreBefore, loadMoreAfter, scrollToTopMessage, handleScrollPosition } = tmp25);
    let obj6 = merged(chatManager[29]);
    let isMobileTimestampUpdatingEnabled = obj6.useIsMobileTimestampUpdatingEnabled("MessagesRenderer");
    let tmp27 = isVoiceMessagePlaybackSpeedEnabled(chatManager[30]);
    if (isMobileTimestampUpdatingEnabled) {
      isMobileTimestampUpdatingEnabled = false !== merged.isActive;
    }
    let obj7 = {
      isActive: isMobileTimestampUpdatingEnabled,
      chatManager,
      onRefresh(rows) {
        let flag = !chatUpdatesQueue.isBlocking;
        if (flag) {
          const obj = { rows, hasMoreMessagesAfter: ref2.current, isLoadingAtTop: false, isAnimated: false };
          updateNativeRows(obj);
          flag = true;
        }
        return flag;
      }
    };
    closure_29 = tmp27(obj7);
    ref7 = obj2.useRef(null);
    ref7.current = { getMessage: callback2, chatInputRef: merged.chatInputRef, selectedChannelId: merged.channelId, revealedMessageId: merged.messages.revealedMessageId, uploads: merged.uploads, paymentsBlocked: merged.paymentsBlocked, loadMoreBefore, loadMoreAfter };
    const first3 = tmp5(obj2.useState(() => {
      const messagesHandlers = new MessagesHandlers.MessagesHandlers(() => ref.current);
      return messagesHandlers;
    }), 1)[0];
    const imperativeHandle = obj2.useImperativeHandle(ref, () => ({ scrollToBottom, jumpToPresent, scrollToNewMessages, getChatRef }));
    let obj8 = { chatManager, rowGenerator: first1, animatingStickerMessageIdRef: ref4, canAddNewReactions: callback1, channel: merged.channel, messages: merged.messages, isMessagesReady: merged.isMessagesReady, uploads: merged.uploads, roleStyle: merged.roleStyle, oldestUnreadMessageId: merged.oldestUnreadMessageId, replyingMessageId: merged.replyingMessageId, inlineAttachmentMedia: merged.inlineAttachmentMedia, inlineEmbedMedia: merged.inlineEmbedMedia, renderEmbeds: merged.renderEmbeds, renderReactions: merged.renderReactions, animateEmoji: merged.animateEmoji, gifAutoPlay: merged.gifAutoPlay, timestampHourCycle: merged.timestampHourCycle, currentUserId: merged.currentUserId, renderCommunicationDisabled: merged.renderCommunicationDisabled, selectedSummary: merged.selectedSummary, selectedConversation: merged.selectedConversation, enableSwipeActions: merged.enableSwipeActions, isResourceChannel: merged.isResourceChannel, shouldObscureSpoiler: merged.shouldObscureSpoiler, shouldDisableInteractiveComponents: merged.shouldDisableInteractiveComponents, unloadableContentEntryMessageIds: merged.unloadableContentEntryMessageIds, containerWidth: merged.containerWidth, chatRef: ref6, loadedRef: ref5, animatedRef: ref1, hasMoreMessagesAfterForLastUpdateRef: ref2, updateNativeRows, isLoadingAtTop, channelLatestMessageLoadingStatsManager, channelId: merged.channelId, isMessagesCached: merged.isMessagesCached, chatUpdatesQueue, shouldJumpToOriginalPost: callback3, findMessageIndex, scrollToTopMessage, useReducedMotion: merged.useReducedMotion };
    let tmp31 = tmp23(tmp3[32])(obj8);
    ({ updateRows: c36, scrollToMessageId: c37 } = tmp31);
    const effect1 = obj2.useEffect(() => {
      let channelId;
      let channelId2;
      let messages;
      let messages2;
      let messages3;
      messages = messages.messages;
      const oldestUnreadMessageId = messages.oldestUnreadMessageId;
      if (messages.isMessagesReady) {
        ({ jumpTargetId: obj2.scrollToMessageId, jumpTargetId: obj2.jumpTargetId } = messages);
        const obj5 = { scrollToMessageId: null, jumpTargetId: null, jumpType: merged(first[33]).JumpType.INSTANT, focusTargetId: messages.focusTargetId, hasJumpedToOriginalPost };
        _undefined4(obj5);
        const tmp5 = merged;
        const tmp7 = hasJumpedToOriginalPost;
        if (null != messages.jumpTargetId) {
          ({ jumpTargetId: obj3.scrollToMessageId, jumpTargetId: obj3.jumpTargetId } = messages);
          const obj6 = { scrollToMessageId: null, jumpTargetId: null, jumpType: tmp5(first[33]).JumpType.INSTANT, hasJumpedToOriginalPost: tmp7 };
          _undefined5(obj6);
        } else if (null != oldestUnreadMessageId) {
          const _setTimeout = setTimeout;
          const timerId = setTimeout(() => {
            const obj = { scrollToMessageId: oldestUnreadMessageId, jumpTargetId: messages.jumpTargetId, jumpType: flow_Client.JumpType.INSTANT, hasJumpedToOriginalPost };
            return c37(obj);
          }, 50);
        }
      } else {
        let obj = { hasJumpedToOriginalPost };
        _undefined4(obj);
      }
      ({ channelId, messages: messages2 } = messages);
      const recordMessageRender = isVoiceMessagePlaybackSpeedEnabled(first[10]).recordMessageRender;
      isVoiceMessagePlaybackSpeedEnabled(first[10]);
      const mapped = messages2.map(f103506);
      let hasFetched = messages2.hasFetched;
      if (!hasFetched) {
        hasFetched = messages2.ready && !messages2.cached;
      }
      recordMessageRender(channelId, mapped, hasFetched, messages2.hasMoreAfter);
      ({ channelId: channelId2, messages: messages3 } = messages);
      const recordMessageRender2 = tmp15(first[10]).recordMessageRender;
      isVoiceMessagePlaybackSpeedEnabled(first[10]);
      const mapped1 = messages3.map(f103506);
      let hasFetched2 = messages3.hasFetched;
      if (!hasFetched2) {
        hasFetched2 = messages3.ready && !messages3.cached;
      }
      recordMessageRender2(channelId2, mapped1, hasFetched2, messages3.hasMoreAfter);
      return () => {
        clearRowsState("unmount");
      };
    }, []);
    const items4 = [, ];
    ({ channelId: arr5[0], screenIndex: arr5[1] } = merged);
    const effect2 = obj2.useEffect(() => () => {
      closure_6(merged.channelId, merged.screenIndex, false);
    }, items4);
    ref = obj2.useRef({ props: merged, shouldForceRender: first2, playbackSpeedEnabled: isVoiceMessagePlaybackSpeedEnabled });
    const layoutEffect = obj2.useLayoutEffect(function() {
      let channelId2;
      let channelId3;
      let closure_1;
      let closure_15;
      let closure_16;
      let closure_2;
      let closure_20;
      let closure_25;
      let closure_4;
      let closure_5;
      let first;
      let focusTargetId;
      let jumpTargetId;
      let jumpType;
      let messages;
      let messages3;
      let minimizeScrolling;
      let scrollToMessageId;
      let shouldInitialScroll;
      let tmp;
      let tmp3;
      const props = ref.current.props;
      current = { props, shouldForceRender, playbackSpeedEnabled };
      const tmp4 = props;
      ref.current = current;
      if (null != props.currentUserId) {
        const messages4 = tmp4.messages;
        const messages5 = props.messages;
        if (props.channelId !== tmp4.channelId) {
          let tmp7 = _undefined(false);
        }
        const channelId = tmp4.channelId;
        let obj2 = { clearRows, startOrCancelChannelLatestMessagesLoad, hasJumpedToOriginalPost: tmp8, firstIgnoredScrollEventTimestampRef };
        let tmp9 = clearRows;
        if (props.channelId !== channelId) {
          obj2.clearRows();
          let tmp13 = isVoiceMessagePlaybackSpeedEnabled;
          let obj3 = isVoiceMessagePlaybackSpeedEnabled(first[13]);
          const result = obj3.clearChannelDimensions(channelId);
          const result1 = obj2.startOrCancelChannelLatestMessagesLoad(obj2.hasJumpedToOriginalPost);
          obj2.firstIgnoredScrollEventTimestampRef.current = undefined;
        }
        const isMessagesAckable = props.isMessagesAckable;
        let isMessagesAckable2 = !isMessagesAckable;
        const tmp17 = closure_19;
        if (!isMessagesAckable) {
          isMessagesAckable2 = tmp4.isMessagesAckable;
        }
        if (isMessagesAckable2) {
          tmp17.current = false;
        }
        let tmp20 = _undefined;
        const tmp19 = closure_26;
        if (callback3(props.channelId === tmp4.channelId && closure_3)) {
          tmp19(false);
          if (messages5.jumpSequenceId === messages4.jumpSequenceId) {
            tmp20(true);
          }
        }
        let tmp23 = tmp4.isMessagesReady && !tmp4.isMessagesCached && props.isMessagesCached;
        let tmp24 = isVoiceMessagePlaybackSpeedEnabled;
        let tmp25 = first;
        let tmp27 = _undefined2;
        let tmp28 = first;
        const obj4 = { isAtBottom: _undefined2.current, hasPreviousMessages: null != first.getPreviousMessages() };
        let tmp26 = isVoiceMessagePlaybackSpeedEnabled(first[38]);
        const tmp26Result = tmp26(tmp4, obj4, props);
        ({ jumpTargetId, focusTargetId } = tmp26Result);
        let tmp30 = props.theme !== tmp4.theme;
        ({ scrollToMessageId, jumpType, minimizeScrolling, shouldInitialScroll } = tmp26Result);
        if (!tmp30) {
          tmp30 = props.saturation !== tmp4.saturation;
        }
        let tmp31 = tmp2 !== tmp3;
        if (!tmp31) {
          let tmp32 = props.theme !== tmp4.theme || props.saturation !== tmp4.saturation || props.inlineAttachmentMedia !== tmp4.inlineAttachmentMedia || props.inlineEmbedMedia !== tmp4.inlineEmbedMedia || props.renderEmbeds !== tmp4.renderEmbeds || props.renderReactions !== tmp4.renderReactions || props.animateEmoji !== tmp4.animateEmoji || props.animateStickers !== tmp4.animateStickers || props.gifAutoPlay !== tmp4.gifAutoPlay || props.timestampHourCycle !== tmp4.timestampHourCycle || props.containerWidth !== tmp4.containerWidth || props.guildSystemChannelFlags !== tmp4.guildSystemChannelFlags || props.userSettingsLocale !== tmp4.userSettingsLocale || props.roleStyle !== tmp4.roleStyle || props.officialMessageStyle !== tmp4.officialMessageStyle || props.canSendMessages !== tmp4.canSendMessages || props.showPushFeedback !== tmp4.showPushFeedback || props.selectedSummary !== tmp4.selectedSummary || props.selectedConversation !== tmp4.selectedConversation || props.shouldObscureSpoiler !== tmp4.shouldObscureSpoiler || props.explicitMediaFalsePositiveInfo !== tmp4.explicitMediaFalsePositiveInfo || props.familyCenterPendingConnection !== tmp4.familyCenterPendingConnection || props.isStaff !== tmp4.isStaff || props.isAgeVerified !== tmp4.isAgeVerified;
          if (!tmp32) {
            let tmp33 = tmp !== tmp5 && tmp5;
            tmp32 = tmp33;
          }
          if (!tmp32) {
            tmp32 = props.displayNameStylesEnabled !== tmp4.displayNameStylesEnabled;
          }
          if (!tmp32) {
            tmp32 = props.syntaxHighlighting !== tmp4.syntaxHighlighting;
          }
          tmp31 = tmp32;
        }
        const tmp34 = props.resolvingGiftCodes !== tmp4.resolvingGiftCodes || props.resolvedGiftCodes !== tmp4.resolvedGiftCodes || props.acceptingGiftCodes !== tmp4.acceptingGiftCodes;
        playbackSpeedEnabled = tmp34;
        const uploads = props.uploads;
        const uploads2 = tmp4.uploads;
        const tmp37 = isVoiceMessagePlaybackSpeedEnabled(first[39])(props.interactionStates, tmp4.interactionStates);
        first = !tmp37;
        closure_3 = tmp38;
        _undefined = tmp39;
        let tmp40 = props.interactionComponentStatesVersion !== tmp4.interactionComponentStatesVersion;
        shouldForceRender = tmp40;
        closure_6 = props.shouldDisableInteractiveComponents !== tmp4.shouldDisableInteractiveComponents;
        closure_7 = tmp41;
        let closure_8 = tmp42;
        let closure_9 = tmp43;
        let closure_10 = tmp44;
        let channel = tmp4.channel;
        const forwardGuildsVersion = props.forwardGuildsVersion;
        const forwardGuildsVersion2 = tmp4.forwardGuildsVersion;
        let tmp45 = channel.isForumPost() && props.isFollowingForumPost !== tmp4.isFollowingForumPost;
        let closure_11 = tmp45;
        let closure_12 = tmp46;
        let tmp47 = props.unloadedContentEntryMessageIds !== tmp4.unloadedContentEntryMessageIds;
        let closure_13 = tmp47;
        constants = tmp48;
        const tmp49 = props.activityInstanceIds !== tmp4.activityInstanceIds || props.activityParticipants !== tmp4.activityParticipants || props.applicationAssetFetchingIds !== tmp4.applicationAssetFetchingIds || props.activityInstancePresenceDetails !== tmp4.activityInstancePresenceDetails || props.messagesWithActivitiesLaunching !== tmp4.messagesWithActivitiesLaunching || props.invalidApplicationIds !== tmp4.invalidApplicationIds;
        callback3 = tmp49;
        let tmp51 = first;
        let obj5 = merged(first[39]);
        const result2 = obj5.areArraysShallowEqual(props.activityInviteMessageIds, tmp4.activityInviteMessageIds);
        startOrCancelChannelLatestMessagesLoad = !result2;
        let obj6 = merged(first[39]);
        const result3 = obj6.areArraysShallowEqual(props.resolvedReferralTrialOfferIds, tmp4.resolvedReferralTrialOfferIds);
        let tmp55 = !result3;
        if (result3) {
          tmp55 = props.referralTrialOfferId !== tmp4.referralTrialOfferId;
        }
        if (!tmp55) {
          tmp55 = props.isPremiumTier2User !== tmp4.isPremiumTier2User;
        }
        let closure_17 = tmp55;
        let tmp56 = props.guildInviteColorsFetched !== tmp4.guildInviteColorsFetched;
        let closure_18 = tmp56;
        let tmp57 = props.selfActivities !== tmp4.selfActivities;
        closure_19 = tmp57;
        _undefined2 = tmp58;
        let closure_21 = tmp59;
        let closure_22 = tmp60;
        let tmp61 = props.authorizedAppsTokens !== tmp4.authorizedAppsTokens;
        let closure_23 = tmp61;
        const currentUserDisplayNameStyles = props.currentUserDisplayNameStyles;
        let fontId;
        const guildEmojis = props.guildEmojis;
        const guildEmojis2 = tmp4.guildEmojis;
        const voiceStatePrivateChannelId = props.voiceStatePrivateChannelId;
        const voiceStatePrivateChannelId2 = tmp4.voiceStatePrivateChannelId;
        const displayNameStylesEnabled = props.displayNameStylesEnabled;
        const displayNameStylesEnabled2 = tmp4.displayNameStylesEnabled;
        if (currentUserDisplayNameStyles != null) {
          fontId = currentUserDisplayNameStyles.fontId;
        }
        const currentUserDisplayNameStyles2 = tmp4.currentUserDisplayNameStyles;
        let fontId1;
        if (currentUserDisplayNameStyles2 != null) {
          fontId1 = currentUserDisplayNameStyles2.fontId;
        }
        let closure_24 = tmp65;
        firstIgnoredScrollEventTimestampRef = tmp66;
        let tmp67 = first;
        const tmp64 = voiceStatePrivateChannelId !== voiceStatePrivateChannelId2;
        const tmp50Result = merged(first[39]);
        const result4 = tmp50Result.areArraysShallowEqual(props.fetchingSkuIds, tmp4.fetchingSkuIds);
        closure_26 = !result4;
        let closure_27 = tmp69;
        if (!tmp31) {
          if (!tmp34) {
            if (uploads === uploads2) {
              if (!tmp49) {
                if (props.messages === tmp4.messages) {
                  if (props.editingMessageId === tmp4.editingMessageId) {
                    if (props.replyingMessageId === tmp4.replyingMessageId) {
                      if (!tmp64) {
                        if (props.messageAuthorActivities === tmp4.messageAuthorActivities) {
                          if (props.oldestUnreadMessageId === tmp4.oldestUnreadMessageId) {
                            if (props.invites === tmp4.invites) {
                              if (props.appDirectoryEmbedApplications === tmp4.appDirectoryEmbedApplications) {
                                if (props.invalidAppDirectoryEmbedApplicationIds === tmp4.invalidAppDirectoryEmbedApplicationIds) {
                                  if (props.appDirectoryEmbedApplicationFetchStates === tmp4.appDirectoryEmbedApplicationFetchStates) {
                                    if (props.guildTemplates === tmp4.guildTemplates) {
                                      if (props.gameOrganizationInvites === tmp4.gameOrganizationInvites) {
                                        if (props.gameOrganizationApplicationConfigs === tmp4.gameOrganizationApplicationConfigs) {
                                          if (props.gameOrganizationGames === tmp4.gameOrganizationGames) {
                                            if (props.joinedGameOrganizationGuildIds === tmp4.joinedGameOrganizationGuildIds) {
                                              if (props.pendingGameOrganizationJoinFlowCodes === tmp4.pendingGameOrganizationJoinFlowCodes) {
                                                if (props.userProfileEmbedUsers === tmp4.userProfileEmbedUsers) {
                                                  if (props.buildOverrides === tmp4.buildOverrides) {
                                                    if (props.experimentEmbeds === tmp4.experimentEmbeds) {
                                                      if (props.conjureProjectLinkEmbeds === tmp4.conjureProjectLinkEmbeds) {
                                                        if (props.quests === tmp4.quests) {
                                                          if (props.isFetchingCurrentQuests === tmp4.isFetchingCurrentQuests) {
                                                            if (props.participantsLength === tmp4.participantsLength) {
                                                              if (props.isMessagesReady === tmp4.isMessagesReady) {
                                                                if (props.channelThreadsVersion === tmp4.channelThreadsVersion) {
                                                                  if (props.rsvpVersion === tmp4.rsvpVersion) {
                                                                    if (props.repliedIds === tmp4.repliedIds) {
                                                                      if (props.hasLoadedExperiments === tmp4.hasLoadedExperiments) {
                                                                        if (props.isMessageRequest === tmp4.isMessageRequest) {
                                                                          if (props.isSpamMessageRequest === tmp4.isSpamMessageRequest) {
                                                                            if (props.currentUserCommunicationDisabled === tmp4.currentUserCommunicationDisabled) {
                                                                              if (props.userSettingsLocale === tmp4.userSettingsLocale) {
                                                                                if (props.selectedSummary === tmp4.selectedSummary) {
                                                                                  if (props.selectedConversation === tmp4.selectedConversation) {
                                                                                    if (props.showPushFeedback === tmp4.showPushFeedback) {
                                                                                      if (props.cacheStoreLoaded === tmp4.cacheStoreLoaded) {
                                                                                        if (props.currentClientVoiceChannelId === tmp4.currentClientVoiceChannelId) {
                                                                                          if (props.communicationDisabledVersion === tmp4.communicationDisabledVersion) {
                                                                                            if (props.messageAuthorMembers === tmp4.messageAuthorMembers) {
                                                                                              if (props.failedMessagesVersion === tmp4.failedMessagesVersion) {
                                                                                                if (forwardGuildsVersion === forwardGuildsVersion2) {
                                                                                                  if (props.renderCommunicationDisabled === tmp4.renderCommunicationDisabled) {
                                                                                                    if (tmp37) {
                                                                                                      if (!tmp40) {
                                                                                                        if (!tmp45) {
                                                                                                          if (null == jumpTargetId) {
                                                                                                            if (null == focusTargetId) {
                                                                                                              if (props.androidKeyboardHeight === tmp4.androidKeyboardHeight) {
                                                                                                                if (props.mediaPostPreviewEmbeds === tmp4.mediaPostPreviewEmbeds) {
                                                                                                                  if (props.shouldObscureSpoiler === tmp4.shouldObscureSpoiler) {
                                                                                                                    if (props.shouldDisableInteractiveComponents === tmp4.shouldDisableInteractiveComponents) {
                                                                                                                      if (props.channelPolls === tmp4.channelPolls) {
                                                                                                                        if (props.messageReferencePolls === tmp4.messageReferencePolls) {
                                                                                                                          if (props.showMediaPostSharePrompt === tmp4.showMediaPostSharePrompt) {
                                                                                                                            if (props.threadStartingReferenceMessage === tmp4.threadStartingReferenceMessage) {
                                                                                                                              if (!tmp47) {
                                                                                                                                if (result2) {
                                                                                                                                  if (!tmp55) {
                                                                                                                                    if (!tmp56) {
                                                                                                                                      if (guildEmojis === guildEmojis2) {
                                                                                                                                        if (!tmp57) {
                                                                                                                                          if (props.activityLaunchJoinStates === tmp4.activityLaunchJoinStates) {
                                                                                                                                            if (!tmp61) {
                                                                                                                                              if (displayNameStylesEnabled === displayNameStylesEnabled2) {
                                                                                                                                                if (fontId === fontId1) {
                                                                                                                                                  if (props.voiceStateChannelIdSummaryForGuild === tmp4.voiceStateChannelIdSummaryForGuild) {
                                                                                                                                                    if (props.voiceInviteDataByChannelId === tmp4.voiceInviteDataByChannelId) {
                                                                                                                                                      if (props.socialLayerStorefrontEmbedData === tmp4.socialLayerStorefrontEmbedData) {
                                                                                                                                                        if (result4) {
                                                                                                                                                          ({ channelId: channelId2, messages } = tmp4);
                                                                                                                                                          const tmp72 = isVoiceMessagePlaybackSpeedEnabled(first[10]);
                                                                                                                                                          const recordMessageRender = tmp72.recordMessageRender;
                                                                                                                                                          const mapped = messages.map(f103506);
                                                                                                                                                          let hasFetched = messages.hasFetched;
                                                                                                                                                          if (!hasFetched) {
                                                                                                                                                            const tmp74 = messages.ready && !messages.cached;
                                                                                                                                                            hasFetched = tmp74;
                                                                                                                                                          }
                                                                                                                                                          let tmp78 = hasFetched;
                                                                                                                                                          recordMessageRender(channelId2, mapped, hasFetched, messages.hasMoreAfter);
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
            }
          }
        }
        let tmp80 = globalThis;
        const _Set = Set;
        const self = this;
        const self2 = this;
        set = new Set();
        if (props.editingMessageId !== tmp4.editingMessageId) {
          if (null != tmp4.editingMessageId) {
            set.add(tmp4.editingMessageId);
          }
          if (null != props.editingMessageId) {
            set.add(props.editingMessageId);
          }
        }
        if (props.replyingMessageId !== tmp4.replyingMessageId) {
          if (null != tmp4.replyingMessageId) {
            set.add(tmp4.replyingMessageId);
          }
          if (null != props.replyingMessageId) {
            set.add(props.replyingMessageId);
          }
        }
        if (props.isMessagesReady === tmp4.isMessagesReady) {
          if (props.isCallActive === tmp4.isCallActive) {
            closure_29 = props.channelThreadsVersion !== tmp4.channelThreadsVersion;
            let closure_30 = props.rsvpVersion !== tmp4.rsvpVersion;
            let closure_31 = props.repliedIds !== tmp4.repliedIds;
            let closure_32 = props.hasLoadedExperiments !== tmp4.hasLoadedExperiments;
            let num = props.communicationDisabledVersion;
            if (num == null) {
              num = -1;
            }
            let closure_34 = tmp90;
            let voiceChannelIdChangedAuthorIds = null;
            if (props.voiceStateChannelIdSummaryForGuild !== tmp4.voiceStateChannelIdSummaryForGuild) {
              let tmp92 = first;
              let prop = props.voiceStateChannelIdSummaryForGuild;
              const getVoiceChannelIdChangedAuthorIds = tmp50(first[12]).getVoiceChannelIdChangedAuthorIds;
              merged(first[12]);
              if (prop == null) {
                prop = null;
              }
              let prop1 = tmp4.voiceStateChannelIdSummaryForGuild;
              if (prop1 == null) {
                prop1 = null;
              }
              voiceChannelIdChangedAuthorIds = getVoiceChannelIdChangedAuthorIds(prop, prop1);
            }
            const messages1 = tmp4.messages;
            const item = messages1.forEach((author) => {
              let messageAuthorMembers;
              const tmp = closure_21;
              if (tmp) {
                const obj = voiceChannelIdChangedAuthorIds;
                if (null != voiceChannelIdChangedAuthorIds) {
                  if (null != author.author) {
                    if (obj.has(author.author.id)) {
                      set.add(author.id);
                    }
                  }
                }
              }
              const tmp3 = closure_20;
              if (tmp3) {
                const activity = author.activity;
                let type;
                if (activity != null) {
                  type = activity.type;
                }
                if (type === unpackModuleId.STREAM_REQUEST) {
                  set.add(author.id);
                }
              }
              const tmp7 = closure_32;
              if (tmp7) {
                if (author.type === constants.USER_JOIN) {
                  set.add(author.id);
                }
              }
              const tmp9 = closure_31;
              if (tmp9) {
                if (author.type === constants.REPLY) {
                  const messageReference = author.messageReference;
                  if (null != messageReference) {
                    const repliedIds = merged.repliedIds;
                    if (repliedIds.has(messageReference.message_id)) {
                      set.add(author.id);
                    }
                  }
                }
              }
              const tmp13 = closure_29;
              if (tmp13) {
                if (author.hasFlag(map1.HAS_THREAD)) {
                  set.add(author.id);
                }
              }
              const tmp15 = closure_30;
              if (tmp15) {
                if (author.codedLinks.length > 0) {
                  set.add(author.id);
                }
              }
              const tmp16 = closure_27;
              if (tmp16) {
                if (author.codedLinks.length > 0) {
                  const codedLinks = author.codedLinks;
                  const iter = codedLinks[Symbol.iterator]();
                  const nextResult = iter.next();
                  while (iter !== undefined) {
                    let code = nextResult.code;
                    if (nextResult.type === CodedLink.CodedLinkType.INVITE) {
                      invites = merged.invites;
                      let value = invites.get(code);
                      let tmp185 = value;
                      if (null != value) {
                        if (null != tmp185.channel) {
                          let obj2 = InviteTypeUtils;
                          if (obj2.isVoiceChannelInvite(tmp185)) {
                            let id = tmp185.channel.id;
                            if (props.voiceInviteDataByChannelId[id] !== merged.voiceInviteDataByChannelId[id]) {
                              let addResult6 = set.add(author.id);
                              iter.return();
                            }
                          }
                        }
                      }
                    }
                    continue;
                  }
                }
              }
              const tmp33 = closure_10;
              if (!tmp33) {
                const tmp40 = closure_8;
                if (tmp40) {
                  if (null != merged.guildId) {
                    const obj3 = messages_MessagesUtils;
                    const messageAuthorMemberUserIds = obj3.getMessageAuthorMemberUserIds(author);
                    if (messageAuthorMemberUserIds.some((item) => props.messageAuthorMembers[item] !== messageAuthorMembers.messageAuthorMembers[item])) {
                      set.add(author.id);
                    }
                  }
                }
                const tmp45 = closure_9;
                if (tmp45) {
                  if (author.author.id === merged.currentUserId) {
                    set.add(author.id);
                  }
                }
                const tmp47 = closure_2;
                if (tmp47) {
                  if (props.interactionStates[author.id] !== merged.interactionStates[author.id]) {
                    set.add(author.id);
                  }
                }
                const tmp51 = closure_5;
                if (tmp51) {
                  const interactionComponentStates = props.interactionComponentStates;
                  const interactionComponentStates2 = merged.interactionComponentStates;
                  const value2 = interactionComponentStates.get(author.id);
                  if (value2 !== interactionComponentStates2.get(author.id)) {
                    set.add(author.id);
                  }
                }
                const tmp56 = closure_6;
                if (tmp56) {
                  if (0 !== author.components.length) {
                    set.add(author.id);
                  }
                }
                const tmp57 = closure_3;
                if (tmp57) {
                  if (props.channelPolls[author.id] !== merged.channelPolls[author.id]) {
                    set.add(author.id);
                  }
                }
                const tmp61 = closure_4;
                if (tmp61) {
                  const messageReference2 = author.messageReference;
                  let message_id;
                  if (messageReference2 != null) {
                    message_id = messageReference2.message_id;
                  }
                  if (null != message_id) {
                    if (props.messageReferencePolls[message_id] !== merged.messageReferencePolls[message_id]) {
                      set.add(author.id);
                    }
                  }
                }
                const tmp67 = closure_13;
                if (tmp67) {
                  const unloadedContentEntryMessageIds = props.unloadedContentEntryMessageIds;
                  const unloadedContentEntryMessageIds2 = merged.unloadedContentEntryMessageIds;
                  const hasItem = unloadedContentEntryMessageIds.has(author.id);
                  if (hasItem !== unloadedContentEntryMessageIds2.has(author.id)) {
                    set.add(author.id);
                  }
                }
                const channel = merged.channel;
                if (channel.isForumPost()) {
                  const tmp73 = closure_11;
                  if (tmp73) {
                    const id2 = author.id;
                    const obj5 = SnowflakeUtilsDefault;
                    if (id2 === obj5.castChannelIdAsMessageId(merged.channelId)) {
                      set.add(author.id);
                    }
                  }
                }
                const tmp78 = closure_15;
                if (tmp78) {
                  if (null != author.activityInstance) {
                    set.add(author.id);
                  }
                }
                let tmp80 = closure_16;
                if (tmp80) {
                  const activity2 = author.activity;
                  let party_id;
                  if (activity2 != null) {
                    party_id = activity2.party_id;
                  }
                  tmp80 = null != party_id;
                }
                if (tmp80) {
                  set.add(author.id);
                }
                const tmp85 = closure_23;
                if (tmp85) {
                  if (null != author.application) {
                    set.add(author.id);
                  }
                }
                const tmp87 = closure_24;
                if (tmp87) {
                  author = author.author;
                  let id1;
                  if (author != null) {
                    id1 = author.id;
                  }
                  if (id1 === merged.currentUserId) {
                    set.add(author.id);
                  }
                }
                const tmp91 = closure_25;
                if (!tmp91) {
                  if (null != author.author) {
                    const obj10 = MessagesUtilsDefault;
                    if (!obj10.messageAuthorActivitiesChanged(author, props, merged)) {
                      const obj7 = MessagesUtilsDefault;
                      if (!obj7.codedLinksChanged(author, props, merged)) {
                        const tmp106 = closure_1;
                        if (!tmp106) {
                          const obj9 = MessagesUtilsDefault;
                          if (!obj9.mediaPostPreviewEmbedsChanged(author, props, merged)) {
                            const tmp115 = closure_34 && author.embeds.length > 0;
                            if (tmp115) {
                              set.add(author.id);
                            }
                            const tmp119 = author.type === constants.THREAD_STARTER_MESSAGE && tmp189.threadStartingReferenceMessage !== merged.threadStartingReferenceMessage;
                            if (tmp119) {
                              set.add(author.id);
                            }
                            let hasItem1 = constants && null != author.applicationId;
                            if (hasItem1) {
                              const invalidApplicationIds = tmp188.invalidApplicationIds;
                              hasItem1 = invalidApplicationIds.includes(author.applicationId);
                            }
                            if (hasItem1) {
                              set.add(author.id);
                            }
                            const tmp127 = closure_17;
                            if (tmp127) {
                              const referralTrialOfferId = author.referralTrialOfferId;
                              let hasItem2 = null != referralTrialOfferId;
                              if (hasItem2) {
                                const resolvedReferralTrialOfferIds = merged.resolvedReferralTrialOfferIds;
                                hasItem2 = resolvedReferralTrialOfferIds.includes(referralTrialOfferId);
                              }
                              if (hasItem2) {
                                set.add(author.id);
                              }
                            }
                            const tmp132 = closure_18 && author.codedLinks.length > 0;
                            if (tmp132) {
                              set.add(author.id);
                            }
                            let tmp135 = closure_19 || closure_22;
                            if (tmp135) {
                              const activity3 = author.activity;
                              let party_id1;
                              if (activity3 != null) {
                                party_id1 = activity3.party_id;
                              }
                              tmp135 = null != party_id1;
                            }
                            if (tmp135) {
                              set.add(author.id);
                            }
                          }
                        } else {
                          MessagesUtilsDefault;
                        }
                      }
                    }
                    set.add(author.id);
                  }
                }
                const obj6 = useSocialLayerStorefrontEmbedData;
                if (obj6.shouldRefreshSocialLayerStorefrontEmbed(author, props.socialLayerStorefrontEmbedData, merged.socialLayerStorefrontEmbedData, props.fetchingSkuIds, props.invalidApplicationIds)) {
                  set.add(author.id);
                }
              }
              set.add(author.id);
            });
            let obj7 = { forceRender: tmp31, forceReload: tmp30, updateMessageIds: set, scrollToMessageId, jumpTargetId, jumpType, focusTargetId, ignoreEmbedDescriptionCache: tmp90, messagesNewlyLoaded: tmp23, shouldInitialScroll, minimizeScrolling, isAnimated: props.channelId !== tmp4.channelId || messages5.suppressRowAnimationSequenceId === messages4.suppressRowAnimationSequenceId, hasJumpedToOriginalPost: tmp8 };
            const tmp97 = props.channelId !== tmp4.channelId || messages5.suppressRowAnimationSequenceId === messages4.suppressRowAnimationSequenceId;
            const tmp98 = c36;
            if (!tmp30) {
              tmp30 = tmp112;
            }
            tmp98(obj7);
            closure_6(false);
            ({ channelId: channelId3, messages: messages3 } = tmp4);
            const tmp104 = isVoiceMessagePlaybackSpeedEnabled(first[10]);
            const recordMessageRender2 = tmp104.recordMessageRender;
            const mapped1 = messages3.map(f103506);
            let hasFetched2 = messages3.hasFetched;
            if (!hasFetched2) {
              let tmp106 = messages3.ready && !messages3.cached;
              hasFetched2 = tmp106;
            }
            recordMessageRender2(channelId3, mapped1, hasFetched2, messages3.hasMoreAfter);
          }
        }
        let tmp87 = first;
        const messages2 = tmp4.messages;
        const find = isVoiceMessagePlaybackSpeedEnabled(first[21]).find;
        isVoiceMessagePlaybackSpeedEnabled(first[21]);
        const toArrayResult = messages2.toArray();
        const found = find(toArrayResult.reverse(), (type) => type.type === constants.CALL);
        if (null != found) {
          set.add(found.id);
        }
      }
    });
    let obj9 = { children: items5 };
    let obj10 = {
      ref: ref6,
      style: merged.style,
      inverted: true,
      channelId: merged.channelId,
      isActive: merged.isActive,
      alwaysRespectKeyboard: merged.alwaysRespectKeyboard,
      onChatScrollPosition: handleScrollPosition,
      onTapImage: first3.handleTapImage,
      onTapChannel: first3.handleTapChannel,
      onLongPressChannel: first3.handleLongPressChannel,
      onTapAttachmentLink: first3.handleTapAttachmentLink,
      onTapAttachmentTextPreview: first3.handleTapAttachmentTextPreview,
      onLongPressAttachmentLink: first3.handleLongPressAttachmentLink,
      onTapCall: first3.handleTapCall,
      onTapMention: first3.handleTapMention,
      onTapCommandMention: first3.handleTapCommandMention,
      onLongPressCommandMention: first3.handleLongPressCommandMention,
      onTapGameMention: first3.handleTapGameMention,
      onTapLink: first3.handleTapLink,
      onLongPressLink: first3.handleLongPressLink,
      onTapReaction: first3.handleTapReaction,
      onLongPressReaction: first3.handleLongPressReaction,
      onTapAvatar: first3.handleTapAvatar,
      onTapUsername: first3.handleTapUsername,
      onLongPressUsername: first3.handleLongPressUsername,
      onTapSticker: first3.handleOpenSticker,
      onLongPressSticker: function handleLongPressSticker(nativeEvent) {
        const obj = MessageDataSnowflakeUtils;
        const messageId = obj.getNativeSyntheticEventData(nativeEvent).messageId;
        current = ref4.current;
        const items = [messageId];
        set = new Set(items);
        const tmp = ref4;
        if (null != current) {
          set.add(current);
        }
        let tmp3 = null;
        if (current !== messageId) {
          tmp3 = messageId;
        }
        tmp.current = tmp3;
        _undefined4({ forceRender: true, updateMessageIds: set });
      },
      onLongPressMessage: first3.handleLongPressMessage,
      onInitiateReply: first3.handleInitiateReply,
      onInitiateEdit: first3.handleInitiateEdit,
      onInitiateThread: first3.handleInitiateThread,
      onTapMessage: first3.handleTapMessage,
      onDoubleTapMessage: first3.handleDoubleTapMessage,
      onTapSeparator: first3.handleTapSeparator,
      onTapInviteEmbed: first3.handleTapInviteEmbed,
      onTapInviteEmbedAccept: first3.handleTapInviteEmbedAccept,
      onTapJoinActivity: first3.handleTapJoinActivity,
      onTapJoinRichPresence: first3.handleTapJoinRichPresence,
      onPressKey: merged.onPressKey,
      animateEmoji: merged.animateEmoji,
      onTapGiftCodeEmbed: first3.handleTapGiftCodeEmbed,
      onTapCancelUploadItem: first3.handleTapCancelUploadItem,
      onTapMessageReply: first3.handleTapReply,
      onTapSummary: first3.handleTapSummary,
      onTapSummaryJump: first3.handleTapSummaryJump,
      onTapConversationHeader: first3.handleTapConversationHeader,
      onTapGiftCodeAccept: first3.handleTapGiftCodeAccept,
      onTapReferralRedeem: first3.handleTapReferralRedeem,
      onGiftIntentCardViewed: first3.handleGiftIntentCardViewed,
      onTapGiftIntentPrimaryCta: first3.handleTapGiftIntentPrimaryCta,
      onTapGiftIntentSecondaryCta: first3.handleTapGiftIntentSecondaryCta,
      onTapThreadEmbed: first3.handleTapThreadEmbed,
      onTapEmoji: first3.handleTapEmoji,
      onTapTimestamp: first3.handleTapTimestamp,
      onTapInlineCode: first3.handleTapInlineCode,
      onTapRoleIcon: first3.handleTapRoleIcon,
      onTapVoiceChannelBadge: first3.handleTapVoiceChannelBadge,
      onTapGameIcon: first3.handleTapGameIcon,
      onTapSuppressNotificationsIcon: first3.handleTapSuppressNotificationsIcon,
      onTapConnectionsRoleTag: first3.handleTapConnectionsRoleTag,
      onTapTimeoutIcon: first3.handleTapTimeoutIcon,
      onTapButtonActionComponent: first3.handleTapButtonActionComponent,
      onTapSelectActionComponent: first3.handleTapSelectActionComponent,
      onTapComponent: first3.handleTapComponent,
      onTapWelcomeReply: first3.handleTapWelcomeReply,
      onTapInviteToSpeak: first3.handleTapInviteToSpeak,
      onTapAutoModerationActions: first3.handleTapAutoModerationActions,
      onTapAutoModerationFeedback: first3.handleTapAutoModerationFeedback,
      onTapFollowForumPost: first3.handleTapFollowForumPost,
      onTapShareForumPost: first3.handleTapShareForumPost,
      onTapReactionOverflow: first3.handleTapReactionOverflow,
      onTapNavBar: function handleTapNavBar() {
        return obj(...arguments);
      },
      onTapCopyText: first3.handleCopyText,
      onTapOpTag: first3.handleTapOpTag,
      onTapTag: first3.handleTapTag,
      onMediaAttachmentPlaybackEnded: first3.handleMediaAttachmentPlaybackEnded,
      onMediaAttachmentPlaybackStarted: first3.handleMediaAttachmentPlaybackStarted,
      onVoiceMessagePlaybackFailed: first3.handleVoiceMessagePlaybackFailed,
      onTapShowAltText,
      onTapPostPreviewEmbed: first3.handleTapPostPreviewEmbed,
      onTapDismissMediaPostSharePrompt: first3.handleTapDismissMediaPostSharePrompt,
      onTapObscuredMediaLearnMore: first3.handleTapObscuredMediaLearnMore,
      onTapObscuredMediaToggle: first3.onTapObscuredMediaToggle,
      onTapSafetyPolicyNoticeEmbed: first3.handleTapSafetyPolicyNoticeEmbed,
      onTapSafetySystemNotificationCta: first3.handleTapSafetySystemNotificationCta,
      onTapPollAnswer: first3.handleTapPollAnswer,
      onTapPollSubmitVote: first3.handleTapPollSubmitVote,
      onTapPollAction: first3.handleTapPollAction,
      onLongPressPollImage: first3.handleLongPressPollImage,
      onTapCtaButton: first3.handleTapCtaButton,
      onMessageAccessibilityAction: first3.handleMessageAccessibilityAction,
      onTapForwardFooter: first3.handleTapForwardFooter,
      onTapInlineForward: first3.handleTapInlineForward,
      onTapClanTagChiplet: first3.handleTapClanTagChiplet,
      onTapContentInventoryEntryEmbed: first3.handleTapContentInventoryEntryEmbed,
      onTapCheckpointCard: first3.handleTapCheckpointCard,
      onTapSoundmoji: first3.handleTapSoundmoji,
      onTapAppMessageEmbed: first3.handleTapAppMessageEmbed,
      onTapPreviewSharedClientTheme: first3.handleTapPreviewSharedClientTheme,
      onSharedClientThemeViewed: first3.handleSharedClientThemeViewed,
      children: merged.children,
      HACK_fixModalInteraction: merged.HACK_fixModalInteraction,
      onTapTableView: function handleTapTableView() {
        const obj = PlatformUtils;
        let isIOSResult = obj.isIOS();
        if (isIOSResult) {
          isIOSResult = merged.keyboardType !== KeyboardTypes.KeyboardTypes.SYSTEM;
        }
        if (isIOSResult) {
          current = merged.chatInputRef.current;
          if (current != null) {
            current.closeCustomKeyboard();
          }
        }
      },
      onFirstLayout: function handleFirstLayout(nativeEvent) {
        nativeEvent = nativeEvent.nativeEvent;
        const obj = { firstVisibleMessageRowIndex: nativeEvent.firstVisibleMessageIndex, lastVisibleMessageRowIndex: nativeEvent.lastVisibleMessageIndex, firstVisibleMessagePercentVisible: nativeEvent.firstVisibleMessagePercentVisible, lastVisibleMessagePercentVisible: nativeEvent.lastVisibleMessagePercentVisible, source: QuestTypes.QuestsVisibleMessagesChangedSource.FIRST_LAYOUT };
        handleVisibleMessagesChange(obj);
      },
      onMediaPlayFinishedAnalytics,
      onMessageVisibilityChanged: function handleMessageVisibilityChanged(nativeEvent) {
        nativeEvent = nativeEvent.nativeEvent;
        const obj = { firstVisibleMessageRowIndex: nativeEvent.firstVisibleMessageIndex, lastVisibleMessageRowIndex: nativeEvent.lastVisibleMessageIndex, firstVisibleMessagePercentVisible: nativeEvent.firstVisibleMessagePercentVisible, lastVisibleMessagePercentVisible: nativeEvent.lastVisibleMessagePercentVisible, source: QuestTypes.QuestsVisibleMessagesChangedSource.VISIBILITY_CHANGED };
        handleVisibleMessagesChange(obj);
      }
    };
    items5 = [c16(tmp23(tmp3[44]), obj10), ];
    const obj11 = { messages: merged.messages };
    items5[1] = c16(tmp2(tmp3[49]).ChatTTITracker, obj11);
    return findMessageIndex(handleVisibleMessagesChange, obj9);
  }
}
MessagesRenderer.displayName = "Messages";
const memoResult = react.memo(MessagesRenderer, (interactionStates, interactionStates2) => {
  const tmp3 = shallowEqualDefault(interactionStates, interactionStates2, ["interactionStates"], { shouldWarnLargeObjects: false }) && shallowEqualDefault(interactionStates.interactionStates, interactionStates2.interactionStates);
  return tmp3;
});
let size = size_mod;
let result = size.fileFinishedImporting("modules/messages/native/MessagesRenderer.tsx");

export default memoResult;
