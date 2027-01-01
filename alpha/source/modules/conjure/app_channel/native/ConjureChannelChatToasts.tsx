// Module ID: 19998
// Function ID: 19999
// Name: ConjureChannelChatToasts
// Dependencies: [19, 17, 21, 5398, 575, 1114, 5599, 7025, 1189, 5926, 19999, 2]
// Exports: default

// Module 19998 (ConjureChannelChatToasts)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import native from "native" /* 1189 */;
import UserUtils from "UserUtils" /* 5599 */;
import Text_Text from "Text/Text" /* 5926 */;
import useConjureChatToastMessagesDefault from "useConjureChatToastMessages" /* 19999 */;
import react from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5398 */;
import size from "module_2" /* 2 */;

let hasOwnProperty;
let metroRequire;
let obj2;
let obj3;
let rect;
function ChatToast(message) {
  let Card;
  let items1;
  let items2;
  let obj3;
  message = message.message;
  const onOpenChat = message.onOpenChat;
  const tmp = closure_7();
  const obj = UserUtils;
  const str = message.content;
  const name = obj.useName(message.author);
  const str2 = str.replace(/\s+/g, " ");
  let trimmed = str2.trim();
  if ("" === trimmed) {
    let stringResult;
    if (message.stickerItems.length > 0) {
      const intl2 = tmp2(1114).intl;
      stringResult = intl2.string(tmp2(1114).t.kHdYCW);
    } else {
      const intl = tmp2(1114).intl;
      stringResult = intl.string(tmp2(1114).t["6hGo0c"]);
    }
    trimmed = stringResult;
  }
  const items = [message, onOpenChat];
  const obj2 = { style: tmp.opaque, children: metroRequire(Card, obj3) };
  const callback = react.useCallback(() => onOpenChat(message), items);
  obj3 = { variant: "primary", shadow: "high", border: "subtle", style: tmp.card, onPress: callback, children: items1 };
  Card = tmp2(7025).Card;
  const obj4 = { size: native.AvatarSizes.SMALL, user: message.author, guildId: "t" };
  const Avatar = tmp2(1189).Avatar;
  items1 = [hasOwnProperty(Avatar, obj4), ];
  const obj5 = { style: tmp.body, children: items2 };
  items2 = [hasOwnProperty(Text_Text.Text, { variant: "body-xs/semibold", color: "text-default", lineClamp: 1, children: name }), hasOwnProperty(Text_Text.Text, { variant: "body-sm/normal", color: "text-default", lineClamp: 1, children: trimmed })];
  items1[1] = metroRequire(View, obj5);
  return hasOwnProperty(View, obj2);
}
const View = react_native.View;
({ jsx: hasOwnProperty, jsxs: metroRequire } = Fragment);
let createStyles = createStyles_mod;
let obj = { column: rect, opaque: obj2, card: obj3, body: { flex: 1 } };
rect = { position: "absolute", zIndex: 10, top: nativeDefault.space.PX_8, right: nativeDefault.space.PX_12, left: nativeDefault.space.PX_12, alignItems: "flex-end", gap: nativeDefault.space.PX_8 };
createStyles = createStyles.createStyles;
obj2 = { width: 304, maxWidth: "100%", backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH, borderRadius: nativeDefault.modules.mobile.CARD_DEFAULT_RADIUS };
obj3 = { padding: nativeDefault.space.PX_8, flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8 };
let closure_7 = createStyles(obj);
const result = size.fileFinishedImporting("modules/conjure/app_channel/native/ConjureChannelChatToasts.tsx");

export default function ConjureChannelChatToasts(topInset) {
  let items;
  let tmp4;
  let num = topInset.topInset;
  const channelId = topInset.channelId;
  if (num === undefined) {
    num = 0;
  }
  let num2 = topInset.leftInset;
  if (num2 === undefined) {
    num2 = 0;
  }
  let num3 = topInset.rightInset;
  if (num3 === undefined) {
    num3 = 0;
  }
  const onOpenChat = topInset.onOpenChat;
  const tmp = closure_7();
  const arr = useConjureChatToastMessagesDefault(channelId, true);
  if (0 === arr.length) {
    return null;
  } else {
    if (num <= 0) {
      const obj2 = {
        style: items,
        pointerEvents: "box-none",
        accessibilityLiveRegion: "polite",
        children: arr.map((message) => {
              const obj = { message, onOpenChat };
              return hasOwnProperty(ChatToast, obj, message.id);
            })
      };
      items = [tmp.column, tmp4];
      return closure_5(View, obj2);
    }
    let tmp5;
    if (num > 0) {
      let obj = { top: num + nativeDefault.space.PX_8 };
      tmp5 = obj;
    }
    const obj3 = {};
    const merged = Object.assign(tmp5);
    let tmp9;
    if (num2 > 0) {
      tmp9 = { left: num2 + nativeDefault.space.PX_12 };
      const obj4 = { left: num2 + nativeDefault.space.PX_12 };
    }
    const merged1 = Object.assign(tmp9);
    let tmp13;
    if (num3 > 0) {
      tmp13 = { right: num3 + nativeDefault.space.PX_12 };
      const obj5 = { right: num3 + nativeDefault.space.PX_12 };
    }
    const merged2 = Object.assign(tmp13);
    tmp4 = obj3;
  }
};
