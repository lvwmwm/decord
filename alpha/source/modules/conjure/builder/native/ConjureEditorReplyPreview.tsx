// Module ID: 19616
// Function ID: 19617
// Name: ConjureEditorReplyPreview
// Dependencies: [32, 19, 17, 7978, 21, 671, 575, 5398, 11180, 7979, 19617, 1662, 1114, 4499, 5952, 5925, 8279, 504, 7992, 5405, 2]
// Exports: default

// Module 19616 (ConjureEditorReplyPreview)
import nativeDefault from "native" /* 575 */;
import _mod1662 from "module_1662" /* 1662 */;
import _modDef4499 from "module_4499" /* 4499 */;
import shared from "shared" /* 5405 */;
import Text_Text from "Text/Text" /* 5925 */;
import LinearGradientDefault from "LinearGradient" /* 5952 */;
import conjureChatTurns from "conjureChatTurns" /* 7979 */;
import inlineStyles from "inlineStyles" /* 8279 */;
import conjureFileMentions from "conjureFileMentions" /* 11180 */;
import conjureMentions from "conjureMentions" /* 19617 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import ConjureChatStore from "ConjureChatStore" /* 7978 */;
import Fragment from "Fragment" /* 21 */;
import module_671_mod from "module_671" /* 671 */;
import createStyles from "createStyles" /* 5398 */;
import size_mod from "module_2" /* 2 */;

const _modDef1662 = _mod1662;
const inlineStylesDefault = inlineStyles;

