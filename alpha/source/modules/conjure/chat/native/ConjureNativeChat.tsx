// Module ID: 19665
// Function ID: 19666
// Name: ConjureNativeChat
// Dependencies: [32, 19, 17, 5399, 1194, 2127, 8040, 8049, 8000, 8054, 7979, 21, 575, 671, 5398, 504, 19666, 19667, 19668, 19669, 1637, 7993, 19670, 19671, 19655, 19538, 19672, 19673, 19675, 19676, 19677, 19681, 19682, 19683, 19543, 19684, 19685, 11078, 1114, 4499, 19686, 6117, 19687, 7980, 7983, 1383, 1662, 5952, 19690, 7160, 5992, 19691, 19656, 15097, 19692, 19693, 19694, 19695, 8026, 16273, 6139, 5926, 8276, 7107, 11162, 7793, 19696, 11161, 19717, 6868, 19859, 19861, 19862, 19866, 8273, 19844, 19868, 19869, 19870, 19871, 7091, 5953, 2]
// Exports: default

// Module 19665 (ConjureNativeChat)
import nativeDefault from "native" /* 575 */;
import _modDef671 from "module_671" /* 671 */;
import intl7 from "intl" /* 1114 */;
import PlatformUtils from "PlatformUtils" /* 1383 */;
import _modDef4499 from "module_4499" /* 4499 */;
import timing_timing from "timing/timing" /* 5952 */;
import LinearGradientDefault from "LinearGradient" /* 5953 */;
import ToastActionCreatorsDefault from "ToastActionCreators" /* 6117 */;
import _modDef7091 from "module_7091" /* 7091 */;
import useKeyboardIsOpen from "useKeyboardIsOpen" /* 7160 */;
import conjureChatTurns from "conjureChatTurns" /* 7980 */;
import ConjureTimelineTree from "ConjureTimelineTree" /* 7983 */;
import conjurePendingNativeCreate from "conjurePendingNativeCreate" /* 19538 */;
import conjureAttachmentDrafts from "conjureAttachmentDrafts" /* 19543 */;
import conjurePublishCard from "conjurePublishCard" /* 19670 */;
import ConjureClarification from "ConjureClarification" /* 19673 */;
import ConjureTodoState from "ConjureTodoState" /* 19675 */;
import ConjureSecretRequestState from "ConjureSecretRequestState" /* 19676 */;
import conjureCardOverrides from "conjureCardOverrides" /* 19681 */;
import conjurePendingPlan from "conjurePendingPlan" /* 19682 */;
import ConjureChatGrouping from "ConjureChatGrouping" /* 19683 */;
import ConjureAppBuildRequest from "ConjureAppBuildRequest" /* 19687 */;
import conjureTranscriptScroll from "conjureTranscriptScroll" /* 19690 */;
import ConjureTodoAgents from "ConjureTodoAgents" /* 19692 */;
import ConjureRepliedMessage from "ConjureRepliedMessage" /* 19693 */;
import confirmManagedCopyEditDefault from "confirmManagedCopyEdit" /* 19694 */;
import ConjureMessageRowDefault from "ConjureMessageRow" /* 19717 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import AccessibilityStore from "AccessibilityStore" /* 5399 */;
import ThemeStore from "ThemeStore" /* 1194 */;
import AppStateStore from "AppStateStore" /* 2127 */;
import ConjureConnectionStore_mod from "ConjureConnectionStore" /* 8040 */;
import ConjureManagedCopyStore from "ConjureManagedCopyStore" /* 8049 */;
import ConjurePublishStatusStore from "ConjurePublishStatusStore" /* 8000 */;
import ConjureSettingsStore from "ConjureSettingsStore" /* 8054 */;
import ConjureChatStore from "ConjureChatStore" /* 7979 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5398 */;
import size from "module_2" /* 2 */;

let map, nativeEvent, set, viewableItems;

let StyleSheet;
let c10;
let c9;
let closure_12;
let closure_18;
let closure_19;
let closure_20;
let hasOwnProperty;
let obj3;
let obj4;
let obj5;
let obj6;
let obj7;
let obj8;
let obj9;
let tmp;
let unpackModuleId;
const ChatInputUtils = tmp(5992);
function TranscriptFade(children) {
  let obj3;
  let obj7;
  children = children.children;
  const clearance = children.clearance;
  const tmp = closure_25();
  let tmp3 = children;
  const obj = PlatformUtils;
  if (obj.isIOS()) {
    const obj2 = { style: tmp.transcript, maskElement: closure_19(hasOwnProperty, obj3), children };
    obj3 = { style: tmp.transcript, children: items };
    items = [, , ];
    const obj4 = { style: tmp.maskSolid };
    const tmp6 = _modDef7091;
    items[0] = closure_18(hasOwnProperty, obj4);
    const obj5 = { style: tmp.maskFade, colors: items, locations, start, end };
    items[1] = closure_18(LinearGradientDefault, obj5);
    const obj6 = { style: obj7 };
    const _Math = Math;
    obj7 = { height: Math.max(0, clearance - 52) };
    items[2] = closure_18(hasOwnProperty, obj6);
    tmp3 = closure_18(tmp6, obj2);
  }
  return tmp3;
}
({ View: hasOwnProperty, StyleSheet } = react_native);
let ConjureConnectionStore = ConjureConnectionStore_mod;
({ interruptTurn: c9, isOptimisticMessageId: c10, loadOlderHistory: unpackModuleId, sendUserMessage: closure_12 } = ConjureConnectionStore);
ConjureConnectionStore = ConjureConnectionStore_mod;
({ jsx: closure_18, jsxs: closure_19, Fragment: closure_20 } = Fragment);
const BLACK = nativeDefault.unsafe_rawColors.BLACK;
let items = [BLACK, , ];
let obj = _modDef671(BLACK);
const alphaResult = obj.alpha(0.2);
items[1] = alphaResult.css();
items[2] = "transparent";
const locations = [0, 0.4, 1];
const start = { x: 0, y: 0 };
const end = { x: 0, y: 1 };
let createStyles = createStyles_mod;
let obj2 = { container: { flex: 1 }, workNoticeBar: obj3, workNoticeIcon: obj4, workNoticeText: { flex: 1 }, transcript: { flex: 1 }, maskSolid: { flex: 1, backgroundColor: BLACK }, maskFade: { height: 52 }, transcriptArea: { flex: 1, position: "relative" }, transcriptContent: obj5, transcriptHidden: { opacity: 0 }, loadingOverlay: obj6, bottomStack: { position: "absolute", left: 0, right: 0, bottom: 0 }, notices: obj7, notice: obj8, placeholder: obj9 };
obj3 = { flexDirection: "row", alignItems: "flex-start", gap: nativeDefault.space.PX_8, paddingVertical: nativeDefault.space.PX_8, paddingLeft: nativeDefault.space.PX_12, paddingRight: nativeDefault.space.PX_4, backgroundColor: nativeDefault.colors.BACKGROUND_FEEDBACK_MOD_INFO, borderBottomWidth: 1, borderBottomColor: nativeDefault.colors.INLINENOTICE_BORDER_INFO };
createStyles = createStyles.createStyles;
obj4 = { height: nativeDefault.space.PX_20, justifyContent: "center" };
obj5 = { paddingTop: nativeDefault.space.PX_8 };
obj6 = { alignItems: "center", justifyContent: "center" };
let merged = Object.assign(StyleSheet.absoluteFillObject);
obj7 = { paddingTop: nativeDefault.space.PX_8 };
obj8 = { paddingHorizontal: nativeDefault.modules.mobile.CHAT_INPUT_CONTAINER_HORIZONTAL_PADDING, paddingBottom: nativeDefault.space.PX_8 };
obj9 = { alignItems: "center", justifyContent: "center", gap: nativeDefault.space.PX_8, paddingHorizontal: nativeDefault.space.PX_16, paddingVertical: nativeDefault.space.PX_24 };
let closure_25 = createStyles(obj2);
let closure_26 = { code: "(function ConjureNativeChatTsx1(){let[transcriptOpacity]=this.__closure;return{opacity:transcriptOpacity.get()};})" };
let result = size.fileFinishedImporting("modules/conjure/chat/native/ConjureNativeChat.tsx");

