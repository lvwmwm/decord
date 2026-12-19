// Module ID: 19273
// Function ID: 19274
// Name: ConjureNativeChat
// Dependencies: [32, 19, 17, 2124, 7863, 7827, 7876, 7807, 21, 575, 671, 5244, 504, 19274, 19275, 19276, 1634, 7820, 19277, 19278, 19279, 19280, 19282, 19284, 19285, 19289, 19290, 19291, 19292, 19293, 10872, 1113, 4381, 19295, 5953, 19296, 7808, 19283, 1381, 19299, 6994, 5827, 19300, 14634, 19301, 19302, 19303, 15190, 19304, 19144, 7627, 19307, 19143, 5762, 19330, 19478, 19480, 19481, 19486, 8103, 19463, 19488, 19489, 19490, 6925, 5789, 2]
// Exports: default

// Module 19273 (ConjureNativeChat)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import _modDef671 from "module_671" /* 671 */;
import intl5 from "intl" /* 1113 */;
import PlatformUtils from "PlatformUtils" /* 1381 */;
import _modDef4381 from "module_4381" /* 4381 */;
import LinearGradientDefault from "LinearGradient" /* 5789 */;
import ToastActionCreatorsDefault from "ToastActionCreators" /* 5953 */;
import _modDef6925 from "module_6925" /* 6925 */;
import useKeyboardIsOpen from "useKeyboardIsOpen" /* 6994 */;
import conjureChatTurns from "conjureChatTurns" /* 7808 */;
import conjurePublishCard from "conjurePublishCard" /* 19277 */;
import ConjureClarification from "ConjureClarification" /* 19280 */;
import ConjureTodoState from "ConjureTodoState" /* 19282 */;
import ConjureTimelineTree from "ConjureTimelineTree" /* 19283 */;
import ConjureSecretRequestState from "ConjureSecretRequestState" /* 19284 */;
import conjureCardOverrides from "conjureCardOverrides" /* 19289 */;
import conjurePendingPlan from "conjurePendingPlan" /* 19290 */;
import ConjureChatGrouping from "ConjureChatGrouping" /* 19291 */;
import conjureAttachmentDrafts from "conjureAttachmentDrafts" /* 19292 */;
import ConjureAppBuildRequest from "ConjureAppBuildRequest" /* 19296 */;
import conjureTranscriptScroll from "conjureTranscriptScroll" /* 19299 */;
import ConjureTodoAgents from "ConjureTodoAgents" /* 19301 */;
import ConjureRepliedMessage from "ConjureRepliedMessage" /* 19302 */;
import ConjureMessageRowDefault from "ConjureMessageRow" /* 19330 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import AppStateStore from "AppStateStore" /* 2124 */;
import ConjureConnectionStore_mod from "ConjureConnectionStore" /* 7863 */;
import ConjurePublishStatusStore from "ConjurePublishStatusStore" /* 7827 */;
import ConjureSettingsStore from "ConjureSettingsStore" /* 7876 */;
import ConjureChatStore from "ConjureChatStore" /* 7807 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5244 */;
import size from "module_2" /* 2 */;

let map, nativeEvent, set, viewableItems;

let c9;
let closure_14;
let closure_15;
let closure_16;
let metroImportAll;
let metroImportDefault;
let obj3;
let obj4;
let obj5;
let obj6;
let tmp;
const ChatInputUtils = tmp(5827);
function TranscriptFade(children) {
  let obj3;
  let obj7;
  children = children.children;
  const clearance = children.clearance;
  const tmp = closure_21();
  let tmp3 = children;
  const obj = PlatformUtils;
  if (obj.isIOS()) {
    const obj2 = { style: tmp.transcript, maskElement: authStore3(View, obj3), children };
    obj3 = { style: tmp.transcript, children: items };
    items = [, , ];
    const obj4 = { style: tmp.maskSolid };
    const tmp6 = _modDef6925;
    items[0] = gesture(View, obj4);
    const obj5 = { style: tmp.maskFade, colors: items, locations, start, end };
    items[1] = gesture(LinearGradientDefault, obj5);
    const obj6 = { style: obj7 };
    const _Math = Math;
    obj7 = { height: Math.max(0, clearance - 52) };
    items[2] = gesture(View, obj6);
    tmp3 = gesture(tmp6, obj2);
  }
  return tmp3;
}
const View = react_native.View;
let ConjureConnectionStore = ConjureConnectionStore_mod;
({ interruptTurn: metroImportDefault, loadOlderHistory: metroImportAll, sendUserMessage: c9 } = ConjureConnectionStore);
ConjureConnectionStore = ConjureConnectionStore_mod;
({ jsx: closure_14, Fragment: closure_15, jsxs: closure_16 } = Fragment);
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
let obj2 = { container: { flex: 1 }, transcript: { flex: 1 }, maskSolid: { flex: 1, backgroundColor: BLACK }, maskFade: { height: 52 }, transcriptArea: { flex: 1, position: "relative" }, transcriptContent: obj3, transcriptHidden: { opacity: 0 }, bottomStack: { position: "absolute", left: 0, right: 0, bottom: 0 }, notices: obj4, notice: obj5, placeholder: obj6 };
obj3 = { paddingTop: nativeDefault.space.PX_8 };
createStyles = createStyles.createStyles;
obj4 = { paddingTop: nativeDefault.space.PX_8 };
obj5 = { paddingHorizontal: nativeDefault.modules.mobile.CHAT_INPUT_CONTAINER_HORIZONTAL_PADDING, paddingBottom: nativeDefault.space.PX_8 };
obj6 = { alignItems: "center", justifyContent: "center", gap: nativeDefault.space.PX_8, paddingHorizontal: nativeDefault.space.PX_16, paddingVertical: nativeDefault.space.PX_24 };
let closure_21 = createStyles(obj2);
let result = size.fileFinishedImporting("modules/conjure/chat/native/ConjureNativeChat.tsx");