let c10;
let c9;
let hasOwnProperty;
let metroImportDefault;
let metroRequire;
function isReadableAssistantMessage(role) {
  let tmp = "assistant" === role.role && !role.interrupted;
  if (tmp) {
    const str = role.content;
    const str3 = str.replace(conjureFileMentions.CONJURE_FILE_MENTION, "");
    const str5 = str3.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1");
    const str6 = str5.replace(/[`*_~]+/g, "");
    const str8 = str6.replace(/\s+/g, " ");
    tmp = "" !== str8.trim();
  }
  return tmp;
}
function isSettledReadableAssistantMessage(role) {
  let turnSettledResult = "assistant" === role.role && !role.interrupted;
  if (turnSettledResult) {
    const str = role.content;
    const str3 = str.replace(conjureFileMentions.CONJURE_FILE_MENTION, "");
    const str5 = str3.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1");
    const str6 = str5.replace(/[`*_~]+/g, "");
    const str8 = str6.replace(/\s+/g, " ");
    turnSettledResult = "" !== str8.trim();
  }
  if (turnSettledResult) {
    const obj = conjureChatTurns;
    turnSettledResult = obj.turnSettled(role);
  }
  return turnSettledResult;
}
function ReplyBubble(depthFromNewest) {
  let FadeInDown;
  let FadeOutDown;
  let intl;
  let item;
  let items1;
  let items2;
  let obj3;
  let obj7;
  let onOpenChat;
  let tmp7Result;
  let tmp9;
  depthFromNewest = depthFromNewest.depthFromNewest;
  let newest;
  ({ item, onOpenChat } = depthFromNewest);
  const tmp = closure_16(depthFromNewest.bottomOffset);
  let closure_0 = tmp;
  const obj = conjureMentions;
  const conjureMentionNames = obj.useConjureMentionNames(item.text);
  if (0 === depthFromNewest) {
    newest = tmp.newest;
  } else {
    newest = 1 === depthFromNewest ? tmp.olderOne : tmp.olderTwo;
  }
  const obj2 = { entering: FadeInDown.duration(180), exiting: FadeOutDown.duration(140), layout: _mod1662.LinearTransition, style: tmp.bubbleItem, children: authStore(tmp9, obj3) };
  const View = _modDef1662.View;
  FadeInDown = tmp2(1662).FadeInDown;
  FadeOutDown = tmp2(1662).FadeOutDown;
  obj3 = {
    onPress: onOpenChat,
    accessibilityRole: "button",
    accessibilityLabel: conjureMentionNames,
    accessibilityHint: intl.string(_modDef4499.Xgqbtc),
    style(pressed) {
      let bubblePressed = pressed.pressed;
      items = [closure_0.bubbleShadow, newest, ];
      if (bubblePressed) {
        bubblePressed = closure_0.bubblePressed;
      }
      items[2] = bubblePressed;
      return items;
    },
    children: items2
  };
  intl = tmp2(1114).intl;
  items = [tmp.bubble, ];
  const obj4 = { style: items, children: items1 };
  const tmp11 = 0 === depthFromNewest && tmp.bubbleWithTail;
  items[1] = tmp11;
  items1 = [, ];
  const obj5 = { colors: items, start, end, style: metroRequire.absoluteFill };
  items1[0] = React4(LinearGradientDefault, obj5);
  items1[1] = React4(Text_Text.Text, { variant: "body-sm/medium", color: "text-overlay-light", lineClamp: 2, children: conjureMentionNames });
  items2 = [authStore(metroImportDefault, obj4), ];
  let tmp6Result = null;
  tmp9 = hasOwnProperty;
  if (0 === depthFromNewest) {
    const obj6 = { style: tmp.tailWrap, pointerEvents: "none", importantForAccessibility: "no-hide-descendants", children: React4(tmp7Result, size) };
    size = { width: 18, height: 11, viewBox: "0 0 18 11", children: React4(inlineStyles.Path, obj7) };
    obj7 = { d: "M 0 0 C 5 0 11 4 16 10.5 C 14.5 5 15 1.5 18 0 Z", fill: hexResult };
    tmp7Result = inlineStylesDefault;
    tmp6Result = tmp6(tmp10, obj6);
  }
  items2[1] = tmp6Result;
  return React4(View, obj2);
}
({ Pressable: hasOwnProperty, StyleSheet: metroRequire, View: metroImportDefault } = react_native);
({ jsx: c9, jsxs: c10 } = Fragment);
let closure_11 = [1, 0.78, 0.56];
const start = { x: 0, y: 0 };
const end = { x: 1, y: 1 };
let module_671 = module_671_mod;
const importDefaultResultResult = module_671(nativeDefault.unsafe_rawColors.ILLO_PINK_40);
const darkenResult = importDefaultResultResult.darken(1.25);
const hexResult = darkenResult.hex();
module_671 = module_671_mod;
let items = [, , ];
const importDefaultResult1Result = module_671(nativeDefault.unsafe_rawColors.BRAND_500);
const darkenResult1 = importDefaultResult1Result.darken(0.35);
items[0] = darkenResult1.hex();
module_671 = module_671_mod;
const importDefaultResult2Result = module_671(nativeDefault.unsafe_rawColors.ILLO_PURPLE_40);
const darkenResult2 = importDefaultResult2Result.darken(0.75);
items[1] = darkenResult2.hex();
items[2] = hexResult;
let closure_16 = createStyles.createStyles((bottom) => {
  let obj6;
  let rect;
  const obj = { stack: rect, bubbleItem: { maxWidth: "100%", alignItems: "flex-end" }, bubbleShadow: { shadowColor: nativeDefault.unsafe_rawColors.BLACK, shadowOpacity: 0.38, shadowRadius: 8, shadowOffset: { width: 0, height: 3 }, elevation: 6 }, bubblePressed: { opacity: 0.85 }, bubble: { borderRadius: nativeDefault.radii.lg, paddingHorizontal: nativeDefault.space.PX_12, paddingVertical: nativeDefault.space.PX_8, overflow: "hidden" }, bubbleWithTail: { borderBottomRightRadius: nativeDefault.radii.md }, tailWrap: { alignSelf: "flex-end", marginRight: nativeDefault.space.PX_8, marginTop: -1 }, newest: obj6, olderOne: { opacity: closure_11[1] }, olderTwo: { opacity: closure_11[2] } };
  rect = { position: "absolute", left: nativeDefault.space.PX_64, right: nativeDefault.space.PX_16, bottom, alignItems: "flex-end", gap: nativeDefault.space.PX_6 };
  ({ shadowColor: nativeDefault.unsafe_rawColors.BLACK, shadowOpacity: 0.38, shadowRadius: 8, shadowOffset: { width: 0, height: 3 }, elevation: 6 });
  ({ borderRadius: nativeDefault.radii.lg, paddingHorizontal: nativeDefault.space.PX_12, paddingVertical: nativeDefault.space.PX_8, overflow: "hidden" });
  ({ borderBottomRightRadius: nativeDefault.radii.md });
  obj6 = { opacity: closure_11[0] };
  ({ alignSelf: "flex-end", marginRight: nativeDefault.space.PX_8, marginTop: -1 });
  return obj;
});
let size = size_mod;
const result = size.fileFinishedImporting("modules/conjure/builder/native/ConjureEditorReplyPreview.tsx");

