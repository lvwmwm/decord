// Module ID: 19631
// Function ID: 19632
// Name: ConjureNativeChat
// Dependencies: [32, 19, 17, 1194, 2127, 8040, 8049, 7999, 8054, 7978, 21, 575, 671, 5398, 504, 19632, 19633, 19634, 19635, 1637, 7992, 19636, 19637, 19621, 19638, 19639, 19641, 19642, 19643, 19647, 19648, 19649, 19650, 19651, 19653, 11078, 1114, 4499, 19654, 6116, 19655, 7979, 7982, 1383, 19658, 7159, 5991, 19659, 19622, 15042, 19660, 19661, 19662, 8025, 16223, 6138, 5925, 8276, 7106, 11162, 7792, 19663, 11161, 19684, 19822, 19824, 19825, 19829, 8273, 19807, 19831, 19832, 19833, 19834, 7090, 5952, 2]
// Exports: default

// Module 19631 (ConjureNativeChat)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import _modDef671 from "module_671" /* 671 */;
import intl6 from "intl" /* 1114 */;
import PlatformUtils from "PlatformUtils" /* 1383 */;
import _modDef4499 from "module_4499" /* 4499 */;
import LinearGradientDefault from "LinearGradient" /* 5952 */;
import ToastActionCreatorsDefault from "ToastActionCreators" /* 6116 */;
import _modDef7090 from "module_7090" /* 7090 */;
import useKeyboardIsOpen from "useKeyboardIsOpen" /* 7159 */;
import conjureChatTurns from "conjureChatTurns" /* 7979 */;
import ConjureTimelineTree from "ConjureTimelineTree" /* 7982 */;
import conjurePublishCard from "conjurePublishCard" /* 19636 */;
import ConjureClarification from "ConjureClarification" /* 19639 */;
import ConjureTodoState from "ConjureTodoState" /* 19641 */;
import ConjureSecretRequestState from "ConjureSecretRequestState" /* 19642 */;
import conjureCardOverrides from "conjureCardOverrides" /* 19647 */;
import conjurePendingPlan from "conjurePendingPlan" /* 19648 */;
import ConjureChatGrouping from "ConjureChatGrouping" /* 19649 */;
import conjureAttachmentDrafts from "conjureAttachmentDrafts" /* 19650 */;
import ConjureAppBuildRequest from "ConjureAppBuildRequest" /* 19655 */;
import conjureTranscriptScroll from "conjureTranscriptScroll" /* 19658 */;
import ConjureTodoAgents from "ConjureTodoAgents" /* 19660 */;
import ConjureRepliedMessage from "ConjureRepliedMessage" /* 19661 */;
import confirmManagedCopyEditDefault from "confirmManagedCopyEdit" /* 19662 */;
import ConjureMessageRowDefault from "ConjureMessageRow" /* 19684 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import ThemeStore from "ThemeStore" /* 1194 */;
import AppStateStore from "AppStateStore" /* 2127 */;
import ConjureConnectionStore_mod from "ConjureConnectionStore" /* 8040 */;
import ConjureManagedCopyStore from "ConjureManagedCopyStore" /* 8049 */;
import ConjurePublishStatusStore from "ConjurePublishStatusStore" /* 7999 */;
import ConjureSettingsStore from "ConjureSettingsStore" /* 8054 */;
import ConjureChatStore from "ConjureChatStore" /* 7978 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5398 */;
import size from "module_2" /* 2 */;

let map, nativeEvent, set, viewableItems;

let c10;
let c9;
let closure_16;
let closure_17;
let closure_18;
let metroImportAll;
let obj3;
let obj4;
let obj5;
let obj6;
let obj7;
let obj8;
let tmp;
const ChatInputUtils = tmp(5991);
function TranscriptFade(children) {
  let obj3;
  let obj7;
  children = children.children;
  const clearance = children.clearance;
  const tmp = closure_23();
  let tmp3 = children;
  const obj = PlatformUtils;
  if (obj.isIOS()) {
    const obj2 = { style: tmp.transcript, maskElement: authStore4(View, obj3), children };
    obj3 = { style: tmp.transcript, children: items };
    items = [, , ];
    const obj4 = { style: tmp.maskSolid };
    const tmp6 = _modDef7090;
    items[0] = authStore3(View, obj4);
    const obj5 = { style: tmp.maskFade, colors: items, locations, start, end };
    items[1] = authStore3(LinearGradientDefault, obj5);
    const obj6 = { style: obj7 };
    const _Math = Math;
    obj7 = { height: Math.max(0, clearance - 52) };
    items[2] = authStore3(View, obj6);
    tmp3 = authStore3(tmp6, obj2);
  }
  return tmp3;
}
const View = react_native.View;
let ConjureConnectionStore = ConjureConnectionStore_mod;
({ interruptTurn: metroImportAll, loadOlderHistory: c9, sendUserMessage: c10 } = ConjureConnectionStore);
ConjureConnectionStore = ConjureConnectionStore_mod;
({ jsx: closure_16, jsxs: closure_17, Fragment: closure_18 } = Fragment);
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
let obj2 = { container: { flex: 1 }, workNoticeBar: obj3, workNoticeIcon: obj4, workNoticeText: { flex: 1 }, transcript: { flex: 1 }, maskSolid: { flex: 1, backgroundColor: BLACK }, maskFade: { height: 52 }, transcriptArea: { flex: 1, position: "relative" }, transcriptContent: obj5, transcriptHidden: { opacity: 0 }, bottomStack: { position: "absolute", left: 0, right: 0, bottom: 0 }, notices: obj6, notice: obj7, placeholder: obj8 };
obj3 = { flexDirection: "row", alignItems: "flex-start", gap: nativeDefault.space.PX_8, paddingVertical: nativeDefault.space.PX_8, paddingLeft: nativeDefault.space.PX_12, paddingRight: nativeDefault.space.PX_4, backgroundColor: nativeDefault.colors.BACKGROUND_FEEDBACK_MOD_INFO, borderBottomWidth: 1, borderBottomColor: nativeDefault.colors.INLINENOTICE_BORDER_INFO };
createStyles = createStyles.createStyles;
obj4 = { height: nativeDefault.space.PX_20, justifyContent: "center" };
obj5 = { paddingTop: nativeDefault.space.PX_8 };
obj6 = { paddingTop: nativeDefault.space.PX_8 };
obj7 = { paddingHorizontal: nativeDefault.modules.mobile.CHAT_INPUT_CONTAINER_HORIZONTAL_PADDING, paddingBottom: nativeDefault.space.PX_8 };
obj8 = { alignItems: "center", justifyContent: "center", gap: nativeDefault.space.PX_8, paddingHorizontal: nativeDefault.space.PX_16, paddingVertical: nativeDefault.space.PX_24 };
let closure_23 = createStyles(obj2);
const result = size.fileFinishedImporting("modules/conjure/chat/native/ConjureNativeChat.tsx");

