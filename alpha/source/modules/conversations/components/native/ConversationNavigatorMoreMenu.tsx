// Module ID: 11928
// Function ID: 11929
// Name: ConversationNavigatorMoreMenu
// Dependencies: [19, 17, 8393, 11837, 21, 5204, 575, 504, 1113, 11929, 11917, 11921, 5915, 11931, 5930, 7661, 11916, 10011, 8059, 7867, 2]
// Exports: default

// Module 11928 (ConversationNavigatorMoreMenu)
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;
import nativeDefault from "native" /* 575 */;
import intl4 from "intl" /* 1113 */;
import LinkIcon from "LinkIcon" /* 5930 */;
import MoreHorizontalIcon from "MoreHorizontalIcon" /* 7867 */;
import IconButton2 from "IconButton" /* 8059 */;
import ThumbsUpIcon from "ThumbsUpIcon" /* 11929 */;
import ThumbsDownIcon from "ThumbsDownIcon" /* 11931 */;
import react_mod from "react" /* 19 */;
import ConversationStore from "ConversationStore" /* 8393 */;
import SelectedConversationStore from "SelectedConversationStore" /* 11837 */;
import createStyles from "createStyles" /* 5204 */;
import size from "module_2" /* 2 */;

let obj2;
let react = react_mod;
const View = react_native.View;
const jsx = Fragment.jsx;
let obj = { container: obj2 };
obj2 = { paddingHorizontal: nativeDefault.space.PX_12 };
let closure_7 = createStyles.createStyles(obj);
let result = size.fileFinishedImporting("modules/conversations/components/native/ConversationNavigatorMoreMenu.tsx");

export default function ConversationNavigatorMoreMenu(channelId) {
  let container;
  channelId = channelId.channelId;
  const conversationId = channelId.conversationId;
  react = closure_7();
  let obj = channelId(conversationId[7]);
  let items = [SelectedConversationStore, ConversationStore];
  let items1 = [channelId, conversationId];
  const stateFromStores = obj.useStateFromStores(items, () => {
    const conversation = ConversationStore.getConversation(SelectedConversationStore.getSelectedConversationId(channelId));
    let id;
    if (conversation != null) {
      id = conversation.id;
    }
    let tmp3 = null;
    if (id === conversationId) {
      tmp3 = conversation;
    }
    return tmp3;
  }, items1);
  const items2 = [channelId, conversationId, stateFromStores];
  const memo = react.useMemo(() => {
    let intl;
    let intl2;
    let intl3;
    let obj = {
      label: intl.string(intl4.t["7iRs51"]),
      IconComponent: ThumbsUpIcon.ThumbsUpIcon,
      action() {
        const obj = channelId(conversationId[10]);
        const result = obj.setConversationFeedbackRating(channelId, conversationId, "up");
        const ConversationsAnalytics = channelId(conversationId[11]).ConversationsAnalytics;
        const obj2 = { channelId, conversationId, isThumbsUp: true, isFocusMode: true };
        ConversationsAnalytics.trackThumbsClicked(obj2);
        const obj3 = channelId(conversationId[12]);
        obj3.presentFeedbackSent();
      }
    };
    intl = intl4.intl;
    const items = [obj, ];
    let obj2 = {
      label: intl2.string(intl4.t.uNGhdg),
      IconComponent: ThumbsDownIcon.ThumbsDownIcon,
      action() {
        const obj = channelId(conversationId[10]);
        const result = obj.setConversationFeedbackRating(channelId, conversationId, "down");
        const ConversationsAnalytics = channelId(conversationId[11]).ConversationsAnalytics;
        const obj2 = { channelId, conversationId, isThumbsUp: false, isFocusMode: true };
        ConversationsAnalytics.trackThumbsClicked(obj2);
        const obj3 = channelId(conversationId[12]);
        obj3.presentFeedbackSent();
      }
    };
    intl2 = intl4.intl;
    items[1] = obj2;
    let tmp4 = items;
    if (null != stateFromStores) {
      const items1 = [];
      let obj3 = {
        label: intl3.string(intl4.t.WqhZss),
        IconComponent: LinkIcon.LinkIcon,
        action() {
            const copy = channelId(conversationId[15]).copy;
            channelId(conversationId[15]);
            const obj = channelId(conversationId[16]);
            copy(obj.getConversationPermalink(stateFromStores));
            const obj2 = channelId(conversationId[12]);
            obj2.presentLinkCopied();
          }
      };
      const arraySpreadResult = HermesBuiltin.arraySpread(items1, items, 0);
      intl3 = tmp2(1113).intl;
      items1[arraySpreadResult] = obj3;
      tmp4 = items1;
    }
    return tmp4;
  }, items2);
  return jsx(channelId(conversationId[17]).ContextMenu, {
    items: memo,
    children(ref) {
      let intl;
      const merged = Object.assign(ref, Object.assign({ ref: 0 }));
      ({ size: "sm", variant: "tertiary", accessibilityLabel: intl.string(intl4.t["6Ic4Ev"]), icon: jsx(MoreHorizontalIcon.MoreHorizontalIcon, { size: "sm" }) });
      const IconButton = IconButton2.IconButton;
      const merged1 = Object.assign(merged);
      intl = intl4.intl;
      return <View style={container.container} ref={arg0.ref}>{null}</View>;
    }
  });
};