export default function ConjureNativeChat(projectId) {
  let ActivityIndicator;
  let CircleInformationIcon;
  let FlashList;
  let InlineNotice;
  let Provider;
  let Text;
  let View;
  let _undefined2;
  let _undefined3;
  let _undefined4;
  let _undefined5;
  let _undefined6;
  let _undefined7;
  let _undefined8;
  let blocked;
  let c15;
  let c16;
  let c19;
  let c20;
  let c37;
  let c45;
  let c46;
  let c84;
  let composerRef;
  let hidden;
  let intl4;
  let intl5;
  let items81;
  let items83;
  let items84;
  let items85;
  let items86;
  let items87;
  let items88;
  let items90;
  let notices;
  let obj13;
  let obj15;
  let obj16;
  let obj17;
  let obj20;
  let obj23;
  let obj24;
  let obj26;
  let obj29;
  let obj30;
  let obj33;
  let obj40;
  let obj42;
  let obj43;
  let obj45;
  let obj47;
  let obj49;
  let obj52;
  let obj54;
  let obj9;
  let onComposerFocusChange;
  let open;
  let retrySpokenLineResult;
  let state;
  let str3;
  let str4;
  let str7;
  let tmp114;
  let tmp115;
  let tmp129;
  let tmp130;
  let tmp143;
  let tmp178Result;
  let tmp178Result12;
  let tmp180;
  let tmp183;
  let tmp185;
  let tmp190;
  let tmp192;
  let tmp200;
  let tmp209;
  let tmp212;
  let tmp27;
  let tmp28;
  let tmp2Result59;
  let tmp46;
  let tmp47;
  let tmp5Result9;
  let tmp68;
  let tmp84;
  let tmp95;
  let tmp96;
  const f121734 = () => {
    map = new Map();
    return map;
  };
  const f121737 = () => {
    map = new Map();
    return map;
  };
  const f121759 = () => {
    let tmp = null;
    if (closure_59) {
      tmp = projectId;
    }
    return tmp;
  };
  projectId = projectId.projectId;
  let num = projectId.transcriptTopInset;
  if (num === undefined) {
    num = 0;
  }
  ({ onRestoreVersion: dependencyMap, hidden } = projectId);
  if (hidden === undefined) {
    hidden = false;
  }
  let stateFromStores2;
  let stateFromStores3;
  let memo;
  let stateFromStores4;
  let c8;
  let stateFromStores10;
  let render_id;
  let memo1;
  set = undefined;
  let stateFromStores12;
  let memo2;
  c15 = undefined;
  c16 = undefined;
  let onToggleChecklist;
  let closure_18;
  c19 = undefined;
  c20 = undefined;
  let onTogglePlan;
  let closure_22;
  let closure_23;
  let closure_24;
  let first;
  let onDismissClarification;
  let first1;
  let onDismissAppBuildRequest;
  let sent;
  let id;
  let canSend;
  let memo3;
  let ref2;
  let ref3;
  let closure_36;
  c37 = undefined;
  let target;
  let closure_39;
  let closure_40;
  let joined;
  let id1;
  let memo5;
  let memo6;
  c45 = undefined;
  c46 = undefined;
  let first3;
  let closure_48;
  let bound;
  let ref;
  let closure_51;
  let ref4;
  let ref5;
  let ref6;
  let ref7;
  let historySettled;
  let memo8;
  let closure_58;
  let closure_59;
  let c60;
  let first4;
  let closure_62;
  let current;
  let ref8;
  let callback5;
  let stateFromStores13;
  let ref9;
  let sharedValue;
  let closure_69;
  let ref10;
  let ref11;
  let callback6;
  let callback7;
  let closure_74;
  let callback8;
  let callback9;
  let ref12;
  let closure_78;
  let c79;
  let ref13;
  let ref14;
  let callback11;
  let closure_83;
  c84 = undefined;
  let ref15;
  let ref16;
  let callback14;
  let ref17;
  let closure_89;
  let callback18;
  let ref18;
  let ref19;
  let closure_93;
  let ref20;
  ({ composerRef, onComposerFocusChange } = projectId);
  let tmp = first();
  let tmp2 = projectId;
  let tmp3 = dependencyMap;
  let obj = projectId(504);
  items = [c8];
  const stateFromStores = obj.useStateFromStores(items, () => "active" === state.getState(), []);
  let tmp5 = num;
  let tmp6 = num(19666)(projectId);
  let tmp7 = num(19667)(projectId);
  const tmp8 = num(19668)(projectId);
  let tmp9 = num(19669)(projectId);
  let obj2 = projectId(19669);
  const conjureRemixStartedAt = obj2.useConjureRemixStartedAt(projectId);
  const bottom = num(1637)().bottom;
  let obj3 = projectId(504);
  const items1 = [stateFromStores4];
  const stateFromStores1 = obj3.useStateFromStores(items1, () => {
    const internal = num(dependencyMap[12]).internal;
    return internal.resolveSemanticColor(stateFromStores4.theme, num(dependencyMap[12]).colors.BACKGROUND_BASE_LOW);
  });
  let tmp12 = projectId(7993);
  let tmp13 = stateFromStores;
  const useAckConjureProjectWhileViewing = tmp12.useAckConjureProjectWhileViewing;
  if (stateFromStores) {
    tmp13 = !hidden;
  }
  const ackConjureProjectWhileViewing = useAckConjureProjectWhileViewing(projectId, tmp13);
  const tmp15 = onToggleChecklist;
  const items2 = [onToggleChecklist];
  const items3 = [projectId];
  const tmp2Result = tmp2(504);
  stateFromStores2 = tmp2Result.useStateFromStores(items2, () => ConjureChatStore.getMessages(projectId), items3);
  const items4 = [c15];
  const items5 = [projectId];
  const tmp2Result33 = tmp2(504);
  stateFromStores3 = tmp2Result33.useStateFromStores(items4, () => ConjurePublishStatusStore.getPublishStatus(projectId), items5);
  const obj7 = stateFromStores2;
  const items6 = [stateFromStores2, stateFromStores3];
  memo = stateFromStores2.useMemo(() => {
    const obj = conjurePublishCard;
    return obj.withLivePublishCard(stateFromStores2, stateFromStores3);
  }, items6);
  const tmp2Result34 = tmp2(19671);
  const conjureQueuedMessages = tmp2Result34.useConjureQueuedMessages(projectId);
  const items7 = [onToggleChecklist];
  const items8 = [projectId];
  const tmp2Result35 = tmp2(504);
  stateFromStores4 = tmp2Result35.useStateFromStores(items7, () => ConjureChatStore.isThinking(projectId), items8);
  const items9 = [onToggleChecklist];
  const items10 = [projectId];
  const tmp2Result36 = tmp2(504);
  const stateFromStores5 = tmp2Result36.useStateFromStores(items9, () => ConjureChatStore.isCompacting(projectId), items10);
  const items11 = [onToggleChecklist];
  const items12 = [projectId];
  const tmp2Result37 = tmp2(504);
  const stateFromStores6 = tmp2Result37.useStateFromStores(items11, () => ConjureChatStore.getModelRetry(projectId), items12);
  let tmp21 = tmp5(19655)(stateFromStores6);
  const items13 = [onToggleChecklist];
  const items14 = [projectId];
  const tmp2Result38 = tmp2(504);
  const stateFromStores7 = tmp2Result38.useStateFromStores(items13, () => ConjureChatStore.isSaving(projectId), items14);
  const items15 = [onToggleChecklist];
  const items16 = [projectId];
  const tmp2Result39 = tmp2(504);
  const stateFromStores8 = tmp2Result39.useStateFromStores(items15, () => ConjureChatStore.getThinkingActivity(projectId), items16);
  const items17 = [onToggleChecklist];
  const items18 = [projectId];
  const tmp2Result40 = tmp2(504);
  const stateFromStores9 = tmp2Result40.useStateFromStores(items17, () => ConjureChatStore.getProjectUsage(projectId), items18);
  let tmp26 = hidden(stateFromStores2.useState(null), 2);
  [tmp27, tmp28] = tmp26;
  c8 = tmp28;
  let tmp29 = null == tmp27;
  if (!tmp29) {
    tmp29 = stateFromStores4 && tmp27 === projectId;
  }
  if (!tmp29) {
    tmp28(null);
  }
  const items19 = [projectId];
  let tmp33 = stateFromStores4;
  const callback = obj7.useCallback(() => state((arg0) => {
    let tmp = null;
    if (arg0 !== projectId) {
      tmp = projectId;
    }
    return tmp;
  }), items19);
  if (stateFromStores4) {
    tmp33 = tmp27 === projectId;
  }
  const tmp2Result41 = tmp2(19538);
  let result = tmp2Result41.isPendingNativeCreateId(projectId);
  const items20 = [stateFromStores12];
  const items21 = [projectId];
  let str = "connecting";
  const tmp2Result42 = tmp2(504);
  if (!result) {
    str = tmp2Result42.useStateFromStores(items20, () => ConjureConnectionStore.getConnState(projectId), items21);
  }
  const items22 = [tmp15];
  const items23 = [projectId];
  const tmp2Result43 = tmp2(504);
  stateFromStores10 = tmp2Result43.useStateFromStores(items22, () => ConjureChatStore.hasLoadedHistory(projectId), items23);
  const items24 = [tmp15];
  const items25 = [projectId];
  const tmp2Result44 = tmp2(504);
  const stateFromStores11 = tmp2Result44.useStateFromStores(items24, () => ConjureChatStore.isHistoryUnavailable(projectId), items25);
  const tmp2Result45 = tmp2(19672);
  const chatEmptyStateResult = tmp2Result45.chatEmptyState({ historyLoaded: stateFromStores10, historyUnavailable: stateFromStores11, connState: str });
  render_id = null;
  if (memo.length > 0) {
    let num2 = 1;
    render_id = memo[memo.length - 1].render_id;
  }
  const items26 = [memo];
  memo1 = obj7.useMemo(() => {
    const obj = ConjureClarification;
    const liveClarificationResult = obj.liveClarification(memo);
    id = undefined;
    if (liveClarificationResult != null) {
      id = liveClarificationResult.id;
    }
    return id;
  }, items26);
  const items27 = [memo];
  set = obj7.useMemo(() => {
    const obj = ConjureTodoState;
    return obj.supersededChecklists(memo);
  }, items27);
  const items28 = [c16];
  const items29 = [projectId];
  const tmp2Result46 = tmp2(504);
  stateFromStores12 = tmp2Result46.useStateFromStores(items28, () => {
    const settings = ConjureSettingsStore.getSettings(projectId);
    let secrets;
    if (settings != null) {
      secrets = settings.secrets;
    }
    return secrets;
  }, items29);
  const items30 = [memo, stateFromStores12];
  memo2 = obj7.useMemo(() => {
    const obj = ConjureSecretRequestState;
    return obj.secretRequestStatuses(memo, stateFromStores12);
  }, items30);
  const tmp2Result47 = tmp2(19677);
  const conjureSetupAskBar = tmp2Result47.useConjureSetupAskBar(projectId, memo);
  [c15, c16] = hidden(obj7.useState(f121734), 2);
  hidden(obj7.useState(f121734), 2);
  onToggleChecklist = obj7.useCallback((arg0, arg1) => {
    let closure_0 = arg0;
    let closure_1 = arg1;
    _undefined2((get) => {
      const obj = projectId(closure_2_2[31]);
      return obj.toggleConjureCard(get, closure_0, closure_1);
    });
  }, []);
  const items31 = [memo];
  closure_18 = obj7.useMemo(() => {
    const obj = conjurePendingPlan;
    return obj.planVersions(memo);
  }, items31);
  [c19, c20] = hidden(obj7.useState(f121737), 2);
  hidden(obj7.useState(f121737), 2);
  onTogglePlan = obj7.useCallback((arg0, arg1) => {
    let closure_0 = arg0;
    let closure_1 = arg1;
    _undefined3((get) => {
      const obj = projectId(closure_2_2[31]);
      return obj.toggleConjureCard(get, closure_0, closure_1);
    });
  }, []);
  const items32 = [memo];
  closure_22 = obj7.useMemo(() => {
    let obj = ConjureChatGrouping;
    return obj.groupChatRows(memo.map((key) => {
      let str;
      let tmp3;
      let user_id;
      const obj = { key: key.render_id, actor: str, authorId: user_id, boundary: render_id, separate: tmp3 };
      str = "assistant";
      if ("user" === key.role) {
        str = "user";
      }
      user_id = undefined;
      if ("user" === key.role) {
        user_id = key.user_id;
      }
      render_id = undefined;
      if ("user" !== key.role) {
        render_id = key.render_id;
      }
      tmp3 = null != key.in_reply_to;
      if (!tmp3) {
        let tmp4 = "assistant" === key.role;
        if (tmp4) {
          tmp4 = null != key.proposal || null != key.clarification || "side_reply" === key.kind;
          const tmp5 = null != key.proposal || null != key.clarification || "side_reply" === key.kind;
        }
        tmp3 = tmp4;
      }
      return obj;
    }));
  }, items32);
  const items33 = [projectId];
  closure_23 = obj7.useCallback((implementation_prompt) => {
    const obj = conjureAttachmentDrafts;
    obj.sendConjureCardReply(projectId, implementation_prompt.implementation_prompt);
  }, items33);
  [tmp46, tmp47] = hidden(tmp5(19684)(projectId), 2);
  hidden(tmp5(19684)(projectId), 2);
  const tmp48 = tmp5(19685)(projectId);
  const tmp2Result48 = tmp2(11078);
  const visibleConjurePublishEval = tmp2Result48.useVisibleConjurePublishEval(projectId, !hidden, stateFromStores4, tmp46);
  const items34 = [projectId];
  const items35 = [projectId];
  const callback1 = obj7.useCallback(() => {
    const intl = intl7.intl;
    authStore2(projectId, intl.string(_modDef4499["t5CN3+"]));
  }, items34);
  closure_24 = obj7.useCallback((implementation_prompt, clarificationAnswers, attachments) => {
    const obj = conjureAttachmentDrafts;
    const obj2 = { clarificationAnswers, attachments };
    obj.sendConjureCardReply(projectId, implementation_prompt, obj2);
  }, items35);
  const tmp25Result17 = hidden(obj7.useState(null), 2);
  first = tmp25Result17[0];
  onDismissClarification = tmp25Result17[1];
  const tmp25Result18 = hidden(obj7.useState(null), 2);
  first1 = tmp25Result18[0];
  onDismissAppBuildRequest = tmp25Result18[1];
  const tmp55 = tmp5(19686)(projectId);
  let tmp56 = null != tmp48;
  if (tmp56) {
    tmp56 = null == memo1 || memo1 === first;
  }
  if (tmp56) {
    tmp56 = null == tmp55.request;
  }
  sent = tmp55.sent;
  const request = tmp55.request;
  id = undefined;
  if (request != null) {
    id = request.id;
  }
  const items36 = [id, sent];
  let tmp61 = tmp60;
  const callback2 = obj7.useCallback((arr) => {
    let obj2;
    if (null != id) {
      sent(tmp);
    }
    const obj = { text: obj2.appBuildRequestSentToast(arr), variant: "success" };
    const open = ToastActionCreatorsDefault.open;
    ToastActionCreatorsDefault;
    obj2 = ConjureAppBuildRequest;
    open("CONJURE_APP_BUILD_REQUEST_SENT", obj);
  }, items36);
  if ("open" !== str) {
    tmp61 = "connecting" === str;
  }
  canSend = tmp61;
  const items37 = [memo];
  memo3 = obj7.useMemo(() => {
    const obj = conjurePendingPlan;
    return obj.pendingPlanRenderId(memo);
  }, items37);
  ref = obj7.useRef(true);
  const effect = obj7.useEffect(() => {
    ref.current = true;
    return () => {
      ref.current = false;
    };
  }, []);
  ref2 = obj7.useRef(null);
  const items38 = [projectId];
  const effect1 = obj7.useEffect(() => {
    ref2.current = null;
  }, items38);
  const items39 = [tmp61, memo3];
  const effect2 = obj7.useEffect(() => {
    const tmp = canSend && null != memo3;
    if (!tmp) {
      ref2.current = null;
    }
  }, items39);
  ref3 = obj7.useRef({ canSend: tmp61, pendingPlanId: memo3, lastMessageKey: render_id, projectId });
  const items40 = [tmp61, memo3, render_id, projectId];
  const layoutEffect = obj7.useLayoutEffect(() => {
    const obj = { canSend, pendingPlanId: memo3, lastMessageKey: render_id, projectId };
    ref3.current = obj;
  }, items40);
  const items41 = [projectId];
  closure_36 = obj7.useCallback(() => {
    current = ref3.current;
    const tmp = ref.current && current.canSend && current.projectId === projectId && null != current.pendingPlanId;
    if (tmp) {
      const current2 = ref2.current;
      let key;
      if (current2 != null) {
        key = current2.key;
      }
      const tmp7 = key === current.pendingPlanId && ref2.current.lastMessageKey === current.lastMessageKey;
      if (!tmp7) {
        const obj = { key: null, lastMessageKey: null };
        ({ pendingPlanId: obj.key, lastMessageKey: obj.lastMessageKey } = current);
        ref2.current = obj;
        const sendConjureCardReply = conjureAttachmentDrafts.sendConjureCardReply;
        conjureAttachmentDrafts;
        const intl = intl7.intl;
        sendConjureCardReply(projectId, intl.string(_modDef4499.EMgIuY));
      }
    }
  }, items41);
  [tmp68, c37] = hidden(obj7.useState(null), 2);
  let projectId1;
  hidden(obj7.useState(null), 2);
  if (tmp68 != null) {
    projectId1 = tmp68.projectId;
  }
  target = null;
  if (projectId1 === projectId) {
    target = tmp68.target;
  }
  const tmp25Result20 = hidden(obj7.useState(null), 2);
  closure_39 = tmp25Result20[1];
  const items42 = [projectId];
  const first2 = tmp25Result20[0];
  closure_40 = obj7.useCallback((target) => {
    const obj = { projectId, target };
    _undefined4(obj);
    closure_39((arg0) => {
      num = arg0;
      if (arg0 == null) {
        num = 0;
      }
      return num + 1;
    });
  }, items42);
  const callback3 = obj7.useCallback(() => _undefined4(null), []);
  const arr = Array.from(memo2, (arg0) => {
    let tmp;
    let tmp2;
    [tmp, tmp2] = arg0;
    return "" + tmp + ":" + tmp2;
  });
  joined = arr.join(",");
  id1 = undefined;
  if (target != null) {
    id1 = target.id;
  }
  if (id1 == null) {
    id1 = null;
  }
  const items43 = [tmp61, memo3, joined, first1, memo1, id1];
  const items44 = [memo];
  const memo4 = obj7.useMemo(() => ({ canSend, pendingPlanId: memo3, secretStatusesKey: joined, dismissedAppBuildRequestId: first1, liveClarificationId: memo1, replyingToId: id1 }), items43);
  memo5 = obj7.useMemo(() => {
    let diff = memo.length - 1;
    if (0 <= diff) {
      while (true) {
        let tmp3 = memo[diff];
        if ("assistant" === tmp3.role) {
          let obj = conjureChatTurns;
          if (!obj.turnSettled(tmp3)) {
            break;
          }
        }
        diff = diff - 1;
      }
      return diff;
    }
    return null;
  }, items44);
  const items45 = [memo, memo5];
  memo6 = obj7.useMemo(() => {
    let tmp2;
    if (null != memo5) {
      tmp2 = memo[tmp];
    }
    let timelineTree = null;
    if (null != tmp2) {
      const obj = ConjureTimelineTree;
      timelineTree = obj.buildTimelineTree(tmp2.steps, { turnActive: true });
    }
    return timelineTree;
  }, items45);
  let tmp79 = null != memo6;
  if (tmp79) {
    tmp79 = memo6.steps.length > 0 || memo6.tasks.length > 0;
  }
  const items46 = [memo6];
  let memo7 = obj7.useMemo(() => {
    let currentStepResult;
    if (null != memo6) {
      const obj = ConjureTimelineTree;
      currentStepResult = obj.currentStep(tmp.steps);
    }
    let describeNodeResult = null;
    if (null != currentStepResult) {
      const obj2 = ConjureTimelineTree;
      describeNodeResult = obj2.describeNode(currentStepResult);
    }
    return describeNodeResult;
  }, items46);
  [obj24, c45] = hidden(obj7.useState(null), 2);
  hidden(obj7.useState(null), 2);
  [tmp84, c46] = hidden(obj7.useState(64), 2);
  hidden(obj7.useState(64), 2);
  const tmp25Result23 = hidden(obj7.useState(false), 2);
  first3 = tmp25Result23[0];
  closure_48 = tmp25Result23[1];
  const callback4 = obj7.useCallback((nativeEvent) => {
    let closure_0 = Math.round(nativeEvent.nativeEvent.layout.height);
    let tmp = _undefined6((arg0) => {
      let tmp = closure_0;
      if (arg0 === closure_0) {
        tmp = arg0;
      }
      return tmp;
    });
    closure_48(true);
  }, []);
  bound = tmp84;
  const tmp2Result49 = tmp2(1383);
  if (!tmp2Result49.isIOS()) {
    let _Math = Math;
    let num3 = 52;
    bound = Math.min(tmp84, 52);
  }
  ref = obj7.useRef(null);
  closure_51 = obj7.useRef(null);
  ref4 = obj7.useRef(null);
  ref5 = obj7.useRef(true);
  ref6 = obj7.useRef(0);
  ref7 = obj7.useRef(0);
  historySettled = tmp90;
  const items47 = [stateFromStores2];
  memo8 = obj7.useMemo(() => stateFromStores2.some((id) => render_id(id.id)), items47);
  closure_58 = tmp92;
  closure_59 = tmp93;
  [tmp95, tmp96] = hidden(obj7.useState(f121759), 2);
  c60 = tmp96;
  hidden(obj7.useState(f121759), 2);
  const tmp25Result25 = hidden(obj7.useState(null), 2);
  first4 = tmp25Result25[0];
  closure_62 = tmp25Result25[1];
  const tmp25Result26 = hidden(obj7.useState(projectId), 2);
  if (tmp25Result26[0] !== projectId) {
    tmp25Result26[1](projectId);
    let result1 = null != tmp95;
    if (result1) {
      const tmp2Result50 = tmp2(19538);
      result1 = tmp2Result50.isResolvedPendingNativeCreate(tmp95, projectId);
    }
    if (result1) {
      tmp96(projectId);
    }
  }
  const tmp103 = !(stateFromStores10 || stateFromStores11) && memo8 && tmp95 !== projectId;
  if (tmp103) {
    tmp96(projectId);
  }
  let tmp105 = tmp95 === projectId;
  if (!tmp105) {
    tmp105 = "unavailable" === chatEmptyStateResult && !(stateFromStores10 || stateFromStores11);
  }
  if (!tmp105) {
    tmp105 = tmp93;
  }
  current = tmp105;
  ref8 = obj7.useRef(false);
  const items48 = [tmp105];
  const layoutEffect1 = obj7.useLayoutEffect(() => {
    ref8.current = current;
  }, items48);
  const items49 = [projectId];
  callback5 = obj7.useCallback(() => {
    ref8.current = true;
    _undefined7(projectId);
    closure_62(null);
  }, items49);
  const items50 = [memo];
  const tmp2Result51 = tmp2(504);
  stateFromStores13 = tmp2Result51.useStateFromStores(items50, () => memo.useReducedMotion);
  ref9 = obj7.useRef(hidden);
  const items51 = [hidden];
  const layoutEffect2 = obj7.useLayoutEffect(() => {
    ref9.current = hidden;
  }, items51);
  let num4 = 0;
  const useSharedValue = tmp2(1662).useSharedValue;
  tmp2(1662);
  if (tmp105) {
    num4 = 1;
  }
  sharedValue = useSharedValue(num4);
  const items52 = [stateFromStores13, sharedValue, tmp105];
  const layoutEffect3 = obj7.useLayoutEffect(() => {
    num = 0;
    set = sharedValue.set;
    if (current) {
      let num3 = 1;
      if (!stateFromStores13) {
        num3 = 1;
        if (!ref9.current) {
          const obj = timing_timing;
          num3 = obj.withTiming(1, { duration: 160 });
        }
      }
      num = num3;
    }
    const result = set(num);
  }, items52);
  const items53 = [onDismissClarification, sharedValue];
  let c0;
  [tmp114, tmp115] = items53;
  const tmp2Result53 = tmp2(1662);
  class ConjureNativeChatTsx1 {
    constructor() {
      const obj = { opacity: _undefined.get() };
      return obj;
    }
  }
  const items54 = [tmp115];
  ConjureNativeChatTsx1.__closure = items54;
  ConjureNativeChatTsx1.__workletHash = 4539405975697;
  ConjureNativeChatTsx1.__initData = tmp114;
  const animatedStyle = tmp2Result53.useAnimatedStyle(ConjureNativeChatTsx1);
  closure_69 = obj7.useRef({ viewportHeight: 0, contentHeight: 0, measuredRowCount: null });
  ref10 = obj7.useRef(false);
  const items55 = [projectId];
  const layoutEffect4 = obj7.useLayoutEffect(() => {
    closure_51.current = null;
    ref10.current = false;
    closure_69.current.contentHeight = 0;
    closure_69.current.measuredRowCount = null;
  }, items55);
  ref11 = obj7.useRef({ rowCount: 0, historySettled: false, hasOptimisticRows: false });
  callback6 = obj7.useCallback((arg0) => {
    let contentHeight;
    let viewportHeight;
    let tmp = arg0;
    current = closure_69.current;
    ({ viewportHeight, contentHeight } = current);
    const measuredRowCount = current.measuredRowCount;
    if (arg0 == null) {
      let tmp2 = null;
      if (viewportHeight > 0) {
        tmp2 = null;
        if (contentHeight > 0) {
          const current2 = ref.current;
          let num2;
          if (current2 != null) {
            num2 = current2.getAbsoluteLastScrollOffset();
          }
          if (num2 == null) {
            num2 = 0;
          }
          tmp2 = { offsetY: num2, viewportHeight, contentHeight };
          const obj = { offsetY: num2, viewportHeight, contentHeight };
        }
      }
      tmp = tmp2;
    }
    const obj2 = { measuredRowCount, metrics: tmp };
    const decideConjureTranscriptReveal = conjureTranscriptScroll.decideConjureTranscriptReveal;
    conjureTranscriptScroll;
    const merged = Object.assign(ref11.current);
    return decideConjureTranscriptReveal(obj2);
  }, []);
  const items56 = [callback6, callback5];
  callback7 = obj7.useCallback(() => {
    if (!ref8.current) {
      const tmp2 = callback6();
      if ("reveal" !== tmp2) {
        current = "scroll-then-confirm" === tmp2 && ref5.current;
        if (current) {
          const _requestAnimationFrame = requestAnimationFrame;
          let animationFrame = requestAnimationFrame(() => {
            current = ref.current;
            if (current != null) {
              current.scrollToEnd({ animated: false });
            }
            const animationFrame = requestAnimationFrame(() => {
              current = ref.current || "reveal" !== closure_1_72();
              if (!current) {
                closure_1_65();
              }
            });
          });
        }
      } else {
        callback5();
      }
    }
  }, items56);
  closure_74 = tmp120;
  const items57 = [stateFromStores10 || stateFromStores11 || memo8, projectId, first4, !tmp105 && !hidden];
  const effect3 = obj7.useEffect(() => {
    const tmp = closure_74;
    if (tmp) {
      if (first4 !== closure_0) {
        num = 0;
        const _setTimeout = setTimeout;
        if (closure_58) {
          num = 150;
        }
        closure_0 = _setTimeout(() => closure_1_62(closure_0), num);
        return () => clearTimeout(closure_0);
      }
    }
  }, items57);
  const items58 = [memo.length, stateFromStores10 || stateFromStores11, memo8, callback7];
  const layoutEffect5 = obj7.useLayoutEffect(() => {
    const obj = { rowCount: memo.length, historySettled, hasOptimisticRows: memo8 };
    ref11.current = obj;
    let closure_0 = requestAnimationFrame(callback7);
    return () => cancelAnimationFrame(closure_0);
  }, items58);
  callback8 = obj7.useCallback(() => {
    const animationFrame = requestAnimationFrame(() => {
      if (ref2.current) {
        current = ref.current;
        if (current != null) {
          current.scrollToEnd({ animated: false });
        }
      }
    });
  }, []);
  callback9 = obj7.useCallback(() => {
    const timestamp = Date.now();
    ref6.current = timestamp + 500;
    ref7.current = timestamp + 2000;
  }, []);
  const items59 = [projectId, callback9];
  const effect4 = obj7.useEffect(() => {
    ref5.current = true;
    callback9();
  }, items59);
  const items60 = [stateFromStores10, callback9];
  const effect5 = obj7.useEffect(() => {
    const tmp = stateFromStores10;
    if (tmp) {
      callback9();
    }
  }, items60);
  ref12 = obj7.useRef(null);
  const items61 = [callback7];
  const callback10 = obj7.useCallback((nativeEvent) => {
    const height = nativeEvent.nativeEvent.layout.height;
    ref12.current = height;
    current = ref12.current;
    const obj = conjureTranscriptScroll;
    if (obj.keepsBottomOnShrink(current, height, closure_51.current)) {
      const _requestAnimationFrame = requestAnimationFrame;
      const animationFrame = requestAnimationFrame(() => {
        current = ref.current;
        let scrollToEndResult;
        if (current != null) {
          scrollToEndResult = current.scrollToEnd({ animated: false });
        }
        return scrollToEndResult;
      });
    }
    closure_69.current.viewportHeight = height;
    callback7();
  }, items61);
  closure_78 = obj7.useRef(null);
  [tmp129, tmp130] = hidden(obj7.useState(null), 2);
  c79 = tmp130;
  const tmp131 = null != tmp129 && tmp129.projectId !== projectId;
  hidden(obj7.useState(null), 2);
  if (tmp131) {
    tmp130(null);
  }
  ref13 = obj7.useRef(null);
  ref14 = obj7.useRef(false);
  callback11 = obj7.useCallback((current) => {
    ref13.current = current;
    ref14.current = false;
    _undefined8(current);
  }, []);
  let projectId2;
  if (tmp129 != null) {
    projectId2 = tmp129.projectId;
  }
  let tmp135 = projectId2 === projectId;
  if (tmp135) {
    const planId = tmp129.planId;
    const atResult = stateFromStores2.at(-1);
    let render_id1;
    if (atResult != null) {
      render_id1 = atResult.render_id;
    }
    tmp135 = planId === render_id1;
  }
  closure_83 = tmp135;
  const items62 = [projectId, stateFromStores2, memo, callback11];
  const effect6 = obj7.useEffect(() => {
    let obj = projectId(dependencyMap[32]);
    const takeArrivedPlanResult = obj.takeArrivedPlan(closure_78, projectId, stateFromStores2);
    const tmp = projectId;
    const tmp3 = projectId;
    projectId = takeArrivedPlanResult;
    current = closure_51.current;
    const tmp2 = dependencyMap;
    if (null != takeArrivedPlanResult) {
      if (null == current) {
        const findIndexResult = memo.findIndex((render_id) => render_id.render_id === takeArrivedPlanResult);
        num = 0;
        if (findIndexResult >= 0) {
          closure_53.current = false;
          closure_52.current = null;
          const obj2 = { projectId: tmp3, planId: takeArrivedPlanResult };
          callback11(obj2);
          const _requestAnimationFrame = requestAnimationFrame;
          const animationFrame = requestAnimationFrame(() => {
            current = ref.current;
            let scrollToIndexResult;
            if (current != null) {
              const obj = { index: num, animated: false, viewPosition: 0 };
              scrollToIndexResult = current.scrollToIndex(obj);
            }
            return scrollToIndexResult;
          });
        }
      } else {
        tmp(tmp2[48]);
      }
    }
  }, items62);
  const items63 = [first3, stateFromStores10 || stateFromStores11 || memo8, callback5, tmp105];
  const effect7 = obj7.useEffect(() => {
    let closure_0;
    const tmp = first3;
    if (tmp) {
      const tmp2 = closure_58;
      if (tmp2) {
        const tmp3 = closure_63;
        if (!tmp3) {
          const _setTimeout = setTimeout;
          const timeout = setTimeout(() => {
            if (ref2.current) {
              current = ref.current;
              if (current != null) {
                current.scrollToEnd({ animated: false });
              }
            }
            callback5();
          }, 350);
          return () => clearTimeout(closure_0);
        }
      }
    }
  }, items63);
  const items64 = [projectId];
  const callback12 = obj7.useCallback(() => {
    unpackModuleId(projectId);
  }, items64);
  const callback13 = obj7.useCallback(() => {
    ref5.current = false;
    ref14.current = true;
    const obj = useKeyboardIsOpen;
    if (obj.getKeyboardIsOpen()) {
      const tmpResult = ChatInputUtils;
      tmpResult.dismissKeyboard();
    }
  }, []);
  [tmp143, c84] = hidden(obj7.useState(false), 2);
  hidden(obj7.useState(false), 2);
  ref15 = obj7.useRef(null);
  ref16 = obj7.useRef(0);
  callback14 = obj7.useCallback(() => {
    current = ref15.current;
    const current2 = closure_51.current;
    if (null != current) {
      const current3 = ref.current;
      let layout;
      if (current3 != null) {
        layout = current3.getLayout(current);
      }
    }
    let tmp5 = null != current2;
    const tmp4 = c84;
    if (tmp5) {
      tmp5 = null != tmp;
    }
    if (tmp5) {
      tmp5 = tmp.y >= current2.offsetY + current2.viewportHeight - ref16.current;
    }
    tmp4(tmp5);
  }, []);
  const items65 = [callback6, callback5, callback8, callback11, callback14];
  const items66 = [callback7, callback8, callback9, callback14];
  const callback15 = obj7.useCallback((nativeEvent) => {
    nativeEvent = nativeEvent.nativeEvent;
    closure_51.current = { offsetY: nativeEvent.contentOffset.y, viewportHeight: nativeEvent.layoutMeasurement.height, contentHeight: nativeEvent.contentSize.height };
    if (!ref8.current) {
      const tmp3 = callback6(closure_51.current);
      if ("reveal" === tmp3) {
        callback5();
      } else {
        current = "scroll-then-confirm" === tmp3 && ref5.current;
        if (current) {
          callback8();
        }
      }
    }
    let current2 = null != ref13.current && ref14.current;
    if (current2) {
      const obj = conjureTranscriptScroll;
      current2 = obj.isNearBottom(tmp.current);
    }
    if (current2) {
      callback11(null);
    }
    callback14();
  }, items65);
  const callback16 = obj7.useCallback((arg0, contentHeight) => {
    closure_69.current.contentHeight = contentHeight;
    closure_69.current.measuredRowCount = ref11.current.rowCount;
    callback7();
    if (!ref10.current) {
      tmp2.current = true;
      callback9();
    }
    const timestamp = Date.now();
    current = ref5.current && timestamp < ref6.current;
    if (current) {
      const _Math = Math;
      ref6.current = Math.min(timestamp + 500, ref7.current);
      callback8();
    }
    const current2 = closure_51.current;
    if (null != current2) {
      let tmp12;
      const obj = conjureTranscriptScroll;
      const isNearBottomResult = obj.isNearBottom(current2);
      const obj2 = { contentHeight };
      const merged = Object.assign(current2);
      if (isNearBottomResult) {
        const _Math2 = Math;
        obj2.offsetY = Math.max(0, contentHeight - current2.viewportHeight);
        tmp12 = obj2;
      } else {
        tmp12 = obj2;
      }
      tmp11.current = tmp12;
      const current3 = ref4.current;
      if (null != current3) {
        ref4.current = null;
        const tmp13 = "always" !== current3 && isNearBottomResult;
        if (!tmp13) {
          const current4 = ref.current;
          if (current4 != null) {
            current4.scrollToEnd({ animated: true });
          }
        }
      }
      callback14();
    }
  }, items66);
  const items67 = [callback14];
  const memo9 = obj7.useMemo(() => {
    const obj = { itemVisiblePercentThreshold: projectId(dependencyMap[51]).MIN_VISIBLE_PERCENT };
    return obj;
  }, []);
  const callback17 = obj7.useCallback((viewableItems) => {
    viewableItems = viewableItems.viewableItems;
    set = new Set();
    const iter = viewableItems[Symbol.iterator]();
    const nextResult = iter.next();
    while (iter !== undefined) {
      if (null != nextResult.key) {
        let addResult = set.add(tmp2.key);
      }
      continue;
    }
    _undefined5(set);
    callback14();
  }, items67);
  if (stateFromStores7) {
    const intl3 = tmp2(1114).intl;
    memo7 = intl3.string(tmp5(4499).mKK6wB);
  } else if (null != stateFromStores6) {
    const tmp2Result54 = tmp2(19656);
    memo7 = tmp2Result54.thinkingLabelText(tmp5(4499).rOmyii, stateFromStores6, tmp21);
  } else if (stateFromStores5) {
    const intl2 = tmp2(1114).intl;
    memo7 = intl2.string(tmp5(4499).xnCAaP);
  } else if (memo7 == null) {
    let intl = tmp2(1114).intl;
    memo7 = intl.string(tmp5(4499).L9EDub);
  }
  const items68 = [memo, memo5];
  let tmp150;
  const memo10 = obj7.useMemo(() => {
    if (null == memo5) {
      return null;
    } else if (null == memo[tmp]) {
      return null;
    } else {
      const obj = ConjureTimelineTree;
      let latestTodosResult = obj.latestTodos(tmp3.steps);
      if (null == latestTodosResult) {
        let todos = null;
        if (null != memo[tmp].todos) {
          todos = null;
          if (memo[tmp].todos.length > 0) {
            todos = tmp3.todos;
          }
        }
        latestTodosResult = todos;
      }
      return latestTodosResult;
    }
  }, items68);
  if (null != memo5) {
    tmp150 = memo[memo5];
  }
  let checklistLiveResult = null == tmp150;
  if (!checklistLiveResult) {
    const tmp2Result55 = tmp2(19675);
    checklistLiveResult = tmp2Result55.checklistLive(tmp150);
  }
  let conjureTurnStartedAtResult;
  if (null != tmp150) {
    const tmp2Result56 = tmp2(15097);
    conjureTurnStartedAtResult = tmp2Result56.conjureTurnStartedAt(tmp150);
  }
  const items69 = [memo6];
  let tmp154;
  const memo11 = obj7.useMemo(() => {
    let runningTodoAgentsResult;
    if (null != memo6) {
      const obj = ConjureTodoAgents;
      runningTodoAgentsResult = obj.runningTodoAgents(tmp.tasks);
    } else {
      runningTodoAgentsResult = [];
    }
    return runningTodoAgentsResult;
  }, items69);
  if (null != memo5) {
    let render_id2;
    if (memo[memo5] != null) {
      render_id2 = tmp155.render_id;
    }
    tmp154 = render_id2;
  }
  let tmp157 = null != tmp154;
  if (tmp157) {
    tmp157 = null != obj24 && !obj24.has(tmp154) || tmp143;
    null != obj24 && !obj24.has(tmp154) || tmp143;
  }
  let tmp159 = null;
  if (stateFromStores4) {
    tmp159 = null;
    if (tmp79) {
      tmp159 = null;
      if (tmp157) {
        tmp159 = memo7;
      }
    }
  }
  const items70 = [bound, memo5, callback14];
  const effect8 = obj7.useEffect(() => {
    ref15.current = memo5;
    ref16.current = bound;
    let closure_0 = requestAnimationFrame(callback14);
    return () => cancelAnimationFrame(closure_0);
  }, items70);
  ref17 = obj7.useRef(num);
  const items71 = [hidden, num];
  const effect9 = obj7.useEffect(() => {
    ref17.current = num;
    current = num > ref17.current && ref8.current;
    if (current) {
      let isNearBottomResult = null == closure_51.current;
      if (!isNearBottomResult) {
        const obj = conjureTranscriptScroll;
        isNearBottomResult = obj.isNearBottom(tmp2.current);
      }
      current = isNearBottomResult;
    }
    if (current) {
      const current2 = ref.current;
      if (current2 != null) {
        const obj2 = { animated: !hidden };
        current2.scrollToEnd(obj2);
      }
    }
  }, items71);
  const items72 = [memo];
  closure_89 = obj7.useMemo(() => {
    const obj = ConjureRepliedMessage;
    return obj.repliesByMessage(memo);
  }, items72);
  const items73 = [memo];
  callback18 = obj7.useCallback((arg0) => {
    let closure_0 = arg0;
    const findIndexResult = memo.findIndex((id) => {
      let tmp2 = id.id === closure_0;
      if (!tmp2) {
        const obj = projectId(closure_2_2[55]);
        tmp2 = obj.conjureMessageReplyId(id) === tmp;
      }
      return tmp2;
    });
    if (findIndexResult >= 0) {
      let tmp2 = ref5;
      ref5.current = false;
      current = ref.current;
      if (current != null) {
        let obj = { index: findIndexResult, animated: true, viewPosition: 0.5 };
        current.scrollToIndex(obj);
      }
    }
  }, items73);
  const items74 = [target, callback18];
  const items75 = [bound, memo5];
  const callback19 = obj7.useCallback(() => {
    if (null != target) {
      callback18(tmp.id);
    }
  }, items74);
  const callback20 = obj7.useCallback(() => {
    if (null != memo5) {
      ref5.current = false;
      current = ref.current;
      if (current != null) {
        const obj = { index: tmp, animated: true, viewPosition: 1, viewOffset: bound };
        current.scrollToIndex(obj);
      }
    }
  }, items75);
  const callback21 = obj7.useCallback(() => {
    current = closure_51.current;
    let isNearBottomResult = null != current;
    if (isNearBottomResult) {
      const obj = conjureTranscriptScroll;
      isNearBottomResult = obj.isNearBottom(current);
    }
    if (isNearBottomResult) {
      ref4.current = "always";
    }
  }, []);
  ref18 = obj7.useRef(false);
  ref19 = obj7.useRef(false);
  closure_93 = obj7.useCallback((arg0) => {
    let tmp2 = arg0;
    const tmp = ref18;
    if (arg0) {
      tmp2 = !ref19.current;
    }
    tmp.current = tmp2;
    if (arg0) {
      const _requestAnimationFrame = requestAnimationFrame;
      const animationFrame = requestAnimationFrame(() => {
        current = ref.current;
        let scrollToEndResult;
        if (current != null) {
          scrollToEndResult = current.scrollToEnd({ animated: true });
        }
        return scrollToEndResult;
      });
    }
  }, []);
  const items76 = [num];
  const effect10 = obj7.useEffect(() => {
    ref19.current = num > 0;
    current = ref19.current && ref18.current;
    if (current) {
      ref18.current = false;
      const _requestAnimationFrame = requestAnimationFrame;
      const animationFrame = requestAnimationFrame(() => {
        current = ref.current;
        let scrollToEndResult;
        if (current != null) {
          scrollToEndResult = current.scrollToEnd({ animated: true });
        }
        return scrollToEndResult;
      });
    }
  }, items76);
  ref20 = obj7.useRef(false);
  const callback22 = obj7.useCallback(() => {
    ref20.current = true;
  }, []);
  const callback23 = obj7.useCallback(() => {
    ref20.current = false;
  }, []);
  const items77 = [tmp135, projectId, callback11];
  const callback24 = obj7.useCallback(() => {
    current = ref20.current;
    let keyboardIsOpen = !current;
    const tmp = ref20;
    if (!current) {
      const obj = useKeyboardIsOpen;
      keyboardIsOpen = obj.getKeyboardIsOpen();
    }
    if (keyboardIsOpen) {
      const obj2 = ChatInputUtils;
      obj2.dismissKeyboard();
    }
    tmp.current = false;
  }, []);
  const callback25 = obj7.useCallback((content, attachments, inReplyTo) => {
    if (closure_83) {
      callback11(null);
    }
    let str = "send";
    const tmp5 = ref4;
    if (closure_83) {
      str = "always";
    }
    tmp5.current = str;
    const obj = conjurePendingNativeCreate;
    if (obj.isPendingNativeCreateId(projectId)) {
      const tmp6Result = conjurePendingNativeCreate;
      const result = tmp6Result.queuePendingNativeCreateFollowUp(tmp8, content, attachments, inReplyTo);
    } else {
      let tmp11;
      const tmp9 = authStore2;
      if (null != inReplyTo) {
        tmp11 = { inReplyTo };
        const obj2 = { inReplyTo };
      }
      tmp9(projectId, content, attachments, tmp11);
    }
  }, items77);
  const items78 = [projectId];
  const items79 = [projectId];
  const callback26 = obj7.useCallback((fn) => {
    const copy = ConjureManagedCopyStore.getCopy(projectId);
    if (null != copy) {
      if (!copy.updatesPaused) {
        confirmManagedCopyEditDefault(fn);
      }
    }
    fn();
  }, items78);
  const callback27 = obj7.useCallback(() => {
    React4(projectId);
  }, items79);
  let connectionLabelResult = null;
  if ("open" !== str) {
    if ("connecting" !== str) {
      const tmp2Result57 = tmp2(19656);
      connectionLabelResult = tmp2Result57.connectionLabel(str);
    } else {
      connectionLabelResult = null;
    }
  }
  const obj4 = { style: tmp.container, children: null };
  const tmp2Result58 = tmp2(8026);
  const conjureControlActive = tmp2Result58.useConjureControlActive(projectId);
  const obj5 = { thinking: stateFromStores4, bandHeight: 500, backgroundColor: stateFromStores1, bleedBottom: bottom, paused: tmp180 };
  tmp180 = hidden;
  const tmp5Result = tmp5(16273);
  if (!hidden) {
    tmp180 = !stateFromStores;
  }
  const items80 = [closure_18(tmp5Result, obj5), , , ];
  let tmp176Result = null;
  if (null != tmp7) {
    const obj6 = { style: tmp.workNoticeBar, accessibilityLiveRegion: "polite", children: items81 };
    const obj8 = { style: tmp.workNoticeIcon, children: closure_18(CircleInformationIcon, obj9) };
    obj9 = { size: "xs", color: tmp5(575).colors.ICON_FEEDBACK_INFO };
    CircleInformationIcon = tmp2(6139).CircleInformationIcon;
    items81 = [closure_18(stateFromStores3, obj8), , ];
    const obj10 = { variant: "body-sm/normal", color: "text-strong", style: tmp.workNoticeText, children: tmp7.message };
    items81[1] = closure_18(tmp2(5926).Text, obj10);
    const obj11 = { variant: "icon-only", size: "sm", icon: closure_18(tmp2(7107).XSmallIcon, { size: "sm" }), accessibilityLabel: intl4.string(tmp2(1114).t.WAI6xu), onPress: tmp7.onDismiss };
    const IconButton = tmp2(8276).IconButton;
    intl4 = tmp2(1114).intl;
    items81[2] = closure_18(IconButton, obj11);
    tmp176Result = tmp176(tmp177, obj6);
  }
  items80[1] = tmp176Result;
  const obj12 = { style: tmp.transcriptArea, onTouchEnd: callback24, onTouchCancel: callback23, children: c19(Provider, obj13) };
  obj13 = { value: callback22, children: items87 };
  Provider = tmp2(11162).ConjureCardTouchContext.Provider;
  if (first3) {
    const items82 = [tmp.transcript, ];
    const tmp182 = !tmp105 && tmp.transcriptHidden;
    items82[1] = tmp182;
    const obj14 = { style: items82, pointerEvents: str3, children: closure_18(View, obj15) };
    str3 = "none";
    if (tmp105) {
      str3 = "auto";
    }
    obj15 = { style: items83, children: closure_18(tmp183, obj16) };
    items83 = [tmp.transcript, animatedStyle];
    obj16 = { clearance: tmp84, children: closure_18(FlashList, obj17) };
    View = tmp5(1662).View;
    obj17 = {
      ref,
      fadingEdgeLength: 52,
      removeClippedSubviews: tmp2Result59.isIOS() && undefined,
      viewabilityConfig: memo9,
      onViewableItemsChanged: callback17,
      onScroll: callback15,
      onLayout: callback10,
      onScrollBeginDrag: callback13,
      onContentSizeChange: callback16,
      onStartReached: callback12,
      scrollEventThrottle: 16,
      keyboardShouldPersistTaps: "handled",
      keyboardDismissMode: str4,
      contentInset: tmp185,
      ListHeaderComponent: tmp178Result,
      style: items84,
      contentContainerStyle: items85,
      data: memo,
      extraData: memo4,
      maintainVisibleContentPosition: obj23,
      keyExtractor(render_id) {
          return render_id.render_id;
        },
      ListFooterComponent: c19(tmp190, obj26),
      ListEmptyComponent: tmp178Result12,
      renderItem(arg0) {
          let conjureCardExpanded;
          let flag;
          let index;
          let item;
          let obj2;
          let obj3;
          let str;
          let superseded;
          let superseded1;
          let tmp10;
          let tmp14;
          let tmp16;
          let tmp18;
          let tmp20;
          let tmp21;
          let tmp22;
          let tmp24;
          let tmp26;
          let tmp27;
          let tmp29;
          let version;
          ({ item, index } = arg0);
          const obj = { projectId, message: item, groupStart: flag, first: 0 === index, isNewest: item.render_id === render_id, checklistSuperseded: set.has(item.render_id), secretRequestStatus: str, checklistExpanded: obj3.conjureCardExpanded(c15, item.render_id, obj2.has(item.render_id)), onToggleChecklist, planVersion: version, planSuperseded: true === superseded, planExpanded: conjureCardExpanded(tmp10, render_id, true === superseded1), onTogglePlan, replies: closure_89.get(item.render_id), onJumpToReplied: callback18, onReply: tmp14, isReplyTarget: tmp16, onApprovePlan: tmp18, onPickIdea: tmp20, onAnswerClarification: tmp21, clarificationLive: tmp22, clarificationDismissed: tmp24, onDismissClarification, onCardInputFocusChange: tmp26, canSend, appBuildRequestDismissed: tmp27, onDismissAppBuildRequest, onRestoreVersion: tmp29 };
          flag = closure_22[index];
          const tmp = closure_18;
          const tmp3 = ConjureMessageRowDefault;
          if (flag == null) {
            flag = true;
          }
          str = memo2.get(item.render_id);
          obj2 = set;
          if (str == null) {
            str = "open";
          }
          obj3 = conjureCardOverrides;
          const value = closure_18.get(item.render_id);
          version = undefined;
          if (value != null) {
            version = value.version;
          }
          const value3 = obj4.get(item.render_id);
          superseded = undefined;
          if (value3 != null) {
            superseded = value3.superseded;
          }
          conjureCardExpanded = conjureCardOverrides.conjureCardExpanded;
          render_id = item.render_id;
          conjureCardOverrides;
          const value4 = obj4.get(item.render_id);
          superseded1 = undefined;
          tmp10 = c19;
          if (value4 != null) {
            superseded1 = value4.superseded;
          }
          tmp14 = undefined;
          if (canSend) {
            tmp14 = closure_40;
          }
          tmp16 = null != id1;
          if (tmp16) {
            let tmp17 = tmp15 === item.id;
            if (!tmp17) {
              const tmp4Result3 = ConjureRepliedMessage;
              tmp17 = tmp15 === tmp4Result3.conjureMessageReplyId(item);
            }
            tmp16 = tmp17;
          }
          tmp18 = undefined;
          if (canSend) {
            if (item.render_id === memo3) {
              tmp18 = closure_36;
            }
          }
          tmp20 = undefined;
          if (canSend) {
            tmp20 = closure_23;
          }
          tmp21 = undefined;
          if (canSend) {
            tmp21 = closure_24;
          }
          tmp26 = undefined;
          tmp22 = null != item.clarification && item.clarification.id === memo1;
          tmp24 = null != item.clarification && item.clarification.id === first;
          const tmp4Result4 = PlatformUtils;
          if (!tmp4Result4.isIOS()) {
            tmp26 = closure_93;
          }
          tmp29 = undefined;
          tmp27 = null != item.appBuildRequest && item.appBuildRequest.id === first1;
          if (!stateFromStores4) {
            tmp29 = dependencyMap;
          }
          return tmp(tmp3, obj);
        }
    };
    FlashList = tmp2(7793).FlashList;
    tmp2Result59 = tmp2(1383);
    tmp2Result59.isIOS() && undefined;
    str4 = "on-drag";
    tmp183 = first1;
    const tmp2Result60 = tmp2(1383);
    if (tmp2Result60.isIOS()) {
      str4 = "interactive";
    }
    tmp185 = undefined;
    const tmp2Result61 = tmp2(1383);
    if (tmp2Result61.isIOS()) {
      tmp185 = { top: num };
      const obj18 = { top: num };
    }
    tmp178Result = null;
    const tmp2Result62 = tmp2(1383);
    if (!tmp2Result62.isIOS()) {
      tmp178Result = null;
      if (num > 0) {
        const obj19 = { style: obj20 };
        obj20 = { height: num };
        tmp178Result = tmp178(tmp177, obj19);
      }
    }
    items84 = [tmp.transcript, ];
    const tmp2Result63 = tmp2(1383);
    let tmp188 = !tmp2Result63.isIOS();
    tmp2Result63.isIOS();
    if (tmp188) {
      tmp188 = { marginBottom: tmp84 - bound };
      const obj21 = { marginBottom: tmp84 - bound };
    }
    items84[1] = tmp188;
    items85 = [tmp.transcriptContent, ];
    items85[1] = { paddingBottom: bound + tmp5(575).space.PX_8 };
    let AUTOSCROLL_THRESHOLD;
    const obj22 = { paddingBottom: bound + tmp5(575).space.PX_8 };
    if (!tmp135) {
      AUTOSCROLL_THRESHOLD = tmp2(19690).AUTOSCROLL_THRESHOLD;
    }
    const obj25 = { projectId, messages: memo, draftHasText: tmp46, onAskForIdeas: tmp192, onShow: callback21 };
    tmp192 = undefined;
    obj23 = { startRenderingFromBottom: true, autoscrollToBottomThreshold: AUTOSCROLL_THRESHOLD };
    tmp190 = c20;
    const tmp5Result6 = tmp5(19696);
    if (tmp61) {
      tmp192 = callback1;
    }
    obj26 = { children: items86 };
    items86 = [closure_18(tmp5Result6, obj25, projectId), ];
    const obj27 = { projectId };
    items86[1] = closure_18(tmp2(11161).ConjureHostApprovalCards, obj27);
    tmp178Result12 = null;
    if ("loading" !== chatEmptyStateResult) {
      let AyiQEp;
      const obj28 = { style: tmp.placeholder, children: closure_18(Text, obj29) };
      Text = tmp2(5926).Text;
      const intl6 = tmp2(1114).intl;
      const string = intl6.string;
      if ("unavailable" === chatEmptyStateResult) {
        AyiQEp = tmp5(4499).Td4Sf4;
      } else {
        AyiQEp = tmp5(4499).AyiQEp;
      }
      obj29 = { variant: "body-sm/normal", color: "text-muted", children: string(AyiQEp) };
      tmp178Result12 = tmp178(tmp177, obj28);
    }
    obj30 = obj14;
  } else {
    obj30 = { style: tmp.transcript };
  }
  items87 = [closure_18(stateFromStores3, obj30), , , ];
  let tmp178Result13 = null;
  if (!tmp105 && !hidden) {
    tmp178Result13 = null;
    if (!memo8) {
      if (!(stateFromStores10 || stateFromStores11 || memo8)) {
        const obj31 = { style: items88, pointerEvents: "none", children: closure_18(ActivityIndicator, obj33) };
        items88 = [tmp.loadingOverlay, ];
        const obj32 = { paddingTop: num, paddingBottom: tmp84 };
        items88[1] = obj32;
        obj33 = { accessible: true, accessibilityRole: "progressbar", accessibilityLabel: intl5.string(tmp5(4499).Byq40w) };
        ActivityIndicator = tmp2(6868).ActivityIndicator;
        intl5 = tmp2(1114).intl;
        tmp178Result13 = tmp178(tmp177, obj31);
      } else {
        tmp178Result13 = null;
      }
    }
  }
  items87[1] = tmp178Result13;
  let tmp178Result14 = null;
  if (tmp33) {
    const obj34 = { projectId };
    tmp178Result14 = tmp178(tmp5(19859), obj34);
  }
  items87[2] = tmp178Result14;
  let tmp178Result15 = null;
  if (null != tmp159) {
    const obj35 = { line: tmp159, spokenLine: retrySpokenLineResult, onJumpToActivity: callback20, bottom: tmp5(575).space.PX_12 + tmp84, todos: memo10, todosLive: checklistLiveResult, agents: memo11 };
    retrySpokenLineResult = undefined;
    const tmp5Result7 = tmp5(19861);
    if (!stateFromStores7) {
      if (null != stateFromStores6) {
        const tmp2Result64 = tmp2(19656);
        retrySpokenLineResult = tmp2Result64.retrySpokenLine(stateFromStores6);
      }
    }
    tmp178Result15 = tmp178(tmp5Result7, obj35);
  }
  items87[3] = tmp178Result15;
  items80[2] = closure_18(stateFromStores3, obj12);
  const obj36 = { style: tmp.bottomStack, onLayout: callback4, children: null };
  const obj37 = { projectId, thinking: stateFromStores4, turnStartedAt: conjureTurnStartedAtResult, remixStartedAt: conjureRemixStartedAt, compacting: stateFromStores5, retry: stateFromStores6, saving: stateFromStores7, recalling: tmp200, activity: stateFromStores8, projectUsage: stateFromStores9, connLabel: connectionLabelResult, controlling: conjureControlActive, connFailed: "failed" === str, thinkingOpen: tmp33, onToggleThinking: callback, paused: hidden || !stateFromStores };
  tmp200 = "loading" === chatEmptyStateResult;
  const tmp5Result8 = tmp5(19862);
  if (tmp200) {
    tmp200 = 0 === memo.length;
  }
  const items89 = [closure_18(tmp5Result8, obj37), , ];
  if (null == visibleConjurePublishEval) {
    if (null == tmp9) {
      if (null == tmp6) {
        if (null == tmp8) {
          if (!tmp56) {
            let tmp178Result16 = null;
            const obj38 = { style: notices, children: items90 };
            if (null != visibleConjurePublishEval) {
              const obj39 = { style: tmp.notice, children: closure_18(tmp5(19866), obj40, visibleConjurePublishEval.publishTurnId) };
              obj40 = { pending: visibleConjurePublishEval };
              tmp178Result16 = tmp178(tmp177, obj39);
            }
            items90 = [tmp178Result16, , , , , , , ];
            let tmp178Result17 = null;
            if (null != tmp9) {
              const obj41 = { style: tmp.notice, children: closure_18(tmp2(8273).InlineNotice, obj42) };
              obj42 = { type: "critical", role: "alert", message: tmp9.message, action: obj43 };
              obj43 = { text: tmp9.retry.text, onPress: tmp9.retry.onClick };
              tmp178Result17 = tmp178(tmp177, obj41);
            }
            items90[1] = tmp178Result17;
            let tmp178Result18 = null;
            if (null != tmp6) {
              const obj44 = { style: tmp.notice, children: closure_18(tmp2(8273).InlineNotice, obj45) };
              obj45 = { type: "warning", role: "status", message: null, onDismiss: null };
              ({ message: obj78.message, onDismiss: obj78.onDismiss } = tmp6);
              tmp178Result18 = tmp178(tmp177, obj44);
            }
            items90[2] = tmp178Result18;
            let tmp178Result19 = null;
            if (null != tmp8) {
              let str6 = "warning";
              const obj46 = { style: tmp.notice, children: closure_18(InlineNotice, obj47) };
              InlineNotice = tmp2(8273).InlineNotice;
              if (tmp8.blocked) {
                str6 = "critical";
              }
              obj47 = { type: str6, role: str7, message: tmp8.message };
              str7 = "status";
              if (tmp8.blocked) {
                str7 = "alert";
              }
              tmp178Result19 = tmp178(tmp177, obj46);
            }
            items90[3] = tmp178Result19;
            let tmp178Result20 = null;
            if (null != tmp55.request) {
              const obj48 = { style: tmp.notice, children: closure_18(tmp5(19844), obj49, tmp55.request.id) };
              obj49 = { projectId, request: tmp55.request, canSend: tmp61, onDismiss: tmp55.close, onSent: callback2 };
              tmp178Result20 = tmp178(tmp177, obj48);
            }
            items90[4] = tmp178Result20;
            const obj50 = { projectId };
            items90[5] = closure_18(tmp5(19868), obj50);
            let tmp178Result21 = null;
            if (null != conjureSetupAskBar.ask) {
              const obj51 = { style: tmp.notice, children: closure_18(tmp5(19869), obj52) };
              obj52 = { projectId, ask: null, onDismiss: null };
              ({ ask: obj85.ask, dismiss: obj85.onDismiss } = conjureSetupAskBar);
              tmp178Result21 = tmp178(tmp177, obj51);
            }
            items90[6] = tmp178Result21;
            let tmp178Result22 = null;
            if (tmp56) {
              const obj53 = { style: tmp.notice, children: closure_18(tmp5Result9, obj54) };
              obj54 = { bar: tmp48, canSend: tmp209, onSendPrompt: callback25 };
              tmp209 = tmp61;
              tmp5Result9 = tmp5(19870);
              if (tmp61) {
                tmp209 = !stateFromStores4;
              }
              tmp178Result22 = tmp178(tmp177, obj53);
            }
            items90[7] = tmp178Result22;
            items89[1] = c19(stateFromStores3, obj38);
            const obj55 = { projectId, canSend: tmp61, aiPaused: true === blocked, running: stateFromStores4, onSend: callback25, replyingTo: target, onCancelReply: callback3, onJumpToReplying: callback19, queued: conjureQueuedMessages, confirmBeforeSend: callback26, onInterrupt: tmp212, onDraftHasTextChange: tmp47, focusRequest: first2, hidden, onFocusChange: onComposerFocusChange, ref: composerRef, onSendToOtherProjects: open };
            blocked = undefined;
            const tmp5Result10 = tmp5(19871);
            if (tmp8 != null) {
              blocked = tmp8.blocked;
            }
            tmp212 = undefined;
            if (stateFromStores4) {
              if (!result) {
                tmp212 = callback27;
              }
            }
            open = undefined;
            if (null == tmp55.request) {
              open = tmp55.open;
            }
            items89[2] = closure_18(tmp5Result10, obj55);
            obj36.children = items89;
            items80[3] = c19(stateFromStores3, obj36);
            obj4.children = items80;
            return c19(stateFromStores3, obj4);
          }
        }
      }
    }
  }
  notices = tmp.notices;
};
