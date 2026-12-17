// Module ID: 19414
// Function ID: 19415
// Name: ConjureEditorReplyPreview
// Dependencies: [32, 19, 7892, 21, 5315, 575, 19415, 5322, 1661, 6944, 1114, 4454, 5846, 504, 2]
// Exports: default

// Module 19414 (ConjureEditorReplyPreview)
import Fragment from "Fragment" /* 21 */;
import nativeDefault from "native" /* 575 */;
import _modDef1661 from "module_1661" /* 1661 */;
import _modDef4454 from "module_4454" /* 4454 */;
import shared from "shared" /* 5322 */;
import conjureMentions from "conjureMentions" /* 19415 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import ConjureChatStore from "ConjureChatStore" /* 7892 */;
import createStyles_mod from "createStyles" /* 5315 */;
import size from "module_2" /* 2 */;

let dependencyMap;

let obj2;
let rect;
function ReplyBubble(summary) {
  let intl;
  summary = summary.summary;
  const onOpenChat = summary.onOpenChat;
  const tmp = closure_7();
  let obj = summary(19415);
  const items = [summary.text];
  const conjureMentionNames = obj.useConjureMentionNames(summary.text);
  const effect = react.useEffect(() => {
    const AccessibilityAnnouncer = shared.AccessibilityAnnouncer;
    const announce = AccessibilityAnnouncer.announce;
    const obj = conjureMentions;
    announce(obj.withConjureMentionNames(summary.text), "polite");
  }, items);
  const View = _modDef1661.View;
  ({ variant: "surface-highest", border: "subtle", radius: 12, padding: "none", style: tmp.card, onPress: onOpenChat, accessibilityHint: intl.string(_modDef4454.Xgqbtc), children: null });
  const Card = summary(6944).Card;
  intl = summary(1114).intl;
  return <View entering={summary(1661).FadeIn} exiting={summary(1661).FadeOut} style={tmp.bubble}>{null}</View>;
}
const jsx = Fragment.jsx;
let createStyles = createStyles_mod;
let obj = { bubble: rect, card: obj2 };
rect = { position: "absolute", left: nativeDefault.space.PX_32, right: nativeDefault.space.PX_32, bottom: nativeDefault.space.PX_20 };
createStyles = createStyles.createStyles;
obj2 = { padding: nativeDefault.space.PX_10 };
let closure_7 = createStyles(obj);
const result = size.fileFinishedImporting("modules/conjure/builder/native/ConjureEditorReplyPreview.tsx");

export default function ConjureEditorReplyPreview(projectId) {
  let closure_2;
  let tmp3;
  let tmp4;
  projectId = projectId.projectId;
  const hidden = projectId.hidden;
  const onOpenChat = projectId.onOpenChat;
  const items = [ConjureChatStore];
  const items1 = [projectId];
  const obj = projectId(504);
  const stateFromStores = obj.useStateFromStores(items, () => ConjureChatStore.getTurnSummary(projectId), items1);
  [tmp3, tmp4] = react.useState(stateFromStores);
  _slicedToArray(react.useState(stateFromStores), 2);
  const tmp5 = _slicedToArray(react.useState(null), 2);
  const summary = tmp5[0];
  dependencyMap = tmp7;
  const obj2 = react;
  if (stateFromStores !== tmp3) {
    tmp4(stateFromStores);
    let tmp9 = null;
    if (null != stateFromStores) {
      tmp9 = null;
      if ("" !== stateFromStores.text) {
        tmp9 = null;
        if (!hidden) {
          tmp9 = stateFromStores;
        }
      }
    }
    tmp5[1](tmp9);
  }
  const tmp11 = null != summary && hidden;
  if (tmp11) {
    tmp5[1](null);
  }
  const items2 = [summary];
  const effect = obj2.useEffect(() => {
    let closure_0;
    if (null != first) {
      const _setTimeout = setTimeout;
      const timeout = setTimeout(() => closure_1_2(null), 6000);
      return () => clearTimeout(closure_0);
    }
  }, items2);
  let tmp14 = null;
  if (null != summary) {
    tmp14 = <ReplyBubble key={summary.nonce} summary={summary} onOpenChat={onOpenChat} />;
  }
  return tmp14;
};