export default function ConjureNativeChat(projectId) {
  let FlashList;
  let InlineNotice;
  let Provider;
  let Text;
  let _undefined;
  let _undefined2;
  let _undefined3;
  let _undefined4;
  let _undefined5;
  let _undefined6;
  let _undefined7;
  let blocked;
  let c14;
  let c15;
  let c18;
  let c19;
  let c24;
  let c25;
  let c39;
  let c40;
  let c50;
  let c67;
  let hidden;
  let items64;
  let items65;
  let items66;
  let items67;
  let items69;
  let notices;
  let obj15;
  let obj17;
  let obj20;
  let obj22;
  let obj24;
  let obj26;
  let obj29;
  let obj37;
  let obj39;
  let obj40;
  let obj42;
  let obj44;
  let obj46;
  let obj49;
  let onDismissClarification;
  let open;
  let str4;
  let tmp128Result;
  let tmp128Result11;
  let tmp128Result12;
  let tmp132;
  let tmp137;
  let tmp139;
  let tmp145;
  let tmp154;
  let tmp20;
  let tmp21;
  let tmp2Result28;
  let tmp2Result32;
  let tmp39;
  let tmp40;
  let tmp65;
  let tmp72;
  let tmp84;
  let tmp85;
  let tmp98;
  const f119209 = () => {
    map = new Map();
    return map;
  };
  const f119212 = () => {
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
  let stateFromStores3;
  let stateFromStores9;
  let render_id;
  let memo1;
  set = undefined;
  let stateFromStores11;
  let memo2;
  c14 = undefined;
  c15 = undefined;
  let onToggleChecklist;
  let closure_17;
  c18 = undefined;
  c19 = undefined;
  let onTogglePlan;
  closure_21 = undefined;
  let closure_22;
  let closure_23;
  c24 = undefined;
  c25 = undefined;
  let dismissedAppBuildRequestId;
  let onDismissAppBuildRequest;
  let sent;
  let id;
  let canSend;
  let memo3;
  let ref2;
  let ref3;
  let closure_35;
  let joined;
  let memo5;
  let memo6;
  c39 = undefined;
  c40 = undefined;
  let first1;
  let closure_42;
  let bound;
  let ref;
  let closure_45;
  let ref4;
  let ref5;
  let ref6;
  let ref7;
  c50 = undefined;
  let ref8;
  let callback4;
  let closure_53;
  let ref9;
  let callback5;
  let callback6;
  let historySettled;
  let callback7;
  let callback8;
  let ref10;
  let closure_61;
  let c62;
  let ref11;
  let ref12;
  let callback10;
  let ref13;
  c67 = undefined;
  let ref14;
  let ref15;
  let callback13;
  let closure_71;
  let onJumpToReplied;
  let ref16;
  let ref17;
  let closure_75;
  let ref18;
  let tmp = closure_21();
  let tmp2 = projectId;
  let tmp3 = dependencyMap;
  let obj = projectId(504);
  items = [stateFromStores3];
  let tmp5 = num;
  const stateFromStores = obj.useStateFromStores(items, () => "active" === stateFromStores3.getState(), []);
  let tmp6 = num(19274)(projectId);
  let tmp7 = num(19275)(projectId);
  let tmp8 = num(19276)(projectId);
  let obj2 = projectId(19276);
  const conjureRemixStartedAt = obj2.useConjureRemixStartedAt(projectId);
  const bottom = num(1634)().bottom;
  let obj3 = projectId(7820);
  const ackConjureProjectWhileViewing = obj3.useAckConjureProjectWhileViewing(projectId, stateFromStores);
  const obj4 = projectId(504);
  const tmp11 = memo2;
  const items1 = [memo2];
  const items2 = [projectId];
  const stateFromStores1 = obj4.useStateFromStores(items1, () => ConjureChatStore.getMessages(projectId), items2);
  const items3 = [set];
  const items4 = [projectId];
  const obj6 = projectId(504);
  const stateFromStores2 = obj6.useStateFromStores(items3, () => ConjurePublishStatusStore.getPublishStatus(projectId), items4);
  const obj7 = stateFromStores2;
  const items5 = [stateFromStores1, stateFromStores2];
  const memo = stateFromStores2.useMemo(() => {
    const obj = conjurePublishCard;
    return obj.withLivePublishCard(stateFromStores1, stateFromStores2);
  }, items5);
  const obj8 = projectId(19278);
  const conjureQueuedMessages = obj8.useConjureQueuedMessages(projectId);
  const items6 = [memo2];
  const items7 = [projectId];
  const obj9 = projectId(504);
  stateFromStores3 = obj9.useStateFromStores(items6, () => ConjureChatStore.isThinking(projectId), items7);
  const items8 = [memo2];
  const items9 = [projectId];
  const obj10 = projectId(504);
  const stateFromStores4 = obj10.useStateFromStores(items8, () => ConjureChatStore.isCompacting(projectId), items9);
  const items10 = [memo2];
  const items11 = [projectId];
  const obj11 = projectId(504);
  const stateFromStores5 = obj11.useStateFromStores(items10, () => ConjureChatStore.isSaving(projectId), items11);
  const items12 = [memo2];
  const items13 = [projectId];
  const obj12 = projectId(504);
  const stateFromStores6 = obj12.useStateFromStores(items12, () => ConjureChatStore.getThinkingActivity(projectId), items13);
  const items14 = [memo2];
  const items15 = [projectId];
  const obj13 = projectId(504);
  const stateFromStores7 = obj13.useStateFromStores(items14, () => ConjureChatStore.getProjectUsage(projectId), items15);
  let tmp18 = stateFromStores1;
  [tmp20, tmp21] = stateFromStores1(stateFromStores2.useState(null), 2);
  let c7 = tmp21;
  let tmp22 = null == tmp20;
  const tmp19 = stateFromStores1(stateFromStores2.useState(null), 2);
  if (!tmp22) {
    let tmp23 = stateFromStores3 && tmp20 === projectId;
    tmp22 = tmp23;
  }
  if (!tmp22) {
    tmp21(null);
  }
  const items16 = [projectId];
  let tmp26 = stateFromStores3;
  const callback = obj7.useCallback(() => _undefined((arg0) => {
    let tmp = null;
    if (arg0 !== projectId) {
      tmp = projectId;
    }
    return tmp;
  }), items16);
  if (stateFromStores3) {
    tmp26 = tmp20 === projectId;
  }
  const items17 = [memo1];
  const items18 = [projectId];
  const tmp2Result = tmp2(504);
  const stateFromStores8 = tmp2Result.useStateFromStores(items17, () => ConjureConnectionStore.getConnState(projectId), items18);
  const items19 = [tmp11];
  const items20 = [projectId];
  const tmp2Result17 = tmp2(504);
  stateFromStores9 = tmp2Result17.useStateFromStores(items19, () => ConjureChatStore.hasLoadedHistory(projectId), items20);
  const items21 = [tmp11];
  const items22 = [projectId];
  const tmp2Result18 = tmp2(504);
  const stateFromStores10 = tmp2Result18.useStateFromStores(items21, () => ConjureChatStore.isHistoryUnavailable(projectId), items22);
  const tmp2Result19 = tmp2(19279);
  const chatEmptyStateResult = tmp2Result19.chatEmptyState({ historyLoaded: stateFromStores9, historyUnavailable: stateFromStores10, connState: stateFromStores8 });
  render_id = null;
  if (memo.length > 0) {
    let num2 = 1;
    render_id = memo[memo.length - 1].render_id;
  }
  const items23 = [memo];
  memo1 = obj7.useMemo(() => {
    const obj = ConjureClarification;
    const liveClarificationResult = obj.liveClarification(memo);
    id = undefined;
    if (liveClarificationResult != null) {
      id = liveClarificationResult.id;
    }
    return id;
  }, items23);
  const items24 = [memo];
  set = obj7.useMemo(() => {
    const obj = ConjureTodoState;
    return obj.supersededChecklists(memo);
  }, items24);
  const items25 = [stateFromStores11];
  const items26 = [projectId];
  const tmp2Result20 = tmp2(504);
  stateFromStores11 = tmp2Result20.useStateFromStores(items25, () => {
    const settings = ConjureSettingsStore.getSettings(projectId);
    let secrets;
    if (settings != null) {
      secrets = settings.secrets;
    }
    return secrets;
  }, items26);
  const items27 = [memo, stateFromStores11];
  memo2 = obj7.useMemo(() => {
    const obj = ConjureSecretRequestState;
    return obj.secretRequestStatuses(memo, stateFromStores11);
  }, items27);
  const tmp2Result21 = tmp2(19285);
  const conjureSetupAskBar = tmp2Result21.useConjureSetupAskBar(projectId, memo);
  [c14, c15] = tmp18(obj7.useState(f119209), 2);
  tmp18(obj7.useState(f119209), 2);
  onToggleChecklist = obj7.useCallback((arg0, arg1) => {
    let closure_0 = arg0;
    let closure_1 = arg1;
    _undefined2((get) => {
      const obj = projectId(closure_2_2[25]);
      return obj.toggleConjureCard(get, closure_0, closure_1);
    });
  }, []);
  const items28 = [memo];
  closure_17 = obj7.useMemo(() => {
    const obj = conjurePendingPlan;
    return obj.planVersions(memo);
  }, items28);
  [c18, c19] = tmp18(obj7.useState(f119212), 2);
  tmp18(obj7.useState(f119212), 2);
  onTogglePlan = obj7.useCallback((arg0, arg1) => {
    let closure_0 = arg0;
    let closure_1 = arg1;
    _undefined3((get) => {
      const obj = projectId(closure_2_2[25]);
      return obj.toggleConjureCard(get, closure_0, closure_1);
    });
  }, []);
  const items29 = [memo];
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
      tmp3 = "assistant" === key.role;
      if (tmp3) {
        tmp3 = null != key.proposal || null != key.clarification || "side_reply" === key.kind || null != key.in_reply_to;
        const tmp5 = null != key.proposal || null != key.clarification || "side_reply" === key.kind || null != key.in_reply_to;
      }
      return obj;
    }));
  }, items29);
  const items30 = [projectId];
  closure_22 = obj7.useCallback((implementation_prompt) => {
    const obj = conjureAttachmentDrafts;
    obj.sendConjureCardReply(projectId, implementation_prompt.implementation_prompt);
  }, items30);
  [tmp39, tmp40] = tmp18(tmp5(19293)(projectId), 2);
  tmp18(tmp5(19293)(projectId), 2);
  const tmp2Result22 = tmp2(10872);
  const visibleConjurePublishEval = tmp2Result22.useVisibleConjurePublishEval(projectId, !hidden, stateFromStores3, tmp39);
  const items31 = [projectId];
  const items32 = [projectId];
  const callback1 = obj7.useCallback(() => {
    const intl = intl5.intl;
    React4(projectId, intl.string(_modDef4381["t5CN3+"]));
  }, items31);
  closure_23 = obj7.useCallback((implementation_prompt, clarificationAnswers, attachments) => {
    const obj = conjureAttachmentDrafts;
    const obj2 = { clarificationAnswers, attachments };
    obj.sendConjureCardReply(projectId, implementation_prompt, obj2);
  }, items32);
  [c24, c25] = tmp18(obj7.useState(null), 2);
  tmp18(obj7.useState(null), 2);
  const tmp18Result14 = tmp18(obj7.useState(null), 2);
  dismissedAppBuildRequestId = tmp18Result14[0];
  onDismissAppBuildRequest = tmp18Result14[1];
  const tmp46 = tmp5(19295)(projectId);
  sent = tmp46.sent;
  const request = tmp46.request;
  id = undefined;
  if (request != null) {
    id = request.id;
  }
  const items33 = [id, sent];
  let tmp50 = tmp49;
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
  }, items33);
  if ("open" !== stateFromStores8) {
    let str = "connecting";
    tmp50 = "connecting" === stateFromStores8;
  }
  canSend = tmp50;
  const items34 = [memo];
  memo3 = obj7.useMemo(() => {
    const obj = conjurePendingPlan;
    return obj.pendingPlanRenderId(memo);
  }, items34);
  ref = obj7.useRef(true);
  const effect = obj7.useEffect(() => {
    ref.current = true;
    return () => {
      ref.current = false;
    };
  }, []);
  ref2 = obj7.useRef(null);
  const items35 = [projectId];
  const effect1 = obj7.useEffect(() => {
    ref2.current = null;
  }, items35);
  const items36 = [tmp50, memo3];
  const effect2 = obj7.useEffect(() => {
    const tmp = canSend && null != memo3;
    if (!tmp) {
      ref2.current = null;
    }
  }, items36);
  ref3 = obj7.useRef({ canSend: tmp50, pendingPlanId: memo3, lastMessageKey: render_id, projectId });
  const items37 = [tmp50, memo3, render_id, projectId];
  const layoutEffect = obj7.useLayoutEffect(() => {
    const obj = { canSend, pendingPlanId: memo3, lastMessageKey: render_id, projectId };
    ref3.current = obj;
  }, items37);
  const items38 = [projectId];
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
        const intl = intl5.intl;
        sendConjureCardReply(projectId, intl.string(_modDef4381.EMgIuY));
      }
    }
  }, items38);
  const arr = Array.from(memo2, (arg0) => {
    let tmp;
    let tmp2;
    [tmp, tmp2] = arg0;
    return "" + tmp + ":" + tmp2;
  });
  joined = arr.join(",");
  const items39 = [tmp50, memo3, joined, dismissedAppBuildRequestId, memo1];
  const items40 = [memo];
  const memo4 = obj7.useMemo(() => ({ canSend, pendingPlanId: memo3, secretStatusesKey: joined, dismissedAppBuildRequestId, liveClarificationId: memo1 }), items39);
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
  }, items40);
  const items41 = [memo, memo5];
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
  }, items41);
  let tmp60 = null != memo6;
  if (tmp60) {
    tmp60 = memo6.steps.length > 0 || memo6.tasks.length > 0;
  }
  const items42 = [memo6];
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
  }, items42);
  [obj22, c39] = tmp18(obj7.useState(null), 2);
  tmp18(obj7.useState(null), 2);
  [tmp65, c40] = tmp18(obj7.useState(64), 2);
  tmp18(obj7.useState(64), 2);
  const tmp18Result17 = tmp18(obj7.useState(false), 2);
  first1 = tmp18Result17[0];
  closure_42 = tmp18Result17[1];
  const callback3 = obj7.useCallback((nativeEvent) => {
    let closure_0 = Math.round(nativeEvent.nativeEvent.layout.height);
    let tmp = _undefined5((arg0) => {
      let tmp = closure_0;
      if (arg0 === closure_0) {
        tmp = arg0;
      }
      return tmp;
    });
    closure_42(true);
  }, []);
  bound = tmp65;
  const tmp2Result23 = tmp2(1381);
  if (!tmp2Result23.isIOS()) {
    let _Math = Math;
    bound = Math.min(tmp65, 52);
  }
  ref = obj7.useRef(null);
  closure_45 = obj7.useRef(null);
  ref4 = obj7.useRef(false);
  ref5 = obj7.useRef(true);
  ref6 = obj7.useRef(0);
  ref7 = obj7.useRef(0);
  [tmp72, c50] = tmp18(obj7.useState(false), 2);
  tmp18(obj7.useState(false), 2);
  ref8 = obj7.useRef(false);
  callback4 = obj7.useCallback(() => {
    ref8.current = true;
    _undefined6(true);
  }, []);
  closure_53 = obj7.useRef({ viewportHeight: 0, contentHeight: 0, measuredRowCount: null });
  ref9 = obj7.useRef({ rowCount: 0, historySettled: false });
  callback5 = obj7.useCallback((arg0) => {
    let contentHeight;
    let viewportHeight;
    let tmp = arg0;
    const current = closure_53.current;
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
  const items43 = [callback5, callback4];
  callback6 = obj7.useCallback(() => {
    if (!ref8.current) {
      const tmp2 = callback5();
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
              const current = ref.current || "reveal" !== closure_1_55();
              if (!current) {
                closure_1_52();
              }
            });
          });
        }
      } else {
        callback4();
      }
    }
  }, items43);
  historySettled = tmp76;
  const items44 = [memo.length, stateFromStores9 || stateFromStores10, callback6];
  const layoutEffect1 = obj7.useLayoutEffect(() => {
    const obj = { rowCount: memo.length, historySettled };
    ref9.current = obj;
    let closure_0 = requestAnimationFrame(callback6);
    return () => cancelAnimationFrame(closure_0);
  }, items44);
  callback7 = obj7.useCallback(() => {
    const animationFrame = requestAnimationFrame(() => {
      if (ref2.current) {
        const current = ref.current;
        if (current != null) {
          current.scrollToEnd({ animated: false });
        }
      }
    });
  }, []);
  callback8 = obj7.useCallback(() => {
    const timestamp = Date.now();
    ref6.current = timestamp + 500;
    ref7.current = timestamp + 2000;
  }, []);
  const items45 = [projectId, callback8];
  const effect3 = obj7.useEffect(() => {
    ref5.current = true;
    callback8();
  }, items45);
  const items46 = [stateFromStores9, callback8];
  const effect4 = obj7.useEffect(() => {
    const tmp = stateFromStores9;
    if (tmp) {
      callback8();
    }
  }, items46);
  ref10 = obj7.useRef(null);
  const items47 = [callback6];
  const callback9 = obj7.useCallback((nativeEvent) => {
    const height = nativeEvent.nativeEvent.layout.height;
    ref10.current = height;
    let current = ref10.current;
    const obj = conjureTranscriptScroll;
    if (obj.keepsBottomOnShrink(current, height, closure_45.current)) {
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
    closure_53.current.viewportHeight = height;
    callback6();
  }, items47);
  closure_61 = obj7.useRef(null);
  [tmp84, tmp85] = tmp18(obj7.useState(null), 2);
  c62 = tmp85;
  tmp18(obj7.useState(null), 2);
  const tmp86 = null != tmp84 && tmp84.projectId !== projectId;
  if (tmp86) {
    tmp85(null);
  }
  ref11 = obj7.useRef(null);
  ref12 = obj7.useRef(false);
  callback10 = obj7.useCallback((current) => {
    ref11.current = current;
    ref12.current = false;
    _undefined7(current);
  }, []);
  let projectId1;
  if (tmp84 != null) {
    projectId1 = tmp84.projectId;
  }
  let tmp90 = projectId1 === projectId;
  if (tmp90) {
    const planId = tmp84.planId;
    const atResult = stateFromStores1.at(-1);
    let render_id1;
    if (atResult != null) {
      render_id1 = atResult.render_id;
    }
    tmp90 = planId === render_id1;
  }
  const items48 = [projectId, stateFromStores1, memo, callback10];
  const effect5 = obj7.useEffect(() => {
    let obj = projectId(dependencyMap[26]);
    const takeArrivedPlanResult = obj.takeArrivedPlan(closure_61, projectId, stateFromStores1);
    const tmp = projectId;
    const tmp3 = projectId;
    projectId = takeArrivedPlanResult;
    let current = closure_45.current;
    const tmp2 = dependencyMap;
    if (null != takeArrivedPlanResult) {
      if (null == current) {
        const findIndexResult = memo.findIndex((render_id) => render_id.render_id === takeArrivedPlanResult);
        num = 0;
        if (findIndexResult >= 0) {
          closure_47.current = false;
          closure_46.current = false;
          const obj2 = { projectId: tmp3, planId: takeArrivedPlanResult };
          callback10(obj2);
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
        tmp(tmp2[39]);
      }
    }
  }, items48);
  ref13 = obj7.useRef(false);
  const items49 = [first1, callback4];
  const effect6 = obj7.useEffect(() => {
    if (first1) {
      const _setTimeout = setTimeout;
      const timeout = setTimeout(callback4, 3000);
      return () => clearTimeout(closure_0);
    }
  }, items49);
  const items50 = [projectId];
  const callback11 = obj7.useCallback(() => {
    metroImportAll(projectId);
  }, items50);
  const callback12 = obj7.useCallback(() => {
    ref5.current = false;
    ref12.current = true;
    const obj = useKeyboardIsOpen;
    if (obj.getKeyboardIsOpen()) {
      const tmpResult = ChatInputUtils;
      tmpResult.dismissKeyboard();
    }
  }, []);
  [tmp98, c67] = tmp18(obj7.useState(false), 2);
  tmp18(obj7.useState(false), 2);
  ref14 = obj7.useRef(null);
  ref15 = obj7.useRef(0);
  callback13 = obj7.useCallback(() => {
    const current = ref14.current;
    const current2 = closure_45.current;
    if (null != current) {
      const current3 = ref.current;
      let layout;
      if (current3 != null) {
        layout = current3.getLayout(current);
      }
    }
    let tmp5 = null != current2;
    const tmp4 = c67;
    if (tmp5) {
      tmp5 = null != tmp;
    }
    if (tmp5) {
      tmp5 = tmp.y >= current2.offsetY + current2.viewportHeight - ref15.current;
    }
    tmp4(tmp5);
  }, []);
  const items51 = [callback5, callback4, callback7, callback10, callback13];
  const items52 = [callback6, callback7, callback8, callback13];
  const callback14 = obj7.useCallback((nativeEvent) => {
    nativeEvent = nativeEvent.nativeEvent;
    closure_45.current = { offsetY: nativeEvent.contentOffset.y, viewportHeight: nativeEvent.layoutMeasurement.height, contentHeight: nativeEvent.contentSize.height };
    if (!ref8.current) {
      const tmp3 = callback5(closure_45.current);
      if ("reveal" === tmp3) {
        callback4();
      } else {
        const current = "scroll-then-confirm" === tmp3 && ref5.current;
        if (current) {
          callback7();
        }
      }
    }
    let current2 = null != ref11.current && ref12.current;
    if (current2) {
      const obj = conjureTranscriptScroll;
      current2 = obj.isNearBottom(tmp.current);
    }
    if (current2) {
      callback10(null);
    }
    callback13();
  }, items51);
  const callback15 = obj7.useCallback((arg0, contentHeight) => {
    closure_53.current.contentHeight = contentHeight;
    closure_53.current.measuredRowCount = ref9.current.rowCount;
    callback6();
    if (!ref13.current) {
      tmp2.current = true;
      callback8();
    }
    const timestamp = Date.now();
    const current = ref5.current && timestamp < ref6.current;
    if (current) {
      const _Math = Math;
      ref6.current = Math.min(timestamp + 500, ref7.current);
      callback7();
    }
    const current2 = closure_45.current;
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
      callback13();
    }
  }, items52);
  const items53 = [callback13];
  const memo8 = obj7.useMemo(() => {
    const obj = { itemVisiblePercentThreshold: projectId(dependencyMap[42]).MIN_VISIBLE_PERCENT };
    return obj;
  }, []);
  const callback16 = obj7.useCallback((viewableItems) => {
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
    _undefined4(set);
    callback13();
  }, items53);
  if (stateFromStores5) {
    const intl3 = tmp2(1113).intl;
    memo7 = intl3.string(tmp5(4381).mKK6wB);
  } else if (stateFromStores4) {
    const intl2 = tmp2(1113).intl;
    memo7 = intl2.string(tmp5(4381).xnCAaP);
  } else if (memo7 == null) {
    let intl = tmp2(1113).intl;
    memo7 = intl.string(tmp5(4381).L9EDub);
  }
  const items54 = [memo, memo5];
  let tmp105;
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
  }, items54);
  if (null != memo5) {
    tmp105 = memo[memo5];
  }
  let checklistLiveResult = null == tmp105;
  if (!checklistLiveResult) {
    const tmp2Result24 = tmp2(19282);
    checklistLiveResult = tmp2Result24.checklistLive(tmp105);
  }
  let conjureTurnStartedAtResult;
  if (null != tmp105) {
    const tmp2Result25 = tmp2(14634);
    conjureTurnStartedAtResult = tmp2Result25.conjureTurnStartedAt(tmp105);
  }
  const items55 = [memo6];
  let tmp109;
  const memo10 = obj7.useMemo(() => {
    let runningTodoAgentsResult;
    if (null != memo6) {
      const obj = ConjureTodoAgents;
      runningTodoAgentsResult = obj.runningTodoAgents(tmp.tasks);
    } else {
      runningTodoAgentsResult = [];
    }
    return runningTodoAgentsResult;
  }, items55);
  if (null != memo5) {
    let render_id2;
    if (memo[memo5] != null) {
      render_id2 = tmp110.render_id;
    }
    tmp109 = render_id2;
  }
  let tmp112 = null != tmp109;
  if (tmp112) {
    tmp112 = null != obj22 && !obj22.has(tmp109) || tmp98;
    null != obj22 && !obj22.has(tmp109) || tmp98;
  }
  let tmp114 = null;
  if (stateFromStores3) {
    tmp114 = null;
    if (tmp60) {
      tmp114 = null;
      if (tmp112) {
        tmp114 = memo7;
      }
    }
  }
  const items56 = [bound, memo5, callback13];
  const effect7 = obj7.useEffect(() => {
    ref14.current = memo5;
    ref15.current = bound;
    let closure_0 = requestAnimationFrame(callback13);
    return () => cancelAnimationFrame(closure_0);
  }, items56);
  const items57 = [memo];
  closure_71 = obj7.useMemo(() => {
    const obj = ConjureRepliedMessage;
    const repliedMessagesByIdResult = obj.repliedMessagesById(memo);
    map = new Map();
    const iter = memo[Symbol.iterator]();
    const nextResult = iter.next();
    while (iter !== undefined) {
      let tmp3 = nextResult;
      if ("assistant" === nextResult.role) {
        if (null != tmp3.in_reply_to) {
          let value = repliedMessagesByIdResult.get(tmp3.in_reply_to);
          if (null != value) {
            let result = map.set(tmp3.render_id, tmp7);
          }
        }
      }
      continue;
    }
    return map;
  }, items57);
  const items58 = [memo];
  onJumpToReplied = obj7.useCallback((arg0) => {
    let closure_0 = arg0;
    const findIndexResult = memo.findIndex((id) => id.id === closure_0);
    if (findIndexResult >= 0) {
      ref5.current = false;
      const current = ref.current;
      if (current != null) {
        const obj = { index: findIndexResult, animated: true, viewPosition: 0.5 };
        current.scrollToIndex(obj);
      }
    }
  }, items58);
  const items59 = [bound, memo5];
  const callback17 = obj7.useCallback(() => {
    if (null != memo5) {
      ref5.current = false;
      const current = ref.current;
      if (current != null) {
        const obj = { index: tmp, animated: true, viewPosition: 1, viewOffset: bound };
        current.scrollToIndex(obj);
      }
    }
  }, items59);
  const callback18 = obj7.useCallback(() => {
    const current = closure_45.current;
    let isNearBottomResult = null != current;
    if (isNearBottomResult) {
      const obj = conjureTranscriptScroll;
      isNearBottomResult = obj.isNearBottom(current);
    }
    if (isNearBottomResult) {
      ref4.current = true;
    }
  }, []);
  ref16 = obj7.useRef(false);
  ref17 = obj7.useRef(false);
  closure_75 = obj7.useCallback((arg0) => {
    let tmp2 = arg0;
    const tmp = ref16;
    if (arg0) {
      tmp2 = !ref17.current;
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
  const items60 = [num];
  const effect8 = obj7.useEffect(() => {
    ref17.current = num > 0;
    let current = ref17.current && ref16.current;
    if (current) {
      ref16.current = false;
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
  }, items60);
  ref18 = obj7.useRef(false);
  const callback19 = obj7.useCallback(() => {
    ref18.current = true;
  }, []);
  const callback20 = obj7.useCallback(() => {
    ref18.current = false;
  }, []);
  const items61 = [projectId];
  const callback21 = obj7.useCallback(() => {
    const current = ref18.current;
    let keyboardIsOpen = !current;
    const tmp = ref18;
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
  const items62 = [projectId];
  const callback22 = obj7.useCallback((arg0, arg1) => {
    ref4.current = true;
    React4(projectId, arg0, arg1);
  }, items61);
  let connectionLabelResult = null;
  const callback23 = obj7.useCallback(() => {
    metroImportDefault(projectId);
  }, items62);
  if ("open" !== stateFromStores8) {
    const tmp2Result26 = tmp2(19303);
    connectionLabelResult = tmp2Result26.connectionLabel(stateFromStores8);
  }
  const obj5 = { style: tmp.container, children: null };
  const tmp2Result27 = tmp2(15190);
  const conjureControlActive = tmp2Result27.useConjureControlActive(projectId);
  const items63 = [c14(tmp5(19304), { thinking: stateFromStores3, bleedBottom: bottom }), , ];
  const obj14 = { style: tmp.transcriptArea, onTouchEnd: callback21, onTouchCancel: callback20, children: onToggleChecklist(Provider, obj15) };
  obj15 = { value: callback19, children: items67 };
  Provider = tmp2(19144).ConjureCardTouchContext.Provider;
  if (first1) {
    const obj16 = { clearance: tmp65, children: c14(FlashList, obj17) };
    obj17 = {
      ref,
      fadingEdgeLength: 52,
      removeClippedSubviews: tmp2Result28.isIOS() && undefined,
      viewabilityConfig: memo8,
      onViewableItemsChanged: callback16,
      onScroll: callback14,
      onLayout: callback9,
      onScrollBeginDrag: callback12,
      onContentSizeChange: callback15,
      onStartReached: callback11,
      scrollEventThrottle: 16,
      keyboardShouldPersistTaps: "handled",
      contentInset: tmp132,
      ListHeaderComponent: tmp128Result,
      style: items64,
      contentContainerStyle: items65,
      data: memo,
      extraData: memo4,
      maintainVisibleContentPosition: obj24,
      keyExtractor(render_id) {
          return render_id.render_id;
        },
      ListFooterComponent: onToggleChecklist(tmp137, obj26),
      ListEmptyComponent: tmp128Result11,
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
          let tmp17;
          let tmp18;
          let tmp20;
          let tmp22;
          let tmp23;
          let tmp25;
          let version;
          ({ item, index } = arg0);
          const obj = { projectId, message: item, groupStart: flag, first: 0 === index, isNewest: item.render_id === render_id, checklistSuperseded: set.has(item.render_id), secretRequestStatus: str, checklistExpanded: obj3.conjureCardExpanded(c14, item.render_id, obj2.has(item.render_id)), onToggleChecklist, planVersion: version, planSuperseded: true === superseded, planExpanded: conjureCardExpanded(tmp10, render_id, true === superseded1), onTogglePlan, replied: closure_71.get(item.render_id), onJumpToReplied, onApprovePlan: tmp14, onPickIdea: tmp16, onAnswerClarification: tmp17, clarificationLive: tmp18, clarificationDismissed: tmp20, onDismissClarification, onCardInputFocusChange: tmp22, canSend, appBuildRequestDismissed: tmp23, onDismissAppBuildRequest, onRestoreVersion: tmp25 };
          flag = closure_21[index];
          const tmp = gesture;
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
            if (item.render_id === memo3) {
              tmp14 = closure_35;
            }
          }
          tmp16 = undefined;
          if (canSend) {
            tmp16 = closure_22;
          }
          tmp17 = undefined;
          if (canSend) {
            tmp17 = closure_23;
          }
          tmp22 = undefined;
          tmp18 = null != item.clarification && item.clarification.id === memo1;
          tmp20 = null != item.clarification && item.clarification.id === c24;
          const tmp4Result2 = PlatformUtils;
          if (!tmp4Result2.isIOS()) {
            tmp22 = closure_75;
          }
          tmp25 = undefined;
          tmp23 = null != item.appBuildRequest && item.appBuildRequest.id === first;
          if (!stateFromStores3) {
            tmp25 = dependencyMap;
          }
          return tmp(tmp3, obj);
        }
    };
    FlashList = tmp2(7627).FlashList;
    tmp2Result28 = tmp2(1381);
    tmp2Result28.isIOS() && undefined;
    tmp132 = undefined;
    const tmp130 = closure_22;
    const tmp2Result29 = tmp2(1381);
    if (tmp2Result29.isIOS()) {
      tmp132 = { top: num };
      const obj18 = { top: num };
    }
    tmp128Result = null;
    const tmp2Result30 = tmp2(1381);
    if (!tmp2Result30.isIOS()) {
      tmp128Result = null;
      if (num > 0) {
        const obj19 = { style: obj20 };
        obj20 = { height: num };
        tmp128Result = tmp128(tmp127, obj19);
      }
    }
    items64 = [tmp.transcript, , ];
    const tmp2Result31 = tmp2(1381);
    let tmp135 = !tmp2Result31.isIOS();
    tmp2Result31.isIOS();
    if (tmp135) {
      tmp135 = { marginBottom: tmp65 - bound };
      const obj21 = { marginBottom: tmp65 - bound };
    }
    items64[1] = tmp135;
    items64[2] = !tmp72 && tmp.transcriptHidden;
    items65 = [tmp.transcriptContent, ];
    items65[1] = { paddingBottom: bound + tmp5(575).space.PX_8 };
    let AUTOSCROLL_THRESHOLD;
    const obj23 = { paddingBottom: bound + tmp5(575).space.PX_8 };
    if (!tmp90) {
      AUTOSCROLL_THRESHOLD = tmp2(19299).AUTOSCROLL_THRESHOLD;
    }
    const obj25 = { projectId, messages: memo, draftHasText: tmp39, onAskForIdeas: tmp139, onShow: callback18 };
    tmp139 = undefined;
    obj24 = { startRenderingFromBottom: true, autoscrollToBottomThreshold: AUTOSCROLL_THRESHOLD };
    tmp137 = c15;
    const tmp5Result = tmp5(19307);
    if (tmp50) {
      tmp139 = callback1;
    }
    obj26 = { children: items66 };
    items66 = [c14(tmp5Result, obj25, projectId), ];
    const obj27 = { projectId };
    items66[1] = c14(tmp2(19143).ConjureHostApprovalCards, obj27);
    tmp128Result11 = null;
    if ("loading" !== chatEmptyStateResult) {
      let AyiQEp;
      const obj28 = { style: tmp.placeholder, children: c14(Text, obj29) };
      Text = tmp2(5762).Text;
      const intl4 = tmp2(1113).intl;
      const string = intl4.string;
      if ("unavailable" === chatEmptyStateResult) {
        AyiQEp = tmp5(4381).Td4Sf4;
      } else {
        AyiQEp = tmp5(4381).AyiQEp;
      }
      obj29 = { variant: "body-sm/normal", color: "text-muted", children: string(AyiQEp) };
      tmp128Result11 = tmp128(tmp127, obj28);
    }
    tmp128Result12 = tmp128(tmp130, obj16);
  } else {
    const obj30 = { style: tmp.transcript };
    tmp128Result12 = tmp128(tmp127, obj30);
  }
  items67 = [tmp128Result12, , ];
  let tmp128Result13 = null;
  if (tmp26) {
    const obj31 = { projectId };
    tmp128Result13 = tmp128(tmp5(19478), obj31);
  }
  items67[1] = tmp128Result13;
  let tmp128Result14 = null;
  if (null != tmp114) {
    const obj32 = { line: tmp114, onJumpToActivity: callback17, bottom: tmp5(575).space.PX_12 + tmp65, todos: memo9, todosLive: checklistLiveResult, agents: memo10 };
    const tmp5Result4 = tmp5(19480);
    tmp128Result14 = tmp128(tmp5Result4, obj32);
  }
  items67[2] = tmp128Result14;
  items63[1] = c14(memo, obj14);
  const obj33 = { style: tmp.bottomStack, onLayout: callback3, children: null };
  const obj34 = { projectId, thinking: stateFromStores3, turnStartedAt: conjureTurnStartedAtResult, remixStartedAt: conjureRemixStartedAt, compacting: stateFromStores4, saving: stateFromStores5, recalling: tmp145, activity: stateFromStores6, projectUsage: stateFromStores7, connLabel: connectionLabelResult, controlling: conjureControlActive, connFailed: "failed" === stateFromStores8, thinkingOpen: tmp26, onToggleThinking: callback, queuedCount: conjureQueuedMessages.length, queuedPreview: tmp2Result32.queuedPreview(conjureQueuedMessages) };
  tmp145 = "loading" === chatEmptyStateResult;
  const tmp5Result5 = tmp5(19481);
  if (tmp145) {
    tmp145 = 0 === memo.length;
  }
  tmp2Result32 = tmp2(19278);
  const items68 = [c14(tmp5Result5, obj34), , ];
  if (null == visibleConjurePublishEval) {
    if (null == tmp8) {
      if (null == tmp6) {
        if (null == tmp7) {
          let tmp128Result15 = null;
          const obj35 = { style: notices, children: items69 };
          if (null != visibleConjurePublishEval) {
            const obj36 = { style: tmp.notice, children: c14(tmp5(19486), obj37, visibleConjurePublishEval.publishTurnId) };
            obj37 = { pending: visibleConjurePublishEval };
            tmp128Result15 = tmp128(tmp127, obj36);
          }
          items69 = [tmp128Result15, , , , , , ];
          let tmp128Result16 = null;
          if (null != tmp8) {
            const obj38 = { style: tmp.notice, children: c14(tmp2(8103).InlineNotice, obj39) };
            obj39 = { type: "critical", role: "alert", message: tmp8.message, action: obj40 };
            obj40 = { text: tmp8.retry.text, onPress: tmp8.retry.onClick };
            tmp128Result16 = tmp128(tmp127, obj38);
          }
          items69[1] = tmp128Result16;
          let tmp128Result17 = null;
          if (null != tmp6) {
            const obj41 = { style: tmp.notice, children: c14(tmp2(8103).InlineNotice, obj42) };
            obj42 = { type: "warning", role: "status", message: null, onDismiss: null };
            ({ message: obj60.message, onDismiss: obj60.onDismiss } = tmp6);
            tmp128Result17 = tmp128(tmp127, obj41);
          }
          items69[2] = tmp128Result17;
          let tmp128Result18 = null;
          if (null != tmp7) {
            let str3 = "warning";
            const obj43 = { style: tmp.notice, children: c14(InlineNotice, obj44) };
            InlineNotice = tmp2(8103).InlineNotice;
            if (tmp7.blocked) {
              str3 = "critical";
            }
            obj44 = { type: str3, role: str4, message: tmp7.message };
            str4 = "status";
            if (tmp7.blocked) {
              str4 = "alert";
            }
            tmp128Result18 = tmp128(tmp127, obj43);
          }
          items69[3] = tmp128Result18;
          let tmp128Result19 = null;
          if (null != tmp46.request) {
            const obj45 = { style: tmp.notice, children: c14(tmp5(19463), obj46, tmp46.request.id) };
            obj46 = { projectId, request: tmp46.request, canSend: tmp50, onDismiss: tmp46.close, onSent: callback2 };
            tmp128Result19 = tmp128(tmp127, obj45);
          }
          items69[4] = tmp128Result19;
          const obj47 = { projectId };
          items69[5] = c14(tmp5(19488), obj47);
          let tmp128Result20 = null;
          if (null != conjureSetupAskBar.ask) {
            const obj48 = { style: tmp.notice, children: c14(tmp5(19489), obj49) };
            obj49 = { projectId, ask: null, onDismiss: null };
            ({ ask: obj67.ask, dismiss: obj67.onDismiss } = conjureSetupAskBar);
            tmp128Result20 = tmp128(tmp127, obj48);
          }
          items69[6] = tmp128Result20;
          items68[1] = onToggleChecklist(memo, obj35);
          const obj50 = { projectId, canSend: tmp50, aiPaused: true === blocked, running: stateFromStores3, onSend: callback22, onInterrupt: tmp154, onDraftHasTextChange: tmp40, hidden, onSendToOtherProjects: open };
          blocked = undefined;
          const tmp5Result6 = tmp5(19490);
          if (tmp7 != null) {
            blocked = tmp7.blocked;
          }
          tmp154 = undefined;
          if (stateFromStores3) {
            tmp154 = callback23;
          }
          open = undefined;
          if (null == tmp46.request) {
            open = tmp46.open;
          }
          items68[2] = c14(tmp5Result6, obj50);
          obj33.children = items68;
          items63[2] = onToggleChecklist(memo, obj33);
          obj5.children = items63;
          return onToggleChecklist(memo, obj5);
        }
      }
    }
  }
  notices = tmp.notices;
};
