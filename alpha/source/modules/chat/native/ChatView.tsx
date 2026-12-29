// Module ID: 12106
// Function ID: 12107
// Name: ChatView
// Dependencies: [19, 17, 5981, 5253, 5250, 6334, 1071, 21, 5398, 575, 5992, 504, 1114, 12107, 6885, 12129, 12130, 9956, 11017, 12132, 7778, 12137, 12241, 12348, 13526, 13982, 1383, 14161, 14162, 13799, 14166, 14169, 12446, 14174, 10820, 9, 1189, 14188, 14328, 2]

// Module 12106 (ChatView)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import Constants from "Constants" /* 1071 */;
import intl3 from "intl" /* 1114 */;
import PlatformUtils from "PlatformUtils" /* 1383 */;
import ChannelRecord from "ChannelRecord" /* 5253 */;
import ChatInputUtils from "ChatInputUtils" /* 5992 */;
import LazyLoadedThreadManagerDefault from "LazyLoadedThreadManager" /* 11017 */;
import SummaryActionCreators from "SummaryActionCreators" /* 12132 */;
import ChatViewWrapperDefault from "ChatViewWrapper" /* 12137 */;
import ChatViewStickyHeaderDefault from "ChatViewStickyHeader" /* 12241 */;
import MessagesDefault from "Messages" /* 12348 */;
import ChatInputDefault from "ChatInput" /* 13526 */;
import ChatBeginningRowDefault from "ChatBeginningRow" /* 13982 */;
import VoiceMessageOverlayDefault from "VoiceMessageOverlay" /* 14169 */;
import react from "react" /* 19 */;
import GatewayConnectionStore from "GatewayConnectionStore" /* 5981 */;
import ChannelStore from "ChannelStore" /* 5250 */;
import MessageStore from "MessageStore" /* 6334 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5398 */;
import size from "module_2" /* 2 */;

