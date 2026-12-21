// Module ID: 19544
// Function ID: 19545
// Name: ConjureRepliedMessage
// Dependencies: [19, 17, 21, 19536, 5299, 575, 12244, 5499, 1114, 4434, 19451, 11057, 19465, 19545, 1189, 5827, 19551, 2]
// Exports: default

// Module 19544 (ConjureRepliedMessage)
import nativeDefault from "native" /* 575 */;
import _modDef4434 from "module_4434" /* 4434 */;
import ConjureDesignFeedback from "ConjureDesignFeedback" /* 19451 */;
import ConjureNativeStatusLine from "ConjureNativeStatusLine" /* 19536 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5299 */;
import size from "module_2" /* 2 */;

let closure_4;
let hasOwnProperty;
let metroImportDefault;
let metroRequire;
let obj2;
let rect;
let tmp18;
const ConjureSelectedMentionDefault = tmp18(19551);
({ Pressable: closure_4, View: hasOwnProperty } = react_native);
({ jsx: metroRequire, jsxs: metroImportDefault } = Fragment);
const diff = ConjureNativeStatusLine.MESSAGE_EDGE_INSET + ConjureNativeStatusLine.MESSAGE_AVATAR_SIZE / 2 - 1;
const diff1 = ConjureNativeStatusLine.MESSAGE_CONTENT_INSET - 4 - diff;
let createStyles = createStyles_mod;
let obj = { root: obj2, spine: rect, avatar: { marginRight: 4 }, name: { flexShrink: 0, marginRight: 4, maxWidth: "40%" }, content: { flex: 1 } };
obj2 = { marginLeft: diff - ConjureNativeStatusLine.MESSAGE_CONTENT_INSET, paddingLeft: diff1 + 4, height: 20, flexDirection: "row", alignItems: "flex-start" };
createStyles = createStyles.createStyles;
rect = { position: "absolute", left: 0, top: 9, bottom: 0, width: diff1, borderTopWidth: 2, borderLeftWidth: 2, borderColor: nativeDefault.colors.SPINE_DEFAULT, borderTopLeftRadius: Math.round(0.25 * diff1) };
let closure_8 = createStyles(obj);
const result = size.fileFinishedImporting("modules/conjure/chat/native/ConjureRepliedMessage.tsx");

export default function ConjureRepliedMessage(replied) {
  let ConjureUserAvatar;
  let intl2;
  let items1;
  let items2;
  let obj5;
  let str;
  let tmp19Result;
  replied = replied.replied;
  const onJump = replied.onJump;
  const tmp = closure_8();
  let userId;
  const useMessageAuthorUser = replied(12244).useMessageAuthorUser;
  replied(12244);
  if ("assistant" !== replied.role) {
    userId = replied.userId;
  }
  const messageAuthorUser = useMessageAuthorUser(userId);
  const tmp3Result = replied(5499);
  const name = tmp3Result.useName(messageAuthorUser);
  if ("assistant" === replied.role) {
    const intl = tmp3(1114).intl;
    str = intl.string(_modDef4434.uk6jhJ);
  } else {
    str = name;
    if (name == null) {
      str = "";
    }
  }
  const items = [replied.content];
  const memo = react.useMemo(() => {
    const obj = ConjureDesignFeedback;
    return obj.parseConjureDesignRemark(replied.content);
  }, items);
  let body;
  const stripConjureDeepLinks = replied(11057).stripConjureDeepLinks;
  replied(11057);
  if (memo != null) {
    body = memo.body;
  }
  if (body == null) {
    body = replied.content;
  }
  const str2 = stripConjureDeepLinks(body);
  const str3 = str2.replace(/\s+/g, " ");
  const trimmed = str3.trim();
  const tmp3Result4 = replied(19465);
  let conjureMentionNames = tmp3Result4.useConjureMentionNames(trimmed);
  if ("" === conjureMentionNames) {
    let str4 = replied.previewFallback;
    if (str4 == null) {
      str4 = "";
    }
    conjureMentionNames = str4;
  }
  let obj = { style: tmp.root, onPress: onJump, disabled: null == onJump, accessibilityRole: "button", accessibilityLabel: intl2.formatToPlainString(_modDef4434.K0046m, { name: str, content: conjureMentionNames }), children: items1 };
  intl2 = tmp3(1114).intl;
  items1 = [, , , ];
  const obj2 = { style: tmp.spine };
  items1[0] = closure_6(closure_5, obj2);
  const tmp17 = closure_4;
  if ("assistant" === replied.role) {
    const obj3 = { style: tmp.avatar, children: closure_6(replied(19545).ConjureAvatar, { size: 16 }) };
    tmp19Result = tmp19(tmp20, obj3);
  } else {
    tmp19Result = null;
    if (null != messageAuthorUser) {
      const obj4 = { style: tmp.avatar, children: closure_6(ConjureUserAvatar, obj5) };
      obj5 = { userId: replied.userId, size: replied(1189).AvatarSizes.SIZE_16 };
      ConjureUserAvatar = tmp3(19545).ConjureUserAvatar;
      tmp19Result = tmp19(tmp20, obj4);
    }
  }
  items1[1] = tmp19Result;
  let str5 = "text-default";
  const Text = tmp3(5827).Text;
  if ("assistant" === replied.role) {
    str5 = "text-brand";
  }
  const obj6 = { variant: "body-xs/semibold", color: str5, style: tmp.name, lineClamp: 1, children: str };
  items1[2] = closure_6(Text, obj6);
  let tmp19Result2 = null;
  const obj7 = { variant: "body-xs/medium", color: "interactive-text-default", style: tmp.content, lineClamp: 1, children: items2 };
  const Text2 = tmp3(5827).Text;
  if (null != memo) {
    const obj8 = { label: memo.label, variant: "body-xs/medium" };
    tmp19Result2 = tmp19(ConjureSelectedMentionDefault, obj8);
  }
  items2 = [tmp19Result2, , ];
  let str6 = null;
  if (null != memo) {
    str6 = null;
    if ("" !== conjureMentionNames) {
      str6 = " ";
    }
  }
  items2[1] = str6;
  items2[2] = conjureMentionNames;
  items1[3] = closure_7(Text2, obj7);
  return closure_7(tmp17, obj);
};
export const REPLY_PREVIEW_HEIGHT = 20;
