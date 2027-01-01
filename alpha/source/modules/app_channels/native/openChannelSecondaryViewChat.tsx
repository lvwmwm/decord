// Module ID: 9310
// Function ID: 9311
// Name: openChannelSecondaryViewChat
// Dependencies: [19, 5250, 9311, 1071, 5544, 5543, 9247, 1510, 572, 2]
// Exports: default, getChannelSecondaryViewChatIndex, presentChannelSecondaryViewChat, useDismissChannelSecondaryViewChatOnFrameDeepLink

// Module 9310 (openChannelSecondaryViewChat)
import DispatcherDefault from "Dispatcher" /* 572 */;
import NavigationRouteUtils from "NavigationRouteUtils" /* 5543 */;
import RootNavigationRef from "RootNavigationRef" /* 5544 */;
import MessageManagerDefault from "MessageManager" /* 9247 */;
import react from "react" /* 19 */;
import ChannelStore from "ChannelStore" /* 5250 */;
import AppChannelInlineChatStore from "AppChannelInlineChatStore" /* 9311 */;
import Constants from "Constants" /* 1071 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, importDefault;

let hasOwnProperty;
let metroImportAll;
let metroImportDefault;
let metroRequire;
const f99071 = (item) => {
  const obj = NavigationRouteUtils;
  const result = obj.coerceChannelSecondaryViewChatRoute(item);
  let channelId;
  if (result != null) {
    channelId = result.params.channelId;
  }
  return channelId === id;
};
const f99072 = () => {
  const obj = RootNavigationRef;
  const rootNavigationRef = obj.getRootNavigationRef();
  if (rootNavigationRef != null) {
    const obj2 = { guildId, channelId };
    rootNavigationRef.navigate("channel-secondary-view-chat", obj2, { pop: true });
  }
};
function dismissChannelSecondaryViewChat(id) {
  closure_5(id);
  let obj = require("RootNavigationRef");
  const rootNavigationRef = obj.getRootNavigationRef();
  const tmp2 = _require;
  _require = id;
  const obj3 = require("RootNavigationRef");
  const rootNavigationRef1 = obj3.getRootNavigationRef();
  let num = -1;
  if (null != rootNavigationRef1) {
    num = -1;
    if (rootNavigationRef1.isReady()) {
      const routes = rootNavigationRef1.getRootState().routes;
      num = routes.findIndex(f99071);
    }
  }
  if (null != rootNavigationRef) {
    if (-1 !== num) {
      const rootState = rootNavigationRef.getRootState();
      const dispatch = rootNavigationRef.dispatch;
      const obj2 = { target: rootState.key };
      const StackActions = tmp2(1510).StackActions;
      const merged = Object.assign(StackActions.pop(rootState.routes.length - num));
      dispatch(obj2);
    }
  }
}
({ closeAppChannelInlineChat: hasOwnProperty, openAppChannelInlineChat: metroRequire } = AppChannelInlineChatStore);
({ ChannelTypes: metroImportDefault, ME: metroImportAll } = Constants);
let result = size.fileFinishedImporting("modules/app_channels/native/openChannelSecondaryViewChat.tsx");

export default function openChannelSecondaryViewChat(guildId, channelId) {
  let tmp3 = null;
  const fetchMessages = MessageManagerDefault.fetchMessages;
  if (guildId !== closure_8) {
    tmp3 = guildId;
  }
  let obj = { guildId: tmp3, channelId };
  const messages = fetchMessages(obj);
  _require = guildId;
  importDefault = channelId;
  let obj2 = ChannelStore;
  let basicChannel = ChannelStore.getBasicChannel(channelId);
  if (basicChannel == null) {
    basicChannel = obj2.getChannel(channelId);
  }
  let type;
  if (basicChannel != null) {
    type = basicChannel.type;
  }
  if (type === constants.GUILD_APP) {
    closure_6(channelId);
  } else {
    const obj3 = require("RootNavigationRef");
    const result = obj3.runWhenRootNavigationReady(f99072);
  }
};
export function getChannelSecondaryViewChatIndex(channelId) {
  _require = channelId;
  const obj = require("RootNavigationRef");
  const rootNavigationRef = obj.getRootNavigationRef();
  let num = -1;
  if (null != rootNavigationRef) {
    num = -1;
    if (rootNavigationRef.isReady()) {
      const routes = rootNavigationRef.getRootState().routes;
      num = routes.findIndex(f99071);
    }
  }
  return num;
}
export function presentChannelSecondaryViewChat(guildId, channelId) {
  _require = guildId;
  let closure_1 = channelId;
  let basicChannel = ChannelStore.getBasicChannel(channelId);
  const obj = ChannelStore;
  if (basicChannel == null) {
    basicChannel = obj.getChannel(channelId);
  }
  let type;
  if (basicChannel != null) {
    type = basicChannel.type;
  }
  if (type === constants.GUILD_APP) {
    closure_6(channelId);
  } else {
    const obj2 = require("RootNavigationRef");
    const result = obj2.runWhenRootNavigationReady(f99072);
  }
}
export { dismissChannelSecondaryViewChat };
export function useDismissChannelSecondaryViewChatOnFrameDeepLink(channelId) {
  let closure_0 = channelId;
  const items = [channelId];
  const effect = react.useEffect(() => {
    function handleFrameDeepLinkQueued(channelId) {
      if (channelId.channelId === handleFrameDeepLinkQueued) {
        dismissChannelSecondaryViewChat(tmp);
      }
    }
    if (null != handleFrameDeepLinkQueued) {
      const tmp = importDefault;
      let obj = DispatcherDefault;
      const subscription = obj.subscribe("FRAME_DEEP_LINK_QUEUED", handleFrameDeepLinkQueued);
      return () => {
        const obj = DispatcherDefault;
        obj.unsubscribe("FRAME_DEEP_LINK_QUEUED", handleFrameDeepLinkQueued);
      };
    }
  }, items);
}