let c10;
let c9;
let obj2;
let obj3;
let unpackModuleId;
const StyleSheet = react_native.StyleSheet;
const createChannelRecord = ChannelRecord.createChannelRecord;
const ChannelTypes = Constants.ChannelTypes;
({ jsx: c9, jsxs: c10, Fragment: unpackModuleId } = Fragment);
let createStyles = createStyles_mod;
let obj = { empty: obj2, messages: { flex: 1, overflow: "hidden" }, chat: obj3 };
obj2 = { flex: 1, borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: nativeDefault.colors.BORDER_SUBTLE };
createStyles = createStyles.createStyles;
obj3 = { backgroundColor: nativeDefault.colors.CHANNEL_BACKGROUND_DEFAULT, justifyContent: "flex-start", overflow: "hidden", flex: 1 };
let closure_12 = createStyles(obj);
const memoResult = react.memo(function ChatView(alwaysRespectKeyboard) {
  let HACK_fixModalInteraction;
  let c17;
  let c18;
  let channel;
  let channelIsLoading;
  let chatInputRef;
  let guildId;
  let intl;
  let intl2;
  let isActive;
  let items10;
  let result;
  let screenIndex;
  let secondaryTextFieldRef;
  let setNoExtractUI;
  let shouldRender;
  let flag = alwaysRespectKeyboard.alwaysRespectKeyboard;
  if (flag === undefined) {
    flag = false;
  }
  const channelId = alwaysRespectKeyboard.channelId;
  ({ isActive: dependencyMap, chatInputRef } = alwaysRespectKeyboard);
  let flag2 = alwaysRespectKeyboard.disableGradient;
  if (flag2 === undefined) {
    flag2 = false;
  }
  let flag3 = alwaysRespectKeyboard.hideSafeAreaBottom;
  if (flag3 === undefined) {
    flag3 = false;
  }
  ({ guildId, HACK_fixModalInteraction: createChannelRecord, screenIndex: ChannelStore, secondaryTextFieldRef: MessageStore, setNoExtractUI: ChannelTypes } = alwaysRespectKeyboard);
  channel = undefined;
  closure_12 = undefined;
  let ref;
  let visibleMessagesWindowHandler;
  let isResourceChannel;
  c17 = undefined;
  c18 = undefined;
  let onScroll;
  let onPressKey;
  let scrollToNewMessages;
  let onJumpToPresent;
  let tmp = closure_12();
  let closure_9 = tmp;
  let obj = chatInputRef;
  let items = [channelId, flag];
  const effect = chatInputRef.useEffect(() => {
    const tmp = flag;
    if (!tmp) {
      const obj = ChatInputUtils;
      obj.dismissKeyboard();
    }
  }, items);
  const tmp3 = flag;
  let obj2 = flag(504);
  let items1 = [ChannelStore];
  let stateFromStores = obj2.useStateFromStores(items1, () => ChannelStore.getChannel(channelId));
  let items2 = [stateFromStores, channelId];
  const memo = chatInputRef.useMemo(() => {
    let intl;
    let tmp2 = stateFromStores;
    const tmp = stateFromStores;
    if (null == stateFromStores) {
      const obj = { id: channelId, type: ChannelTypes.GUILD_TEXT, name: intl.string(intl3.t.ZTNur7) };
      intl = intl3.intl;
      tmp2 = createChannelRecord(obj);
    }
    return { channel: tmp2, channelIsLoading: null == tmp };
  }, items2);
  ({ channelIsLoading, channel } = memo);
  const tmp7 = flag(12107);
  const useChannelContentGate = tmp7.useChannelContentGate;
  if (stateFromStores == null) {
    stateFromStores = null;
  }
  const channelContentGate = useChannelContentGate(guildId, stateFromStores);
  closure_12 = obj.useRef(channelId);
  obj.useRef(null);
  ref = obj.useRef(null);
  visibleMessagesWindowHandler = channelId(6885)(() => {
    const tmp = new channelId(dependencyMap[15])();
    return tmp;
  });
  let tmp11 = channelId(12130)(channelId);
  isResourceChannel = tmp11;
  const items3 = [MessageStore];
  const items4 = [channelId, tmp11];
  const tmp3Result = tmp3(504);
  const stateFromStoresObject = tmp3Result.useStateFromStoresObject(items3, () => {
    const messages = MessageStore.getMessages(channelId);
    let tmp = 0 === messages.length;
    if (tmp) {
      tmp = messages.loadingMore || !messages.ready;
    }
    const obj = { shouldRenderPlaceholder: tmp, shouldRenderBegginingRow: tmp3 };
    return obj;
  }, items4);
  ({ shouldRenderPlaceholder: c17, shouldRenderBegginingRow: c18 } = stateFromStoresObject);
  onScroll = obj.useCallback((isFirstMessageVisible) => {
    const current = ref.current;
    if (current != null) {
      current.onChatViewScrolled(isFirstMessageVisible);
    }
  }, []);
  const items5 = [chatInputRef];
  onPressKey = obj.useCallback((arg0) => {
    const current = chatInputRef.current;
    if (current != null) {
      current.handlePressKey(tmp);
    }
  }, items5);
  const items6 = [ref];
  scrollToNewMessages = obj.useCallback(() => {
    const current = ref.current;
    if (current != null) {
      current.scrollToNewMessages();
    }
  }, items6);
  const items7 = [ref];
  onJumpToPresent = obj.useCallback(() => {
    const current = ref.current;
    if (current != null) {
      current.jumpToPresent();
    }
  }, items7);
  const layoutEffect = obj.useLayoutEffect(() => {
    const obj = flag(dependencyMap[17]);
    return obj.trackAppUIViewed();
  }, []);
  const items8 = [channelId];
  const effect1 = obj.useEffect(() => {
    const obj = LazyLoadedThreadManagerDefault;
    const thread = obj.loadThread(channelId);
    const obj2 = SummaryActionCreators;
    const summaries = obj2.fetchSummaries(channelId);
  }, items8);
  const items9 = [channel.id];
  const effect2 = obj.useEffect(() => {
    closure_12.current = channel.id;
  }, items9);
  const effect3 = obj.useEffect(() => () => {
    const obj = flag(dependencyMap[20]);
    const result = obj.clearOldestUnreadMessageId(ref.current);
  }, []);
  let obj3 = { profile: tmp3(12446).Profiles.ChatView, children: items10 };
  const tmp18 = channelId(12446);
  items10 = [closure_9(channelId(14174), { channelId, guildId }), , ];
  let tmp19Result = null;
  const tmp17 = stateFromStores;
  if (!flag2) {
    tmp19Result = tmp19(tmp10(10820), { absolute: true });
  }
  items10[1] = tmp19Result;
  if (null != channelContentGate) {
    const tmp3Result2 = tmp3(12107);
    result = tmp3Result2.renderChannelContentGate(channelContentGate);
    const kind = channelContentGate.kind;
    const tmp10Result = channelId(9);
    tmp10Result.setInterstitial(kind);
  } else {
    let tmp19Result2;
    function renderMessagesWrapper() {
      let items;
      let items1;
      let obj2;
      const obj = { style: c9.messages, channelId, stickyHeader: React4(ChatViewStickyHeaderDefault, obj2), children: items1 };
      obj2 = { channel, ref, scrollToNewMessages };
      const obj3 = { alwaysRespectKeyboard: flag, channel, isActive: dependencyMap, screenIndex: ChannelStore, chatInputRef, HACK_fixModalInteraction: createChannelRecord, isResourceChannel, onPressKey, onScroll, ref, style: c9.chat, visibleMessagesWindowHandler, children: items };
      items = [, ];
      const obj4 = { ref: chatInputRef, channel, isResourceChannel, screenIndex: ChannelStore, secondaryTextFieldRef: MessageStore, setNoExtractUI: ChannelTypes, onJumpToPresent };
      const tmp5 = ChatViewWrapperDefault;
      const tmp9 = MessagesDefault;
      items[0] = React4(ChatInputDefault, obj4);
      const obj5 = { channelId, guildId: channel.getGuildId(), shouldRender, hideBotDmActions: "conjure-preview" === ChannelStore };
      const tmp13 = ChatBeginningRowDefault;
      items[1] = React4(tmp13, obj5);
      items1 = [authStore(tmp9, obj3), , , ];
      let tmp7Result = null;
      const obj6 = PlatformUtils;
      const tmp11 = ref;
      const tmp12 = onJumpToPresent;
      const tmp2 = unpackModuleId;
      const tmp8 = channel;
      if (!obj6.isAndroid()) {
        const obj7 = { channelId: tmp8.id, messagesRef: tmp11 };
        tmp7Result = tmp7(tmp3(14161), obj7);
      }
      items1[1] = tmp7Result;
      let tmp7Result4 = null;
      if (c17) {
        const obj8 = { screenIndex: ChannelStore };
        tmp7Result4 = tmp7(tmp3(14162), obj8);
      }
      items1[2] = tmp7Result4;
      let tmp7Result5 = null;
      const tmp14Result = PlatformUtils;
      if (tmp14Result.isAndroid()) {
        const obj9 = { channelId, screenIndex: ChannelStore, onJumpToPresent: tmp12 };
        tmp7Result5 = tmp7(tmp3(13799), obj9);
      }
      items1[3] = tmp7Result5;
      const items2 = [authStore(tmp5, obj), , ];
      let tmp7Result6 = null;
      if (!flag3) {
        const obj10 = { channelId };
        tmp7Result6 = tmp7(tmp3(14166), obj10);
      }
      const obj11 = { children: items2 };
      items2[1] = tmp7Result6;
      items2[2] = React4(VoiceMessageOverlayDefault, { channelId });
      return authStore(tmp2, obj11);
    }
    if (channelIsLoading) {
      if (!flag3.isConnected()) {
        result = renderMessagesWrapper();
      }
    }
    if (channelIsLoading) {
      let obj4 = { style: tmp.empty, title: intl.string(tmp3(1114).t.ai6Lbr), body: intl2.string(tmp3(1114).t["LTr+x9"]) };
      const EmptyState = tmp3(1189).EmptyState;
      intl = tmp3(1114).intl;
      intl2 = tmp3(1114).intl;
      tmp19Result2 = tmp19(EmptyState, obj4);
      const tmp10Result4 = channelId(9);
      tmp10Result4.setInterstitial("EmptyState");
    } else if (channel.isDirectory()) {
      let obj5 = { channel, guildId };
      tmp19Result2 = tmp19(tmp10(14188), obj5);
      const tmp10Result5 = channelId(9);
      tmp10Result5.setInterstitial("GuildDirectory");
    } else if (channel.isForumLikeChannel()) {
      let obj6 = { channel };
      tmp19Result2 = tmp19(tmp10(14328), obj6);
      const tmp10Result6 = channelId(9);
      tmp10Result6.setInterstitial("ForumChannel");
    } else {
      tmp19Result2 = renderMessagesWrapper();
    }
    result = tmp19Result2;
  }
  items10[2] = result;
  return tmp17(tmp18, obj3);
});
let result = size.fileFinishedImporting("modules/chat/native/ChatView.tsx");

export default memoResult;