export default function ConjureEditorReplyPreview(projectId) {
  let chatOpen;
  let hidden;
  projectId = projectId.projectId;
  const bottomOffset = projectId.bottomOffset;
  ({ chatOpen, hidden } = projectId);
  const onOpenChat = projectId.onOpenChat;
  let num;
  let first;
  let memo;
  let ref;
  let closure_12;
  let tmp = closure_16(bottomOffset);
  let obj = projectId(hidden[17]);
  items = [num];
  let items1 = [projectId];
  const stateFromStores = obj.useStateFromStores(items, () => ConjureChatStore.getMessages(projectId), items1);
  let items2 = [num];
  let items3 = [projectId];
  const obj3 = projectId(hidden[17]);
  const stateFromStores1 = obj3.useStateFromStores(items2, () => ConjureChatStore.getTurnSummary(projectId), items3);
  const obj4 = projectId(hidden[18]);
  const isConjureProjectUnread = obj4.useIsConjureProjectUnread(projectId);
  let findLastResult = stateFromStores.findLast(isSettledReadableAssistantMessage);
  let id;
  if (findLastResult != null) {
    id = findLastResult.id;
  }
  if (id == null) {
    id = null;
  }
  num = undefined;
  if (stateFromStores1 != null) {
    num = stateFromStores1.nonce;
  }
  if (num == null) {
    num = 0;
  }
  let tmp6 = onOpenChat(stateFromStores.useState(() => {
    let tmp2 = null;
    if (!isConjureProjectUnread) {
      tmp2 = id;
    }
    const obj = { seenId: tmp2, summaryNonce: num, initialized: tmp3, prevUnread: isConjureProjectUnread };
    return obj;
  }), 2);
  first = tmp6[0];
  let tmp9 = first.prevUnread && !isConjureProjectUnread;
  const tmp10 = !first.initialized && !isConjureProjectUnread && null != id;
  if (chatOpen) {
    chatOpen = first.seenId !== id || first.summaryNonce !== num || !first.initialized;
    const tmp11 = first.seenId !== id || first.summaryNonce !== num || !first.initialized;
  }
  if (!tmp9) {
    if (!tmp10) {
      if (!chatOpen) {
        if (first.prevUnread !== isConjureProjectUnread) {
          tmp6[1]((arg0) => {
            const obj = { prevUnread: isConjureProjectUnread };
            const merged = Object.assign(arg0);
            return obj;
          });
        }
      }
      let items4 = [hidden, isConjureProjectUnread, stateFromStores, , , ];
      ({ seenId: arr5[3], summaryNonce: arr5[4] } = first);
      items4[5] = stateFromStores1;
      memo = obj5.useMemo(() => {
        let str10;
        const f121395 = (role) => "user" === role.role;
        const tmp = hidden;
        if (tmp) {
          items = [];
        } else {
          let found;
          const seenId = first.seenId;
          const items1 = [];
          const summaryNonce = first.summaryNonce;
          if (null != seenId) {
            const findLastIndexResult = stateFromStores.findLastIndex((id) => id.id === seenId);
            if (-1 !== findLastIndexResult) {
              const substr = arr.slice(findLastIndexResult + 1);
              found = substr.filter(isReadableAssistantMessage);
            } else {
              found = items1;
              if (isConjureProjectUnread) {
                const substr1 = arr.slice(arr.findLastIndex(f121395) + 1);
                let found1 = substr1.filter(isReadableAssistantMessage);
                const tmp9 = isReadableAssistantMessage;
                if (found1.length <= 0) {
                  let items3;
                  const findLastResult = stateFromStores.findLast(tmp9);
                  if (null != findLastResult) {
                    const items2 = [findLastResult];
                    items3 = items2;
                  } else {
                    items3 = [];
                  }
                  found1 = items3;
                }
                found = found1;
              }
            }
          } else {
            found = items1;
            if (isConjureProjectUnread) {
              const substr2 = arr.slice(arr.findLastIndex(f121395) + 1);
              let found2 = substr2.filter(isReadableAssistantMessage);
              const tmp6 = isReadableAssistantMessage;
              if (found2.length <= 0) {
                let items5;
                const findLastResult1 = stateFromStores.findLast(tmp6);
                if (null != findLastResult1) {
                  const items4 = [findLastResult1];
                  items5 = items4;
                } else {
                  items5 = [];
                }
                found2 = items5;
              }
              found = found2;
            }
          }
          if (found.length > 0) {
            const substr3 = found.slice(-3);
            items = substr3.map((id) => {
              let str5;
              const obj = { id: id.id, text: str5.trim() };
              const str = id.content;
              const str2 = str.replace(projectId(hidden[8]).CONJURE_FILE_MENTION, "");
              const str3 = str2.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1");
              const str4 = str3.replace(/[`*_~]+/g, "");
              str5 = str4.replace(/\s+/g, " ");
              return obj;
            });
          } else {
            if (null != stateFromStores1) {
              let str = tmp4.text;
              let str2 = "";
              if ("" !== str.trim()) {
                let obj = { id: "summary-" + stateFromStores1.nonce, text: str10.trim() };
                const _HermesInternal = HermesInternal;
                let str3 = "summary-";
                let str4 = tmp4.text;
                let str5 = str4.replace(conjureFileMentions.CONJURE_FILE_MENTION, "");
                const str7 = str5.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1");
                const str8 = str7.replace(/[`*_~]+/g, "");
                const items6 = [obj];
                items = items6;
                str10 = str8.replace(/\s+/g, " ");
              }
            }
            items = [];
          }
        }
        return items;
      }, items4);
      ref = obj5.useRef(null);
      let tmp14 = null;
      if (memo.length > 0) {
        tmp14 = memo[memo.length - 1];
      }
      closure_12 = tmp14;
      let items5 = [tmp14];
      const effect = obj5.useEffect(() => {
        const tmp2 = null != closure_12 && tmp.id !== ref.current;
        if (tmp2) {
          ref.current = closure_12.id;
          const AccessibilityAnnouncer = shared.AccessibilityAnnouncer;
          const announce = AccessibilityAnnouncer.announce;
          const obj = conjureMentions;
          announce(obj.withConjureMentionNames(closure_12.text), "polite");
        }
      }, items5);
      let tmp16 = null;
      if (0 !== memo.length) {
        const obj2 = {
          style: tmp.stack,
          pointerEvents: "box-none",
          children: memo.map((item, index) => {
                  const obj = { item, depthFromNewest: memo.length - 1 - index, bottomOffset, onOpenChat };
                  return React4(ReplyBubble, obj, item.id);
                })
        };
        tmp16 = first(id, obj2);
      }
      return tmp16;
    }
  }
  tmp6[1]({ seenId: id, summaryNonce: num, initialized: true, prevUnread: isConjureProjectUnread });
};
