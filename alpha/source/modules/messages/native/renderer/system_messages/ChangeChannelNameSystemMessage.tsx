// Module ID: 8669
// Function ID: 8670
// Name: ChangeChannelNameSystemMessage
// Dependencies: [5250, 8639, 8646, 8648, 1114, 8650, 8653, 2]
// Exports: createChangeChannelNameSystemMessage

// Module 8669 (ChangeChannelNameSystemMessage)
import intl3 from "intl" /* 1114 */;
import resolveMessageContentColorsDefault from "resolveMessageContentColors" /* 8639 */;
import useAuthorWithProcessedColor from "useAuthorWithProcessedColor" /* 8646 */;
import formatUsernameOnClickDefault from "formatUsernameOnClick" /* 8648 */;
import MessageAccessibilityActions from "MessageAccessibilityActions" /* 8653 */;
import ChannelStore from "ChannelStore" /* 5250 */;
import size from "module_2" /* 2 */;

let tmp2;
const createCommonMessageDefault = tmp2(8650);
const result = size.fileFinishedImporting("modules/messages/native/renderer/system_messages/ChangeChannelNameSystemMessage.tsx");

export function createChangeChannelNameSystemMessage(message) {
  let formatToPartsResult;
  let intl2;
  let items;
  let obj3;
  let rk0be9;
  let roleStyle;
  let theme;
  message = message.message;
  ({ theme, roleStyle } = message);
  const tmp4 = resolveMessageContentColorsDefault(theme);
  const obj = useAuthorWithProcessedColor;
  const messageAuthorWithProcessedColor = obj.getMessageAuthorWithProcessedColor(message);
  const tmp7 = formatUsernameOnClickDefault({ message, author: messageAuthorWithProcessedColor, roleStyle });
  const channel = ChannelStore.getChannel(message.channel_id);
  let flag;
  if (channel != null) {
    const isGroupDM = channel.isGroupDM;
    if (isGroupDM != null) {
      flag = isGroupDM();
    }
  }
  if (flag == null) {
    flag = false;
  }
  let flag2;
  if (channel != null) {
    const isThread = channel.isThread;
    if (isThread != null) {
      flag2 = isThread();
    }
  }
  if (flag2 == null) {
    flag2 = false;
  }
  if ("" === message.content) {
    rk0be9 = tmp5(1114).t.hToFyf;
  } else {
    rk0be9 = tmp5(1114).t.rk0be9;
  }
  const tmp9 = createCommonMessageDefault(message);
  const intl = tmp5(1114).intl;
  const formatToParts = intl.formatToParts;
  if (flag) {
    let linkColor;
    const obj2 = { username: messageAuthorWithProcessedColor.nick, usernameOnClick: tmp7, channelName: message.content, onEditGroup: obj3 };
    if (tmp4 != null) {
      linkColor = tmp4.linkColor;
    }
    obj3 = { action: "bindOpenGdmCustomizeActionSheet", linkColor, messageChannelId: message.channel_id };
    formatToPartsResult = formatToParts(rk0be9, obj2);
  } else {
    let prop;
    const isForumPost = message.isForumPost;
    const t = tmp5(1114).t;
    if (isForumPost) {
      prop = t["qa0e/n"];
    } else {
      prop = flag2 ? t.yREUp4 : t.XCPMEG;
    }
    const obj4 = { username: messageAuthorWithProcessedColor.nick, usernameOnClick: tmp7, channelName: message.content };
    formatToPartsResult = formatToParts(prop, obj4);
  }
  const obj5 = { content: formatToPartsResult };
  const merged = Object.assign(tmp9);
  let tmp14;
  if (flag) {
    let accessibilityActions = tmp9.accessibilityActions;
    if (accessibilityActions == null) {
      accessibilityActions = [];
    }
    const obj6 = { accessibilityActions: items };
    items = [];
    const obj7 = { label: intl2.string(intl3.t["5Q9+/L"]), name: MessageAccessibilityActions.MessageAccessibilityAction.EDIT_GDM };
    const arraySpreadResult = HermesBuiltin.arraySpread(items, accessibilityActions, 0);
    intl2 = tmp5(1114).intl;
    items[arraySpreadResult] = obj7;
    tmp14 = obj6;
  }
  const merged1 = Object.assign(tmp14);
  return obj5;
}