export default function ConjureNativeChat(projectId) {
  let CircleInformationIcon;
  let FlashList;
  let InlineNotice;
  let Provider;
  let Text;
  let _undefined2;
  let _undefined3;
  let _undefined4;
  let _undefined5;
  let _undefined6;
  let _undefined7;
  let _undefined8;
  let blocked;
  let c14;
  let c15;
  let c18;
  let c19;
  let c36;
  let c44;
  let c45;
  let c55;
  let c72;
  let composerRef;
  let hidden;
  let intl4;
  let items71;
  let items72;
  let items73;
  let items74;
  let items75;
  let items77;
  let notices;
  let obj12;
  let obj14;
  let obj17;
  let obj20;
  let obj22;
  let obj23;
  let obj26;
  let obj34;
  let obj36;
  let obj37;
  let obj39;
  let obj41;
  let obj43;
  let obj46;
  let obj48;
  let obj8;
  let onComposerFocusChange;
  let open;
  let retrySpokenLineResult;
  let state;
  let str2;
  let str5;
  let tmp103;
  let tmp104;
  let tmp117;
  let tmp151Result;
  let tmp151Result12;
  let tmp151Result13;
  let tmp156;
  let tmp161;
  let tmp163;
  let tmp170;
  let tmp179;
  let tmp182;
  let tmp27;
  let tmp28;
  let tmp2Result49;
  let tmp46;
  let tmp47;
  let tmp5Result7;
  let tmp68;
  let tmp84;
  let tmp91;
  const f121458 = () => {
    map = new Map();
    return map;
  };
  const f121461 = () => {
    map = new Map();
    return map;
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
  let c7;
  let stateFromStores11;
  let render_id;
  let memo1;
  set = undefined;
  let stateFromStores13;
  let memo2;
  c14 = undefined;
  c15 = undefined;
  let onToggleChecklist;
  let closure_17;
  c18 = undefined;
  c19 = undefined;
  let onTogglePlan;
  let closure_21;
  let closure_22;
  closure_23 = undefined;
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
  let closure_35;
  c36 = undefined;
  let target;
  let closure_38;
  let closure_39;
  let joined;
  let id1;
  let memo5;
  let memo6;
  c44 = undefined;
  c45 = undefined;
  let first3;
  let closure_47;
  let bound;
  let ref;
  let closure_50;
  let ref4;
  let ref5;
  let ref6;
  let ref7;
  c55 = undefined;
  let ref8;
  let callback5;
  let closure_58;
  let ref9;
  let callback6;
  let callback7;
  let historySettled;
  let callback8;
  let callback9;
  let ref10;
  let closure_66;
  let c67;
  let ref11;
  let ref12;
  let callback11;
  let ref13;
  c72 = undefined;
  let ref14;
  let ref15;
  let callback14;
  let ref16;
  let closure_77;
  let callback18;
  let ref17;
  let ref18;
  let closure_81;
  let ref19;
  ({ composerRef, onComposerFocusChange } = projectId);
  let tmp = closure_23();
  let tmp2 = projectId;
  let tmp3 = dependencyMap;
  let obj = projectId(504);
  items = [c7];
  const stateFromStores = obj.useStateFromStores(items, () => "active" === state.getState(), []);
  let tmp5 = num;
  let tmp6 = num(19632)(projectId);
  let tmp7 = num(19633)(projectId);
  const tmp8 = num(19634)(projectId);
  const tmp9 = num(19635)(projectId);
  let obj2 = projectId(19635);
  const conjureRemixStartedAt = obj2.useConjureRemixStartedAt(projectId);
  const bottom = num(1637)().bottom;
  let obj3 = projectId(504);
  const items1 = [stateFromStores4];
  const stateFromStores1 = obj3.useStateFromStores(items1, () => {
    const internal = num(dependencyMap[11]).internal;
    return internal.resolveSemanticColor(stateFromStores4.theme, num(dependencyMap[11]).colors.BACKGROUND_BASE_LOW);
  });
  let tmp12 = projectId(7992);
  let tmp13 = stateFromStores;
  const useAckConjureProjectWhileViewing = tmp12.useAckConjureProjectWhileViewing;
  if (stateFromStores) {
    tmp13 = !hidden;
  }
  const ackConjureProjectWhileViewing = useAckConjureProjectWhileViewing(projectId, tmp13);
  const tmp15 = c15;
  const items2 = [c15];
  const items3 = [projectId];
  const tmp2Result = tmp2(504);
  stateFromStores2 = tmp2Result.useStateFromStores(items2, () => ConjureChatStore.getMessages(projectId), items3);
  const items4 = [memo2];
  const items5 = [projectId];
  const tmp2Result28 = tmp2(504);
  stateFromStores3 = tmp2Result28.useStateFromStores(items4, () => ConjurePublishStatusStore.getPublishStatus(projectId), items5);
  const obj7 = stateFromStores3;
  const items6 = [stateFromStores2, stateFromStores3];
  memo = stateFromStores3.useMemo(() => {
    const obj = conjurePublishCard;
    return obj.withLivePublishCard(stateFromStores2, stateFromStores3);
  }, items6);
  const tmp2Result29 = tmp2(19637);
  const conjureQueuedMessages = tmp2Result29.useConjureQueuedMessages(projectId);
  const items7 = [c15];
  const items8 = [projectId];
  const tmp2Result30 = tmp2(504);
  stateFromStores4 = tmp2Result30.useStateFromStores(items7, () => ConjureChatStore.isThinking(projectId), items8);
  const items9 = [c15];
  const items10 = [projectId];
  const tmp2Result31 = tmp2(504);
  const stateFromStores5 = tmp2Result31.useStateFromStores(items9, () => ConjureChatStore.isCompacting(projectId), items10);
  const items11 = [c15];
  const items12 = [projectId];
  const tmp2Result32 = tmp2(504);
  const stateFromStores6 = tmp2Result32.useStateFromStores(items11, () => ConjureChatStore.getModelRetry(projectId), items12);
  let tmp21 = tmp5(19621)(stateFromStores6);
  const items13 = [c15];
  const items14 = [projectId];
  const tmp2Result33 = tmp2(504);
  const stateFromStores7 = tmp2Result33.useStateFromStores(items13, () => ConjureChatStore.isSaving(projectId), items14);
  const items15 = [c15];
  const items16 = [projectId];
  const tmp2Result34 = tmp2(504);
  const stateFromStores8 = tmp2Result34.useStateFromStores(items15, () => ConjureChatStore.getThinkingActivity(projectId), items16);
  const items17 = [c15];
  const items18 = [projectId];
  const tmp2Result35 = tmp2(504);
  const stateFromStores9 = tmp2Result35.useStateFromStores(items17, () => ConjureChatStore.getProjectUsage(projectId), items18);
  let tmp26 = stateFromStores2(stateFromStores3.useState(null), 2);
  [tmp27, tmp28] = tmp26;
  c7 = tmp28;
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
  const items20 = [set];
  const items21 = [projectId];
  const tmp2Result36 = tmp2(504);
  const stateFromStores10 = tmp2Result36.useStateFromStores(items20, () => ConjureConnectionStore.getConnState(projectId), items21);
  const items22 = [tmp15];
  const items23 = [projectId];
  const tmp2Result37 = tmp2(504);
  stateFromStores11 = tmp2Result37.useStateFromStores(items22, () => ConjureChatStore.hasLoadedHistory(projectId), items23);
  const items24 = [tmp15];
  const items25 = [projectId];
  const tmp2Result38 = tmp2(504);
  const stateFromStores12 = tmp2Result38.useStateFromStores(items24, () => ConjureChatStore.isHistoryUnavailable(projectId), items25);
  const tmp2Result39 = tmp2(19638);
  const chatEmptyStateResult = tmp2Result39.chatEmptyState({ historyLoaded: stateFromStores11, historyUnavailable: stateFromStores12, connState: stateFromStores10 });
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
  const items28 = [c14];
  const items29 = [projectId];
  const tmp2Result40 = tmp2(504);
  stateFromStores13 = tmp2Result40.useStateFromStores(items28, () => {
    const settings = ConjureSettingsStore.getSettings(projectId);
    let secrets;
    if (settings != null) {
      secrets = settings.secrets;
    }
    return secrets;
  }, items29);
  const items30 = [memo, stateFromStores13];
  memo2 = obj7.useMemo(() => {
    const obj = ConjureSecretRequestState;
    return obj.secretRequestStatuses(memo, stateFromStores13);
  }, items30);
  const tmp2Result41 = tmp2(19643);
  const conjureSetupAskBar = tmp2Result41.useConjureSetupAskBar(projectId, memo);
  [c14, c15] = stateFromStores2(obj7.useState(f121458), 2);
  stateFromStores2(obj7.useState(f121458), 2);
  onToggleChecklist = obj7.useCallback((arg0, arg1) => {
    let closure_0 = arg0;
    let closure_1 = arg1;
    _undefined2((get) => {
      const obj = projectId(closure_2_2[29]);
      return obj.toggleConjureCard(get, closure_0, closure_1);
    });
  }, []);
  const items31 = [memo];
  closure_17 = obj7.useMemo(() => {
    const obj = conjurePendingPlan;
    return obj.planVersions(memo);
  }, items31);
  [c18, c19] = stateFromStores2(obj7.useState(f121461), 2);
  stateFromStores2(obj7.useState(f121461), 2);
  onTogglePlan = obj7.useCallback((arg0, arg1) => {
    let closure_0 = arg0;
    let closure_1 = arg1;
    _undefined3((get) => {
      const obj = projectId(closure_2_2[29]);
      return obj.toggleConjureCard(get, closure_0, closure_1);
    });
  }, []);
  const items32 = [memo];
  closure_21 = obj7.useMemo(() => {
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
  closure_22 = obj7.useCallback((implementation_prompt) => {
    const obj = conjureAttachmentDrafts;
    obj.sendConjureCardReply(projectId, implementation_prompt.implementation_prompt);
  }, items33);
  [tmp46, tmp47] = stateFromStores2(tmp5(19651)(projectId), 2);
  stateFromStores2(tmp5(19651)(projectId), 2);
  const tmp48 = tmp5(19653)(projectId);
  const tmp2Result42 = tmp2(11078);
  const visibleConjurePublishEval = tmp2Result42.useVisibleConjurePublishEval(projectId, !hidden, stateFromStores4, tmp46);
  const items34 = [projectId];
  const items35 = [projectId];
  const callback1 = obj7.useCallback(() => {
    const intl = intl6.intl;
    authStore(projectId, intl.string(_modDef4499["t5CN3+"]));
  }, items34);
  closure_23 = obj7.useCallback((implementation_prompt, clarificationAnswers, attachments) => {
    const obj = conjureAttachmentDrafts;
    const obj2 = { clarificationAnswers, attachments };
    obj.sendConjureCardReply(projectId, implementation_prompt, obj2);
  }, items35);
  const tmp25Result15 = stateFromStores2(obj7.useState(null), 2);
  first = tmp25Result15[0];
  onDismissClarification = tmp25Result15[1];
  const tmp25Result16 = stateFromStores2(obj7.useState(null), 2);
  first1 = tmp25Result16[0];
  onDismissAppBuildRequest = tmp25Result16[1];
  const tmp55 = tmp5(19654)(projectId);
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
  if ("open" !== stateFromStores10) {
    let str = "connecting";
    tmp61 = "connecting" === stateFromStores10;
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
  closure_35 = obj7.useCallback(() => {
    const current = ref3.current;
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
        const intl = intl6.intl;
        sendConjureCardReply(projectId, intl.string(_modDef4499.EMgIuY));
      }
    }
  }, items41);
  [tmp68, c36] = stateFromStores2(obj7.useState(null), 2);
  let projectId1;
  stateFromStores2(obj7.useState(null), 2);
  if (tmp68 != null) {
    projectId1 = tmp68.projectId;
  }
  target = null;
  if (projectId1 === projectId) {
    target = tmp68.target;
  }
  const tmp25Result18 = stateFromStores2(obj7.useState(null), 2);
  closure_38 = tmp25Result18[1];
  const items42 = [projectId];
  const first2 = tmp25Result18[0];
  closure_39 = obj7.useCallback((target) => {
    const obj = { projectId, target };
    _undefined4(obj);
    closure_38((arg0) => {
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
  [obj23, c44] = stateFromStores2(obj7.useState(null), 2);
  stateFromStores2(obj7.useState(null), 2);
  [tmp84, c45] = stateFromStores2(obj7.useState(64), 2);
  stateFromStores2(obj7.useState(64), 2);
  const tmp25Result21 = stateFromStores2(obj7.useState(false), 2);
  first3 = tmp25Result21[0];
  closure_47 = tmp25Result21[1];
  const callback4 = obj7.useCallback((nativeEvent) => {
    let closure_0 = Math.round(nativeEvent.nativeEvent.layout.height);
    let tmp = _undefined6((arg0) => {
      let tmp = closure_0;
      if (arg0 === closure_0) {
        tmp = arg0;
      }
      return tmp;
    });
    closure_47(true);
  }, []);
  bound = tmp84;
  const tmp2Result43 = tmp2(1383);
  if (!tmp2Result43.isIOS()) {
    let _Math = Math;
    bound = Math.min(tmp84, 52);
  }
  ref = obj7.useRef(null);
  closure_50 = obj7.useRef(null);
  ref4 = obj7.useRef(false);
  ref5 = obj7.useRef(true);
  ref6 = obj7.useRef(0);
  ref7 = obj7.useRef(0);
  [tmp91, c55] = stateFromStores2(obj7.useState(false), 2);
  stateFromStores2(obj7.useState(false), 2);
  ref8 = obj7.useRef(false);
  callback5 = obj7.useCallback(() => {
    ref8.current = true;
    _undefined7(true);
  }, []);
  closure_58 = obj7.useRef({ viewportHeight: 0, contentHeight: 0, measuredRowCount: null });
  ref9 = obj7.useRef({ rowCount: 0, historySettled: false });
  callback6 = obj7.useCallback((arg0) => {
    let contentHeight;
    let viewportHeight;
    let tmp = arg0;
    const current = closure_58.current;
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
    const merged = Object.assign(ref9.current);
    return decideConjureTranscriptReveal(obj2);
  }, []);
  const items47 = [callback6, callback5];
  callback7 = obj7.useCallback(() => {
    if (!ref8.current) {
      const tmp2 = callback6();
      if ("reveal" !== tmp2) {
        let current = "scroll-then-confirm" === tmp2 && ref5.current;
        if (current) {
          const _requestAnimationFrame = requestAnimationFrame;
          let animationFrame = requestAnimationFrame(() => {
            let current = ref.current;
            if (current != null) {
              current.scrollToEnd({ animated: false });
            }
            const animationFrame = requestAnimationFrame(() => {
              const current = ref.current || "reveal" !== closure_1_60();
              if (!current) {
                closure_1_57();
              }
            });
          });
        }
      } else {
        callback5();
      }
    }
  }, items47);
  historySettled = tmp95;
  const items48 = [memo.length, stateFromStores11 || stateFromStores12, callback7];
  const layoutEffect1 = obj7.useLayoutEffect(() => {
    const obj = { rowCount: memo.length, historySettled };
    ref9.current = obj;
    let closure_0 = requestAnimationFrame(callback7);
    return () => cancelAnimationFrame(closure_0);
  }, items48);
  callback8 = obj7.useCallback(() => {
    const animationFrame = requestAnimationFrame(() => {
      if (ref2.current) {
        const current = ref.current;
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
  const items49 = [projectId, callback9];
  const effect3 = obj7.useEffect(() => {
    ref5.current = true;
    callback9();
  }, items49);
  const items50 = [stateFromStores11, callback9];
  const effect4 = obj7.useEffect(() => {
    const tmp = stateFromStores11;
    if (tmp) {
      callback9();
    }
  }, items50);
  ref10 = obj7.useRef(null);
  const items51 = [callback7];
  const callback10 = obj7.useCallback((nativeEvent) => {
    const height = nativeEvent.nativeEvent.layout.height;
    ref10.current = height;
    let current = ref10.current;
    const obj = conjureTranscriptScroll;
    if (obj.keepsBottomOnShrink(current, height, closure_50.current)) {
      const _requestAnimationFrame = requestAnimationFrame;
      const animationFrame = requestAnimationFrame(() => {
        const current = ref.current;
        let scrollToEndResult;
        if (current != null) {
          scrollToEndResult = current.scrollToEnd({ animated: false });
        }
        return scrollToEndResult;
      });
    }
    closure_58.current.viewportHeight = height;
    callback7();
  }, items51);
  closure_66 = obj7.useRef(null);
  [tmp103, tmp104] = stateFromStores2(obj7.useState(null), 2);
  c67 = tmp104;
  const tmp105 = null != tmp103 && tmp103.projectId !== projectId;
  stateFromStores2(obj7.useState(null), 2);
  if (tmp105) {
    tmp104(null);
  }
  ref11 = obj7.useRef(null);
  ref12 = obj7.useRef(false);
  callback11 = obj7.useCallback((current) => {
    ref11.current = current;
    ref12.current = false;
    _undefined8(current);
  }, []);
  let projectId2;
  if (tmp103 != null) {
    projectId2 = tmp103.projectId;
  }
  let tmp109 = projectId2 === projectId;
  if (tmp109) {
    const planId = tmp103.planId;
    const atResult = stateFromStores2.at(-1);
    let render_id1;
    if (atResult != null) {
      render_id1 = atResult.render_id;
    }
    tmp109 = planId === render_id1;
  }
  const items52 = [projectId, stateFromStores2, memo, callback11];
  const effect5 = obj7.useEffect(() => {
    let obj = projectId(dependencyMap[30]);
    const takeArrivedPlanResult = obj.takeArrivedPlan(closure_66, projectId, stateFromStores2);
    const tmp = projectId;
    const tmp3 = projectId;
    projectId = takeArrivedPlanResult;
    let current = closure_50.current;
    const tmp2 = dependencyMap;
    if (null != takeArrivedPlanResult) {
      if (null == current) {
        const findIndexResult = memo.findIndex((render_id) => render_id.render_id === takeArrivedPlanResult);
        num = 0;
        if (findIndexResult >= 0) {
          closure_52.current = false;
          closure_51.current = false;
          const obj2 = { projectId: tmp3, planId: takeArrivedPlanResult };
          callback11(obj2);
          const _requestAnimationFrame = requestAnimationFrame;
          const animationFrame = requestAnimationFrame(() => {
            const current = ref.current;
            let scrollToIndexResult;
            if (current != null) {
              const obj = { index: num, animated: false, viewPosition: 0 };
              scrollToIndexResult = current.scrollToIndex(obj);
            }
            return scrollToIndexResult;
          });
        }
      } else {
        tmp(tmp2[44]);
      }
    }
  }, items52);
  ref13 = obj7.useRef(false);
  const items53 = [first3, callback5];
  const effect6 = obj7.useEffect(() => {
    if (first3) {
      const _setTimeout = setTimeout;
      const timeout = setTimeout(callback5, 3000);
      return () => clearTimeout(closure_0);
    }
  }, items53);
  const items54 = [projectId];
  const callback12 = obj7.useCallback(() => {
    React4(projectId);
  }, items54);
  const callback13 = obj7.useCallback(() => {
    ref5.current = false;
    ref12.current = true;
    const obj = useKeyboardIsOpen;
    if (obj.getKeyboardIsOpen()) {
      const tmpResult = ChatInputUtils;
      tmpResult.dismissKeyboard();
    }
  }, []);
  [tmp117, c72] = stateFromStores2(obj7.useState(false), 2);
  stateFromStores2(obj7.useState(false), 2);
  ref14 = obj7.useRef(null);
  ref15 = obj7.useRef(0);
  callback14 = obj7.useCallback(() => {
    const current = ref14.current;
    const current2 = closure_50.current;
    if (null != current) {
      const current3 = ref.current;
      let layout;
      if (current3 != null) {
        layout = current3.getLayout(current);
      }
    }
    let tmp5 = null != current2;
    const tmp4 = c72;
    if (tmp5) {
      tmp5 = null != tmp;
    }
    if (tmp5) {
      tmp5 = tmp.y >= current2.offsetY + current2.viewportHeight - ref15.current;
    }
    tmp4(tmp5);
  }, []);
  const items55 = [callback6, callback5, callback8, callback11, callback14];
  const items56 = [callback7, callback8, callback9, callback14];
  const callback15 = obj7.useCallback((nativeEvent) => {
    nativeEvent = nativeEvent.nativeEvent;
    closure_50.current = { offsetY: nativeEvent.contentOffset.y, viewportHeight: nativeEvent.layoutMeasurement.height, contentHeight: nativeEvent.contentSize.height };
    if (!ref8.current) {
      const tmp3 = callback6(closure_50.current);
      if ("reveal" === tmp3) {
        callback5();
      } else {
        const current = "scroll-then-confirm" === tmp3 && ref5.current;
        if (current) {
          callback8();
        }
      }
    }
    let current2 = null != ref11.current && ref12.current;
    if (current2) {
      const obj = conjureTranscriptScroll;
      current2 = obj.isNearBottom(tmp.current);
    }
    if (current2) {
      callback11(null);
    }
    callback14();
  }, items55);
  const callback16 = obj7.useCallback((arg0, contentHeight) => {
    closure_58.current.contentHeight = contentHeight;
    closure_58.current.measuredRowCount = ref9.current.rowCount;
    callback7();
    if (!ref13.current) {
      tmp2.current = true;
      callback9();
    }
    const timestamp = Date.now();
    const current = ref5.current && timestamp < ref6.current;
    if (current) {
      const _Math = Math;
      ref6.current = Math.min(timestamp + 500, ref7.current);
      callback8();
    }
    const current2 = closure_50.current;
    if (null != current2) {
      let tmp12;
      const obj2 = { contentHeight };
      const obj = conjureTranscriptScroll;
      const isNearBottomResult = obj.isNearBottom(current2);
      const merged = Object.assign(current2);
      if (isNearBottomResult) {
        const _Math2 = Math;
        obj2.offsetY = Math.max(0, contentHeight - current2.viewportHeight);
        tmp12 = obj2;
      } else {
        tmp12 = obj2;
      }
      tmp11.current = tmp12;
      if (ref4.current) {
        tmp13.current = false;
        const current3 = ref.current;
        if (current3 != null) {
          current3.scrollToEnd({ animated: true });
        }
      }
      callback14();
    }
  }, items56);
  const items57 = [callback14];
  const memo8 = obj7.useMemo(() => {
    const obj = { itemVisiblePercentThreshold: projectId(dependencyMap[47]).MIN_VISIBLE_PERCENT };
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
  }, items57);
  if (stateFromStores7) {
    const intl3 = tmp2(1114).intl;
    memo7 = intl3.string(tmp5(4499).mKK6wB);
  } else if (null != stateFromStores6) {
    const tmp2Result44 = tmp2(19622);
    memo7 = tmp2Result44.thinkingLabelText(tmp5(4499).rOmyii, stateFromStores6, tmp21);
  } else if (stateFromStores5) {
    const intl2 = tmp2(1114).intl;
    memo7 = intl2.string(tmp5(4499).xnCAaP);
  } else if (memo7 == null) {
    let intl = tmp2(1114).intl;
    memo7 = intl.string(tmp5(4499).L9EDub);
  }
  const items58 = [memo, memo5];
  let tmp124;
  const memo9 = obj7.useMemo(() => {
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
  }, items58);
  if (null != memo5) {
    tmp124 = memo[memo5];
  }
  let checklistLiveResult = null == tmp124;
  if (!checklistLiveResult) {
    const tmp2Result45 = tmp2(19641);
    checklistLiveResult = tmp2Result45.checklistLive(tmp124);
  }
  let conjureTurnStartedAtResult;
  if (null != tmp124) {
    const tmp2Result46 = tmp2(15042);
    conjureTurnStartedAtResult = tmp2Result46.conjureTurnStartedAt(tmp124);
  }
  const items59 = [memo6];
  let tmp128;
  const memo10 = obj7.useMemo(() => {
    let runningTodoAgentsResult;
    if (null != memo6) {
      const obj = ConjureTodoAgents;
      runningTodoAgentsResult = obj.runningTodoAgents(tmp.tasks);
    } else {
      runningTodoAgentsResult = [];
    }
    return runningTodoAgentsResult;
  }, items59);
  if (null != memo5) {
    let render_id2;
    if (memo[memo5] != null) {
      render_id2 = tmp129.render_id;
    }
    tmp128 = render_id2;
  }
  let tmp131 = null != tmp128;
  if (tmp131) {
    tmp131 = null != obj23 && !obj23.has(tmp128) || tmp117;
    null != obj23 && !obj23.has(tmp128) || tmp117;
  }
  let tmp133 = null;
  if (stateFromStores4) {
    tmp133 = null;
    if (tmp79) {
      tmp133 = null;
      if (tmp131) {
        tmp133 = memo7;
      }
    }
  }
  const items60 = [bound, memo5, callback14];
  const effect7 = obj7.useEffect(() => {
    ref14.current = memo5;
    ref15.current = bound;
    let closure_0 = requestAnimationFrame(callback14);
    return () => cancelAnimationFrame(closure_0);
  }, items60);
  ref16 = obj7.useRef(num);
  const items61 = [num];
  const effect8 = obj7.useEffect(() => {
    ref16.current = num;
    let tmp = num > ref16.current;
    if (tmp) {
      let isNearBottomResult = null == closure_50.current;
      if (!isNearBottomResult) {
        const obj = conjureTranscriptScroll;
        isNearBottomResult = obj.isNearBottom(tmp2.current);
      }
      tmp = isNearBottomResult;
    }
    if (tmp) {
      const current = ref.current;
      if (current != null) {
        current.scrollToEnd({ animated: true });
      }
    }
  }, items61);
  const items62 = [memo];
  closure_77 = obj7.useMemo(() => {
    const obj = ConjureRepliedMessage;
    return obj.repliesByMessage(memo);
  }, items62);
  const items63 = [memo];
  callback18 = obj7.useCallback((arg0) => {
    let closure_0 = arg0;
    const findIndexResult = memo.findIndex((id) => {
      let tmp2 = id.id === closure_0;
      if (!tmp2) {
        const obj = projectId(closure_2_2[51]);
        tmp2 = obj.conjureMessageReplyId(id) === tmp;
      }
      return tmp2;
    });
    if (findIndexResult >= 0) {
      let tmp2 = ref5;
      ref5.current = false;
      const current = ref.current;
      if (current != null) {
        let obj = { index: findIndexResult, animated: true, viewPosition: 0.5 };
        current.scrollToIndex(obj);
      }
    }
  }, items63);
  const items64 = [target, callback18];
  const items65 = [bound, memo5];
  const callback19 = obj7.useCallback(() => {
    if (null != target) {
      callback18(tmp.id);
    }
  }, items64);
  const callback20 = obj7.useCallback(() => {
    if (null != memo5) {
      ref5.current = false;
      const current = ref.current;
      if (current != null) {
        const obj = { index: tmp, animated: true, viewPosition: 1, viewOffset: bound };
        current.scrollToIndex(obj);
      }
    }
  }, items65);
  const callback21 = obj7.useCallback(() => {
    const current = closure_50.current;
    let isNearBottomResult = null != current;
    if (isNearBottomResult) {
      const obj = conjureTranscriptScroll;
      isNearBottomResult = obj.isNearBottom(current);
    }
    if (isNearBottomResult) {
      ref4.current = true;
    }
  }, []);
  ref17 = obj7.useRef(false);
  ref18 = obj7.useRef(false);
  closure_81 = obj7.useCallback((arg0) => {
    let tmp2 = arg0;
    const tmp = ref17;
    if (arg0) {
      tmp2 = !ref18.current;
    }
    tmp.current = tmp2;
    if (arg0) {
      const _requestAnimationFrame = requestAnimationFrame;
      const animationFrame = requestAnimationFrame(() => {
        const current = ref.current;
        let scrollToEndResult;
        if (current != null) {
          scrollToEndResult = current.scrollToEnd({ animated: true });
        }
        return scrollToEndResult;
      });
    }
  }, []);
  const items66 = [num];
  const effect9 = obj7.useEffect(() => {
    ref18.current = num > 0;
    let current = ref18.current && ref17.current;
    if (current) {
      ref17.current = false;
      const _requestAnimationFrame = requestAnimationFrame;
      const animationFrame = requestAnimationFrame(() => {
        const current = ref.current;
        let scrollToEndResult;
        if (current != null) {
          scrollToEndResult = current.scrollToEnd({ animated: true });
        }
        return scrollToEndResult;
      });
    }
  }, items66);
  ref19 = obj7.useRef(false);
  const callback22 = obj7.useCallback(() => {
    ref19.current = true;
  }, []);
  const callback23 = obj7.useCallback(() => {
    ref19.current = false;
  }, []);
  const items67 = [projectId];
  const callback24 = obj7.useCallback(() => {
    const current = ref19.current;
    let keyboardIsOpen = !current;
    const tmp = ref19;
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
  const callback25 = obj7.useCallback((arg0, arg1, inReplyTo) => {
    ref4.current = true;
    let tmp3;
    const tmp = authStore;
    const tmp2 = projectId;
    if (null != inReplyTo) {
      tmp3 = { inReplyTo };
      const obj = { inReplyTo };
    }
    tmp(tmp2, arg0, arg1, tmp3);
  }, items67);
  const items68 = [projectId];
  const items69 = [projectId];
  const callback26 = obj7.useCallback((fn) => {
    const copy = ConjureManagedCopyStore.getCopy(projectId);
    if (null != copy) {
      if (!copy.updatesPaused) {
        confirmManagedCopyEditDefault(fn);
      }
    }
    fn();
  }, items68);
  let connectionLabelResult = null;
  const callback27 = obj7.useCallback(() => {
    metroImportAll(projectId);
  }, items69);
  if ("open" !== stateFromStores10) {
    const tmp2Result47 = tmp2(19622);
    connectionLabelResult = tmp2Result47.connectionLabel(stateFromStores10);
  }
  const obj4 = { style: tmp.container, children: null };
  const tmp2Result48 = tmp2(8025);
  const conjureControlActive = tmp2Result48.useConjureControlActive(projectId);
  const items70 = [onToggleChecklist(tmp5(16223), { thinking: stateFromStores4, bandHeight: 500, backgroundColor: stateFromStores1, bleedBottom: bottom }), , , ];
  let tmp149Result = null;
  if (null != tmp7) {
    const obj5 = { style: tmp.workNoticeBar, accessibilityLiveRegion: "polite", children: items71 };
    const obj6 = { style: tmp.workNoticeIcon, children: onToggleChecklist(CircleInformationIcon, obj8) };
    obj8 = { size: "xs", color: tmp5(575).colors.ICON_FEEDBACK_INFO };
    CircleInformationIcon = tmp2(6138).CircleInformationIcon;
    items71 = [onToggleChecklist(memo, obj6), , ];
    const obj9 = { variant: "body-sm/normal", color: "text-strong", style: tmp.workNoticeText, children: tmp7.message };
    items71[1] = onToggleChecklist(tmp2(5925).Text, obj9);
    const obj10 = { variant: "icon-only", size: "sm", icon: onToggleChecklist(tmp2(7106).XSmallIcon, { size: "sm" }), accessibilityLabel: intl4.string(tmp2(1114).t.WAI6xu), onPress: tmp7.onDismiss };
    const IconButton = tmp2(8276).IconButton;
    intl4 = tmp2(1114).intl;
    items71[2] = onToggleChecklist(IconButton, obj10);
    tmp149Result = tmp149(tmp150, obj5);
  }
  items70[1] = tmp149Result;
  const obj11 = { style: tmp.transcriptArea, onTouchEnd: callback24, onTouchCancel: callback23, children: closure_17(Provider, obj12) };
  obj12 = { value: callback22, children: items75 };
  Provider = tmp2(11162).ConjureCardTouchContext.Provider;
  if (first3) {
    const obj13 = { clearance: tmp84, children: onToggleChecklist(FlashList, obj14) };
    obj14 = {
      ref,
      fadingEdgeLength: 52,
      removeClippedSubviews: tmp2Result49.isIOS() && undefined,
      viewabilityConfig: memo8,
      onViewableItemsChanged: callback17,
      onScroll: callback15,
      onLayout: callback10,
      onScrollBeginDrag: callback13,
      onContentSizeChange: callback16,
      onStartReached: callback12,
      scrollEventThrottle: 16,
      keyboardShouldPersistTaps: "handled",
      keyboardDismissMode: str2,
      contentInset: tmp156,
      ListHeaderComponent: tmp151Result,
      style: items72,
      contentContainerStyle: items73,
      data: memo,
      extraData: memo4,
      maintainVisibleContentPosition: obj20,
      keyExtractor(render_id) {
          return render_id.render_id;
        },
      ListFooterComponent: closure_17(tmp161, obj22),
      ListEmptyComponent: tmp151Result12,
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
          const obj = { projectId, message: item, groupStart: flag, first: 0 === index, isNewest: item.render_id === render_id, checklistSuperseded: set.has(item.render_id), secretRequestStatus: str, checklistExpanded: obj3.conjureCardExpanded(c14, item.render_id, obj2.has(item.render_id)), onToggleChecklist, planVersion: version, planSuperseded: true === superseded, planExpanded: conjureCardExpanded(tmp10, render_id, true === superseded1), onTogglePlan, replies: closure_77.get(item.render_id), onJumpToReplied: callback18, onReply: tmp14, isReplyTarget: tmp16, onApprovePlan: tmp18, onPickIdea: tmp20, onAnswerClarification: tmp21, clarificationLive: tmp22, clarificationDismissed: tmp24, onDismissClarification, onCardInputFocusChange: tmp26, canSend, appBuildRequestDismissed: tmp27, onDismissAppBuildRequest, onRestoreVersion: tmp29 };
          flag = closure_21[index];
          const tmp = authStore3;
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
          const value = closure_17.get(item.render_id);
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
          tmp10 = c18;
          if (value4 != null) {
            superseded1 = value4.superseded;
          }
          tmp14 = undefined;
          if (canSend) {
            tmp14 = closure_39;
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
              tmp18 = closure_35;
            }
          }
          tmp20 = undefined;
          if (canSend) {
            tmp20 = closure_22;
          }
          tmp21 = undefined;
          if (canSend) {
            tmp21 = closure_23;
          }
          tmp26 = undefined;
          tmp22 = null != item.clarification && item.clarification.id === memo1;
          tmp24 = null != item.clarification && item.clarification.id === first;
          const tmp4Result4 = PlatformUtils;
          if (!tmp4Result4.isIOS()) {
            tmp26 = closure_81;
          }
          tmp29 = undefined;
          tmp27 = null != item.appBuildRequest && item.appBuildRequest.id === first1;
          if (!stateFromStores4) {
            tmp29 = dependencyMap;
          }
          return tmp(tmp3, obj);
        }
    };
    FlashList = tmp2(7792).FlashList;
    tmp2Result49 = tmp2(1383);
    tmp2Result49.isIOS() && undefined;
    str2 = "on-drag";
    const tmp154 = first;
    const tmp2Result50 = tmp2(1383);
    if (tmp2Result50.isIOS()) {
      str2 = "interactive";
    }
    tmp156 = undefined;
    const tmp2Result51 = tmp2(1383);
    if (tmp2Result51.isIOS()) {
      tmp156 = { top: num };
      const obj15 = { top: num };
    }
    tmp151Result = null;
    const tmp2Result52 = tmp2(1383);
    if (!tmp2Result52.isIOS()) {
      tmp151Result = null;
      if (num > 0) {
        const obj16 = { style: obj17 };
        obj17 = { height: num };
        tmp151Result = tmp151(tmp150, obj16);
      }
    }
    items72 = [tmp.transcript, , ];
    const tmp2Result53 = tmp2(1383);
    let tmp159 = !tmp2Result53.isIOS();
    tmp2Result53.isIOS();
    if (tmp159) {
      tmp159 = { marginBottom: tmp84 - bound };
      const obj18 = { marginBottom: tmp84 - bound };
    }
    items72[1] = tmp159;
    items72[2] = !tmp91 && tmp.transcriptHidden;
    items73 = [tmp.transcriptContent, ];
    items73[1] = { paddingBottom: bound + tmp5(575).space.PX_8 };
    let AUTOSCROLL_THRESHOLD;
    const obj19 = { paddingBottom: bound + tmp5(575).space.PX_8 };
    if (!tmp109) {
      AUTOSCROLL_THRESHOLD = tmp2(19658).AUTOSCROLL_THRESHOLD;
    }
    const obj21 = { projectId, messages: memo, draftHasText: tmp46, onAskForIdeas: tmp163, onShow: callback21 };
    tmp163 = undefined;
    obj20 = { startRenderingFromBottom: true, autoscrollToBottomThreshold: AUTOSCROLL_THRESHOLD };
    tmp161 = c18;
    const tmp5Result = tmp5(19663);
    if (tmp61) {
      tmp163 = callback1;
    }
    obj22 = { children: items74 };
    items74 = [onToggleChecklist(tmp5Result, obj21, projectId), ];
    const obj24 = { projectId };
    items74[1] = onToggleChecklist(tmp2(11161).ConjureHostApprovalCards, obj24);
    tmp151Result12 = null;
    if ("loading" !== chatEmptyStateResult) {
      let AyiQEp;
      const obj25 = { style: tmp.placeholder, children: onToggleChecklist(Text, obj26) };
      Text = tmp2(5925).Text;
      const intl5 = tmp2(1114).intl;
      const string = intl5.string;
      if ("unavailable" === chatEmptyStateResult) {
        AyiQEp = tmp5(4499).Td4Sf4;
      } else {
        AyiQEp = tmp5(4499).AyiQEp;
      }
      obj26 = { variant: "body-sm/normal", color: "text-muted", children: string(AyiQEp) };
      tmp151Result12 = tmp151(tmp150, obj25);
    }
    tmp151Result13 = tmp151(tmp154, obj13);
  } else {
    const obj27 = { style: tmp.transcript };
    tmp151Result13 = tmp151(tmp150, obj27);
  }
  items75 = [tmp151Result13, , ];
  let tmp151Result14 = null;
  if (tmp33) {
    const obj28 = { projectId };
    tmp151Result14 = tmp151(tmp5(19822), obj28);
  }
  items75[1] = tmp151Result14;
  let tmp151Result15 = null;
  if (null != tmp133) {
    const obj29 = { line: tmp133, spokenLine: retrySpokenLineResult, onJumpToActivity: callback20, bottom: tmp5(575).space.PX_12 + tmp84, todos: memo9, todosLive: checklistLiveResult, agents: memo10 };
    retrySpokenLineResult = undefined;
    const tmp5Result5 = tmp5(19824);
    if (!stateFromStores7) {
      if (null != stateFromStores6) {
        const tmp2Result54 = tmp2(19622);
        retrySpokenLineResult = tmp2Result54.retrySpokenLine(stateFromStores6);
      }
    }
    tmp151Result15 = tmp151(tmp5Result5, obj29);
  }
  items75[2] = tmp151Result15;
  items70[2] = onToggleChecklist(memo, obj11);
  const obj30 = { style: tmp.bottomStack, onLayout: callback4, children: null };
  const obj31 = { projectId, thinking: stateFromStores4, turnStartedAt: conjureTurnStartedAtResult, remixStartedAt: conjureRemixStartedAt, compacting: stateFromStores5, retry: stateFromStores6, saving: stateFromStores7, recalling: tmp170, activity: stateFromStores8, projectUsage: stateFromStores9, connLabel: connectionLabelResult, controlling: conjureControlActive, connFailed: "failed" === stateFromStores10, thinkingOpen: tmp33, onToggleThinking: callback, paused: hidden || !stateFromStores };
  tmp170 = "loading" === chatEmptyStateResult;
  const tmp5Result6 = tmp5(19825);
  if (tmp170) {
    tmp170 = 0 === memo.length;
  }
  const items76 = [onToggleChecklist(tmp5Result6, obj31), , ];
  if (null == visibleConjurePublishEval) {
    if (null == tmp9) {
      if (null == tmp6) {
        if (null == tmp8) {
          if (!tmp56) {
            let tmp151Result16 = null;
            const obj32 = { style: notices, children: items77 };
            if (null != visibleConjurePublishEval) {
              const obj33 = { style: tmp.notice, children: onToggleChecklist(tmp5(19829), obj34, visibleConjurePublishEval.publishTurnId) };
              obj34 = { pending: visibleConjurePublishEval };
              tmp151Result16 = tmp151(tmp150, obj33);
            }
            items77 = [tmp151Result16, , , , , , , ];
            let tmp151Result17 = null;
            if (null != tmp9) {
              const obj35 = { style: tmp.notice, children: onToggleChecklist(tmp2(8273).InlineNotice, obj36) };
              obj36 = { type: "critical", role: "alert", message: tmp9.message, action: obj37 };
              obj37 = { text: tmp9.retry.text, onPress: tmp9.retry.onClick };
              tmp151Result17 = tmp151(tmp150, obj35);
            }
            items77[1] = tmp151Result17;
            let tmp151Result18 = null;
            if (null != tmp6) {
              const obj38 = { style: tmp.notice, children: onToggleChecklist(tmp2(8273).InlineNotice, obj39) };
              obj39 = { type: "warning", role: "status", message: null, onDismiss: null };
              ({ message: obj68.message, onDismiss: obj68.onDismiss } = tmp6);
              tmp151Result18 = tmp151(tmp150, obj38);
            }
            items77[2] = tmp151Result18;
            let tmp151Result19 = null;
            if (null != tmp8) {
              let str4 = "warning";
              const obj40 = { style: tmp.notice, children: onToggleChecklist(InlineNotice, obj41) };
              InlineNotice = tmp2(8273).InlineNotice;
              if (tmp8.blocked) {
                str4 = "critical";
              }
              obj41 = { type: str4, role: str5, message: tmp8.message };
              str5 = "status";
              if (tmp8.blocked) {
                str5 = "alert";
              }
              tmp151Result19 = tmp151(tmp150, obj40);
            }
            items77[3] = tmp151Result19;
            let tmp151Result20 = null;
            if (null != tmp55.request) {
              const obj42 = { style: tmp.notice, children: onToggleChecklist(tmp5(19807), obj43, tmp55.request.id) };
              obj43 = { projectId, request: tmp55.request, canSend: tmp61, onDismiss: tmp55.close, onSent: callback2 };
              tmp151Result20 = tmp151(tmp150, obj42);
            }
            items77[4] = tmp151Result20;
            const obj44 = { projectId };
            items77[5] = onToggleChecklist(tmp5(19831), obj44);
            let tmp151Result21 = null;
            if (null != conjureSetupAskBar.ask) {
              const obj45 = { style: tmp.notice, children: onToggleChecklist(tmp5(19832), obj46) };
              obj46 = { projectId, ask: null, onDismiss: null };
              ({ ask: obj75.ask, dismiss: obj75.onDismiss } = conjureSetupAskBar);
              tmp151Result21 = tmp151(tmp150, obj45);
            }
            items77[6] = tmp151Result21;
            let tmp151Result22 = null;
            if (tmp56) {
              const obj47 = { style: tmp.notice, children: onToggleChecklist(tmp5Result7, obj48) };
              obj48 = { bar: tmp48, canSend: tmp179, onSendPrompt: callback25 };
              tmp179 = tmp61;
              tmp5Result7 = tmp5(19833);
              if (tmp61) {
                tmp179 = !stateFromStores4;
              }
              tmp151Result22 = tmp151(tmp150, obj47);
            }
            items77[7] = tmp151Result22;
            items76[1] = closure_17(memo, obj32);
            const obj49 = { projectId, canSend: tmp61, aiPaused: true === blocked, running: stateFromStores4, onSend: callback25, replyingTo: target, onCancelReply: callback3, onJumpToReplying: callback19, queued: conjureQueuedMessages, confirmBeforeSend: callback26, onInterrupt: tmp182, onDraftHasTextChange: tmp47, focusRequest: first2, hidden, onFocusChange: onComposerFocusChange, ref: composerRef, onSendToOtherProjects: open };
            blocked = undefined;
            const tmp5Result8 = tmp5(19834);
            if (tmp8 != null) {
              blocked = tmp8.blocked;
            }
            tmp182 = undefined;
            if (stateFromStores4) {
              tmp182 = callback27;
            }
            open = undefined;
            if (null == tmp55.request) {
              open = tmp55.open;
            }
            items76[2] = onToggleChecklist(tmp5Result8, obj49);
            obj30.children = items76;
            items70[3] = closure_17(memo, obj30);
            obj4.children = items70;
            return closure_17(memo, obj4);
          }
        }
      }
    }
  }
  notices = tmp.notices;
};
