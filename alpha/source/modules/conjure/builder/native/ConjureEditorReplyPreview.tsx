// Module ID: 19689
// Function ID: 19690
// Name: ConjureEditorReplyPreview
// Dependencies: [32, 19, 17, 7981, 21, 5398, 575, 11204, 7982, 11488, 1662, 1114, 4499, 5926, 504, 7998, 5405, 2]
// Exports: default

// Module 19689 (ConjureEditorReplyPreview)
import Fragment from "Fragment" /* 21 */;
import nativeDefault from "native" /* 575 */;
import intl2 from "intl" /* 1114 */;
import _mod1662 from "module_1662" /* 1662 */;
import _modDef4499 from "module_4499" /* 4499 */;
import shared from "shared" /* 5405 */;
import conjureChatTurns from "conjureChatTurns" /* 7982 */;
import conjureFileMentions from "conjureFileMentions" /* 11204 */;
import conjureMentions from "conjureMentions" /* 11488 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import ConjureChatStore from "ConjureChatStore" /* 7981 */;
import createStyles from "createStyles" /* 5398 */;
import size from "module_2" /* 2 */;

const _modDef1662 = _mod1662;

let hasOwnProperty;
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
function ReplyToast(bottomOffset) {
  let intl;
  let item;
  let onOpenChat;
  ({ item, onOpenChat } = bottomOffset);
  const tmp = closure_9(bottomOffset.bottomOffset);
  let closure_0 = tmp;
  const obj = conjureMentions;
  const conjureMentionNames = obj.useConjureMentionNames(item.text);
  const View = _modDef1662.View;
  const FadeInDown = _mod1662.FadeInDown;
  const FadeOutDown = _mod1662.FadeOutDown;
  ({
    onPress: onOpenChat,
    accessibilityRole: "button",
    accessibilityLabel: conjureMentionNames,
    accessibilityHint: intl.string(_modDef4499.Xgqbtc),
    style(pressed) {
      let toastPressed = pressed.pressed;
      const items = [closure_0.toast, ];
      if (toastPressed) {
        toastPressed = closure_0.toastPressed;
      }
      items[1] = toastPressed;
      return items;
    },
    children: null
  });
  intl = intl2.intl;
  return <View entering={FadeInDown.duration(180)} exiting={FadeOutDown.duration(140)} layout={_mod1662.LinearTransition} style={tmp.toastWrap}>{null}</View>;
}
({ Pressable: hasOwnProperty, View: metroRequire } = react_native);
const jsx = Fragment.jsx;
let closure_9 = createStyles.createStyles((bottom) => {
  let obj2;
  let rect;
  const obj = { stack: rect, toastWrap: { width: "100%" }, toastPressed: { opacity: 0.85 }, toast: obj2 };
  rect = { position: "absolute", left: nativeDefault.space.PX_32, right: nativeDefault.space.PX_32, bottom, alignItems: "center" };
  obj2 = { width: "100%", backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH, borderWidth: 1, borderColor: nativeDefault.colors.BORDER_SUBTLE, borderRadius: nativeDefault.radii.lg, paddingHorizontal: nativeDefault.space.PX_12, paddingVertical: nativeDefault.space.PX_10 };
  const merged = Object.assign(nativeDefault.shadows.SHADOW_MEDIUM);
  return obj;
});
const result = size.fileFinishedImporting("modules/conjure/builder/native/ConjureEditorReplyPreview.tsx");

export default function ConjureEditorReplyPreview(projectId) {
  let chatOpen;
  let hidden;
  projectId = projectId.projectId;
  const bottomOffset = projectId.bottomOffset;
  ({ chatOpen, hidden } = projectId);
  const onOpenChat = projectId.onOpenChat;
  let id;
  let num;
  let first;
  let ref;
  let closure_11;
  let tmp = first(bottomOffset);
  let obj = projectId(hidden[14]);
  let items = [id];
  let items1 = [projectId];
  const stateFromStores = obj.useStateFromStores(items, () => ConjureChatStore.getMessages(projectId), items1);
  let items2 = [id];
  let items3 = [projectId];
  const obj3 = projectId(hidden[14]);
  const stateFromStores1 = obj3.useStateFromStores(items2, () => ConjureChatStore.getTurnSummary(projectId), items3);
  const obj4 = projectId(hidden[15]);
  const isConjureProjectUnread = obj4.useIsConjureProjectUnread(projectId);
  let findLastResult = stateFromStores.findLast(closure_11);
  id = undefined;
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
      const memo = obj5.useMemo(() => {
        let items;
        let str10;
        const f122123 = (role) => "user" === role.role;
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
                const substr1 = arr.slice(arr.findLastIndex(f122123) + 1);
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
              const substr2 = arr.slice(arr.findLastIndex(f122123) + 1);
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
            const substr3 = found.slice(-1);
            items = substr3.map((id) => {
              let str5;
              const obj = { id: id.id, text: str5.trim() };
              const str = id.content;
              const str2 = str.replace(projectId(hidden[7]).CONJURE_FILE_MENTION, "");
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
      closure_11 = tmp14;
      let items5 = [tmp14];
      const effect = obj5.useEffect(() => {
        const tmp2 = null != closure_11 && tmp.id !== ref.current;
        if (tmp2) {
          ref.current = closure_11.id;
          const AccessibilityAnnouncer = shared.AccessibilityAnnouncer;
          const announce = AccessibilityAnnouncer.announce;
          const obj = conjureMentions;
          announce(obj.withConjureMentionNames(closure_11.text), "polite");
        }
      }, items5);
      let tmp16 = null;
      if (0 !== memo.length) {
        const obj2 = { style: tmp.stack, pointerEvents: "box-none", children: memo.map((item) => <ReplyToast key={arg0.id} item={arg0} bottomOffset={bottomOffset} onOpenChat={onOpenChat} />) };
        tmp16 = num(isConjureProjectUnread, obj2);
      }
      return tmp16;
    }
  }
  tmp6[1]({ seenId: id, summaryNonce: num, initialized: true, prevUnread: isConjureProjectUnread });
};
