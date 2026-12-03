// Module ID: 19189
// Function ID: 19190
// Name: ConjureNativeChat
// Dependencies: [32, 19, 17, 2122, 7763, 7728, 7777, 7710, 21, 575, 671, 5154, 504, 19190, 19191, 19192, 1632, 7720, 19193, 19194, 19195, 19196, 19198, 19200, 19201, 19205, 19206, 19207, 19208, 1112, 4356, 19209, 10631, 19211, 5861, 19212, 7711, 19199, 1380, 19214, 6896, 5737, 19215, 14340, 19216, 19217, 19218, 14884, 19219, 19069, 7529, 19222, 19068, 5672, 19243, 19390, 19392, 19393, 19398, 8000, 19376, 19400, 19401, 6827, 5699, 2]
// Exports: default

// Module 19189 (ConjureNativeChat)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import _modDef671 from "module_671" /* 671 */;
import intl5 from "intl" /* 1112 */;
import PlatformUtils from "PlatformUtils" /* 1380 */;
import _modDef4356 from "module_4356" /* 4356 */;
import LinearGradientDefault from "LinearGradient" /* 5699 */;
import ToastActionCreatorsDefault from "ToastActionCreators" /* 5861 */;
import _modDef6827 from "module_6827" /* 6827 */;
import useKeyboardIsOpen from "useKeyboardIsOpen" /* 6896 */;
import conjureChatTurns from "conjureChatTurns" /* 7711 */;
import conjurePublishCard from "conjurePublishCard" /* 19193 */;
import conjureQueuedMessage from "conjureQueuedMessage" /* 19194 */;
import ConjureClarification from "ConjureClarification" /* 19196 */;
import ConjureTodoState from "ConjureTodoState" /* 19198 */;
import ConjureTimelineTree from "ConjureTimelineTree" /* 19199 */;
import ConjureSecretRequestState from "ConjureSecretRequestState" /* 19200 */;
import conjureCardOverrides from "conjureCardOverrides" /* 19205 */;
import conjurePendingPlan from "conjurePendingPlan" /* 19206 */;
import ConjureChatGrouping from "ConjureChatGrouping" /* 19207 */;
import conjureAttachmentDrafts from "conjureAttachmentDrafts" /* 19208 */;
import ConjureAppBuildRequest from "ConjureAppBuildRequest" /* 19212 */;
import conjureTranscriptScroll from "conjureTranscriptScroll" /* 19214 */;
import ConjureTodoAgents from "ConjureTodoAgents" /* 19216 */;
import ConjureRepliedMessage from "ConjureRepliedMessage" /* 19217 */;
import ConjureMessageRowDefault from "ConjureMessageRow" /* 19243 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import AppStateStore from "AppStateStore" /* 2122 */;
import ConjureConnectionStore_mod from "ConjureConnectionStore" /* 7763 */;
import ConjurePublishStatusStore from "ConjurePublishStatusStore" /* 7728 */;
import ConjureSettingsStore from "ConjureSettingsStore" /* 7777 */;
import ConjureChatStore from "ConjureChatStore" /* 7710 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5154 */;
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
const ChatInputUtils = tmp(5737);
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
    const tmp6 = _modDef6827;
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
  let c25;
  let c26;
  let c36;
  let c37;
  let c47;
  let c64;
  let hidden;
  let items62;
  let items63;
  let items64;
  let items65;
  let items67;
  let notices;
  let obj14;
  let obj16;
  let obj19;
  let obj21;
  let obj23;
  let obj25;
  let obj28;
  let obj36;
  let obj38;
  let obj39;
  let obj41;
  let obj43;
  let obj45;
  let obj47;
  let onDismissClarification;
  let open;
  let str4;
  let tmp124Result;
  let tmp124Result11;
  let tmp124Result12;
  let tmp128;
  let tmp133;
  let tmp135;
  let tmp141;
  let tmp150;
  let tmp20;
  let tmp21;
  let tmp2Result27;
  let tmp39;
  let tmp40;
  let tmp61;
  let tmp68;
  let tmp80;
  let tmp81;
  let tmp94;
  const f118549 = () => {
    map = new Map();
    return map;
  };
  const f118552 = () => {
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
  let memo2;
  set = undefined;
  let stateFromStores11;
  let memo3;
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
  let closure_24;
  c25 = undefined;
  c26 = undefined;
  let dismissedAppBuildRequestId;
  let onDismissAppBuildRequest;
  let sent;
  let id;
  let canSend;
  let memo4;
  let joined;
  let memo6;
  let memo7;
  c36 = undefined;
  c37 = undefined;
  let first1;
  let closure_39;
  let bound;
  let closure_42;
  let ref;
  let ref2;
  let ref3;
  let ref4;
  c47 = undefined;
  let ref5;
  let callback4;
  let closure_50;
  let ref6;
  let callback5;
  let callback6;
  let historySettled;
  let callback7;
  let callback8;
  let ref7;
  let closure_58;
  let c59;
  let ref8;
  let ref9;
  let callback10;
  let ref10;
  c64 = undefined;
  let ref11;
  let ref12;
  let callback13;
  let closure_68;
  let onJumpToReplied;
  let ref13;
  let ref14;
  let closure_72;
  let ref15;
  let tmp = closure_21();
  let tmp2 = projectId;
  let tmp3 = dependencyMap;
  let obj = projectId(504);
  items = [stateFromStores3];
  let tmp5 = num;
  const stateFromStores = obj.useStateFromStores(items, () => "active" === stateFromStores3.getState(), []);
  let tmp6 = num(19190)(projectId);
  const tmp7 = num(19191)(projectId);
  let tmp8 = num(19192)(projectId);
  let obj2 = projectId(19192);
  const conjureRemixStartedAt = obj2.useConjureRemixStartedAt(projectId);
  const bottom = num(1632)().bottom;
  let obj3 = projectId(7720);
  const ackConjureProjectWhileViewing = obj3.useAckConjureProjectWhileViewing(projectId, stateFromStores);
  const obj4 = projectId(504);
  const tmp11 = memo3;
  const items1 = [memo3];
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
  const items6 = [stateFromStores1];
  const memo1 = stateFromStores2.useMemo(() => {
    const obj = conjureQueuedMessage;
    return obj.queuedUserMessages(stateFromStores1);
  }, items6);
  const items7 = [memo3];
  const items8 = [projectId];
  const obj8 = projectId(504);
  stateFromStores3 = obj8.useStateFromStores(items7, () => ConjureChatStore.isThinking(projectId), items8);
  const items9 = [memo3];
  const items10 = [projectId];
  const obj9 = projectId(504);
  const stateFromStores4 = obj9.useStateFromStores(items9, () => ConjureChatStore.isCompacting(projectId), items10);
  const items11 = [memo3];
  const items12 = [projectId];
  const obj10 = projectId(504);
  const stateFromStores5 = obj10.useStateFromStores(items11, () => ConjureChatStore.isSaving(projectId), items12);
  const items13 = [memo3];
  const items14 = [projectId];
  const obj11 = projectId(504);
  const stateFromStores6 = obj11.useStateFromStores(items13, () => ConjureChatStore.getThinkingActivity(projectId), items14);
  const items15 = [memo3];
  const items16 = [projectId];
  const obj12 = projectId(504);
  const stateFromStores7 = obj12.useStateFromStores(items15, () => ConjureChatStore.getProjectUsage(projectId), items16);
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
  const items17 = [projectId];
  let tmp26 = stateFromStores3;
  const callback = obj7.useCallback(() => _undefined((arg0) => {
    let tmp = null;
    if (arg0 !== projectId) {
      tmp = projectId;
    }
    return tmp;
  }), items17);
  if (stateFromStores3) {
    tmp26 = tmp20 === projectId;
  }
  const items18 = [memo2];
  const items19 = [projectId];
  const tmp2Result = tmp2(504);
  const stateFromStores8 = tmp2Result.useStateFromStores(items18, () => ConjureConnectionStore.getConnState(projectId), items19);
  const items20 = [tmp11];
  const items21 = [projectId];
  const tmp2Result16 = tmp2(504);
  stateFromStores9 = tmp2Result16.useStateFromStores(items20, () => ConjureChatStore.hasLoadedHistory(projectId), items21);
  const items22 = [tmp11];
  const items23 = [projectId];
  const tmp2Result17 = tmp2(504);
  const stateFromStores10 = tmp2Result17.useStateFromStores(items22, () => ConjureChatStore.isHistoryUnavailable(projectId), items23);
  const tmp2Result18 = tmp2(19195);
  const chatEmptyStateResult = tmp2Result18.chatEmptyState({ historyLoaded: stateFromStores9, historyUnavailable: stateFromStores10, connState: stateFromStores8 });
  render_id = null;
  if (memo.length > 0) {
    let num2 = 1;
    render_id = memo[memo.length - 1].render_id;
  }
  const items24 = [memo];
  memo2 = obj7.useMemo(() => {
    const obj = ConjureClarification;
    const liveClarificationResult = obj.liveClarification(memo);
    id = undefined;
    if (liveClarificationResult != null) {
      id = liveClarificationResult.id;
    }
    return id;
  }, items24);
  const items25 = [memo];
  set = obj7.useMemo(() => {
    const obj = ConjureTodoState;
    return obj.supersededChecklists(memo);
  }, items25);
  const items26 = [stateFromStores11];
  const items27 = [projectId];
  const tmp2Result19 = tmp2(504);
  stateFromStores11 = tmp2Result19.useStateFromStores(items26, () => {
    const settings = ConjureSettingsStore.getSettings(projectId);
    let secrets;
    if (settings != null) {
      secrets = settings.secrets;
    }
    return secrets;
  }, items27);
  const items28 = [memo, stateFromStores11];
  memo3 = obj7.useMemo(() => {
    const obj = ConjureSecretRequestState;
    return obj.secretRequestStatuses(memo, stateFromStores11);
  }, items28);
  const tmp2Result20 = tmp2(19201);
  const conjureSetupAskBar = tmp2Result20.useConjureSetupAskBar(projectId, memo);
  [c14, c15] = tmp18(obj7.useState(f118549), 2);
  tmp18(obj7.useState(f118549), 2);
  onToggleChecklist = obj7.useCallback((arg0, arg1) => {
    let closure_0 = arg0;
    let closure_1 = arg1;
    _undefined2((get) => {
      const obj = projectId(closure_2_2[25]);
      return obj.toggleConjureCard(get, closure_0, closure_1);
    });
  }, []);
  const items29 = [memo];
  closure_17 = obj7.useMemo(() => {
    const obj = conjurePendingPlan;
    return obj.planVersions(memo);
  }, items29);
  [c18, c19] = tmp18(obj7.useState(f118552), 2);
  tmp18(obj7.useState(f118552), 2);
  onTogglePlan = obj7.useCallback((arg0, arg1) => {
    let closure_0 = arg0;
    let closure_1 = arg1;
    _undefined3((get) => {
      const obj = projectId(closure_2_2[25]);
      return obj.toggleConjureCard(get, closure_0, closure_1);
    });
  }, []);
  const items30 = [memo];
  closure_21 = obj7.useMemo(() => {
    let obj = ConjureChatGrouping;
    return obj.groupChatRows(memo.map((key) => {
      let tmp;
      let tmp4;
      let user_id;
      const obj = { key: key.render_id, actor: tmp, authorId: user_id, boundary: render_id, separate: tmp4 };
      tmp = null;
      if ("context_boundary" !== key.kind) {
        let str = "assistant";
        if ("user" === key.role) {
          str = "user";
        }
        tmp = str;
      }
      user_id = undefined;
      if ("user" === key.role) {
        user_id = key.user_id;
      }
      render_id = undefined;
      if ("user" !== key.role) {
        render_id = key.render_id;
      }
      tmp4 = "assistant" === key.role;
      if (tmp4) {
        tmp4 = null != key.proposal || null != key.clarification || "side_reply" === key.kind || null != key.in_reply_to;
        const tmp5 = null != key.proposal || null != key.clarification || "side_reply" === key.kind || null != key.in_reply_to;
      }
      return obj;
    }));
  }, items30);
  const items31 = [projectId];
  closure_22 = obj7.useCallback(() => {
    const sendConjureCardReply = conjureAttachmentDrafts.sendConjureCardReply;
    conjureAttachmentDrafts;
    const intl = intl5.intl;
    sendConjureCardReply(projectId, intl.string(_modDef4356.EMgIuY));
  }, items31);
  const items32 = [projectId];
  closure_23 = obj7.useCallback((implementation_prompt) => {
    const obj = conjureAttachmentDrafts;
    obj.sendConjureCardReply(projectId, implementation_prompt.implementation_prompt);
  }, items32);
  [tmp39, tmp40] = tmp18(tmp5(19209)(projectId), 2);
  tmp18(tmp5(19209)(projectId), 2);
  const tmp2Result21 = tmp2(10631);
  const visibleConjurePublishEval = tmp2Result21.useVisibleConjurePublishEval(projectId, !hidden, stateFromStores3, tmp39);
  const items33 = [projectId];
  const items34 = [projectId];
  const callback1 = obj7.useCallback(() => {
    const intl = intl5.intl;
    React4(projectId, intl.string(_modDef4356["t5CN3+"]));
  }, items33);
  closure_24 = obj7.useCallback((implementation_prompt, clarificationAnswers, attachments) => {
    const obj = conjureAttachmentDrafts;
    const obj2 = { clarificationAnswers, attachments };
    obj.sendConjureCardReply(projectId, implementation_prompt, obj2);
  }, items34);
  [c25, c26] = tmp18(obj7.useState(null), 2);
  tmp18(obj7.useState(null), 2);
  const tmp18Result14 = tmp18(obj7.useState(null), 2);
  dismissedAppBuildRequestId = tmp18Result14[0];
  onDismissAppBuildRequest = tmp18Result14[1];
  const tmp46 = tmp5(19211)(projectId);
  sent = tmp46.sent;
  const request = tmp46.request;
  id = undefined;
  if (request != null) {
    id = request.id;
  }
  const items35 = [id, sent];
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
  }, items35);
  if ("open" !== stateFromStores8) {
    let str = "connecting";
    tmp50 = "connecting" === stateFromStores8;
  }
  canSend = tmp50;
  const items36 = [memo];
  memo4 = obj7.useMemo(() => {
    const obj = conjurePendingPlan;
    return obj.pendingPlanRenderId(memo);
  }, items36);
  const arr = Array.from(memo3, (arg0) => {
    let tmp;
    let tmp2;
    [tmp, tmp2] = arg0;
    return "" + tmp + ":" + tmp2;
  });
  joined = arr.join(",");
  const items37 = [tmp50, memo4, joined, dismissedAppBuildRequestId, memo2];
  const items38 = [memo];
  const memo5 = obj7.useMemo(() => ({ canSend, pendingPlanId: memo4, secretStatusesKey: joined, dismissedAppBuildRequestId, liveClarificationId: memo2 }), items37);
  memo6 = obj7.useMemo(() => {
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
  }, items38);
  const items39 = [memo, memo6];
  memo7 = obj7.useMemo(() => {
    let tmp2;
    if (null != memo6) {
      tmp2 = memo[tmp];
    }
    let timelineTree = null;
    if (null != tmp2) {
      const obj = ConjureTimelineTree;
      timelineTree = obj.buildTimelineTree(tmp2.steps, { turnActive: true });
    }
    return timelineTree;
  }, items39);
  let tmp56 = null != memo7;
  if (tmp56) {
    tmp56 = memo7.steps.length > 0 || memo7.tasks.length > 0;
  }
  const items40 = [memo7];
  let memo8 = obj7.useMemo(() => {
    let currentStepResult;
    if (null != memo7) {
      const obj = ConjureTimelineTree;
      currentStepResult = obj.currentStep(tmp.steps);
    }
    let describeNodeResult = null;
    if (null != currentStepResult) {
      const obj2 = ConjureTimelineTree;
      describeNodeResult = obj2.describeNode(currentStepResult);
    }
    return describeNodeResult;
  }, items40);
  [obj21, c36] = tmp18(obj7.useState(null), 2);
  tmp18(obj7.useState(null), 2);
  [tmp61, c37] = tmp18(obj7.useState(64), 2);
  tmp18(obj7.useState(64), 2);
  const tmp18Result17 = tmp18(obj7.useState(false), 2);
  first1 = tmp18Result17[0];
  closure_39 = tmp18Result17[1];
  const callback3 = obj7.useCallback((nativeEvent) => {
    let closure_0 = Math.round(nativeEvent.nativeEvent.layout.height);
    let tmp = _undefined5((arg0) => {
      let tmp = closure_0;
      if (arg0 === closure_0) {
        tmp = arg0;
      }
      return tmp;
    });
    closure_39(true);
  }, []);
  bound = tmp61;
  const tmp2Result22 = tmp2(1380);
  if (!tmp2Result22.isIOS()) {
    let _Math = Math;
    bound = Math.min(tmp61, 52);
  }
  obj7.useRef(null);
  closure_42 = obj7.useRef(null);
  ref = obj7.useRef(false);
  ref2 = obj7.useRef(true);
  ref3 = obj7.useRef(0);
  ref4 = obj7.useRef(0);
  [tmp68, c47] = tmp18(obj7.useState(false), 2);
  tmp18(obj7.useState(false), 2);
  ref5 = obj7.useRef(false);
  callback4 = obj7.useCallback(() => {
    ref5.current = true;
    _undefined6(true);
  }, []);
  closure_50 = obj7.useRef({ viewportHeight: 0, contentHeight: 0, measuredRowCount: null });
  ref6 = obj7.useRef({ rowCount: 0, historySettled: false });
  callback5 = obj7.useCallback((arg0) => {
    let contentHeight;
    let viewportHeight;
    let tmp = arg0;
    const current = closure_50.current;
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
    const merged = Object.assign(ref6.current);
    return decideConjureTranscriptReveal(obj2);
  }, []);
  const items41 = [callback5, callback4];
  callback6 = obj7.useCallback(() => {
    if (!ref5.current) {
      const tmp2 = callback5();
      if ("reveal" !== tmp2) {
        let current = "scroll-then-confirm" === tmp2 && ref2.current;
        if (current) {
          const _requestAnimationFrame = requestAnimationFrame;
          let animationFrame = requestAnimationFrame(() => {
            let current = ref.current;
            if (current != null) {
              current.scrollToEnd({ animated: false });
            }
            const animationFrame = requestAnimationFrame(() => {
              const current = ref.current || "reveal" !== closure_1_52();
              if (!current) {
                closure_1_49();
              }
            });
          });
        }
      } else {
        callback4();
      }
    }
  }, items41);
  historySettled = tmp72;
  const items42 = [memo.length, stateFromStores9 || stateFromStores10, callback6];
  const layoutEffect = obj7.useLayoutEffect(() => {
    const obj = { rowCount: memo.length, historySettled };
    ref6.current = obj;
    let closure_0 = requestAnimationFrame(callback6);
    return () => cancelAnimationFrame(closure_0);
  }, items42);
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
    ref3.current = timestamp + 500;
    ref4.current = timestamp + 2000;
  }, []);
  const items43 = [projectId, callback8];
  const effect = obj7.useEffect(() => {
    ref2.current = true;
    callback8();
  }, items43);
  const items44 = [stateFromStores9, callback8];
  const effect1 = obj7.useEffect(() => {
    const tmp = stateFromStores9;
    if (tmp) {
      callback8();
    }
  }, items44);
  ref7 = obj7.useRef(null);
  const items45 = [callback6];
  const callback9 = obj7.useCallback((nativeEvent) => {
    const height = nativeEvent.nativeEvent.layout.height;
    ref7.current = height;
    let current = ref7.current;
    const obj = conjureTranscriptScroll;
    if (obj.keepsBottomOnShrink(current, height, closure_42.current)) {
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
    closure_50.current.viewportHeight = height;
    callback6();
  }, items45);
  closure_58 = obj7.useRef(null);
  [tmp80, tmp81] = tmp18(obj7.useState(null), 2);
  c59 = tmp81;
  tmp18(obj7.useState(null), 2);
  const tmp82 = null != tmp80 && tmp80.projectId !== projectId;
  if (tmp82) {
    tmp81(null);
  }
  ref8 = obj7.useRef(null);
  ref9 = obj7.useRef(false);
  callback10 = obj7.useCallback((current) => {
    ref8.current = current;
    ref9.current = false;
    _undefined7(current);
  }, []);
  let projectId1;
  if (tmp80 != null) {
    projectId1 = tmp80.projectId;
  }
  let tmp86 = projectId1 === projectId;
  if (tmp86) {
    const planId = tmp80.planId;
    const atResult = stateFromStores1.at(-1);
    let render_id1;
    if (atResult != null) {
      render_id1 = atResult.render_id;
    }
    tmp86 = planId === render_id1;
  }
  const items46 = [projectId, stateFromStores1, memo, callback10];
  const effect2 = obj7.useEffect(() => {
    let obj = projectId(dependencyMap[26]);
    const takeArrivedPlanResult = obj.takeArrivedPlan(closure_58, projectId, stateFromStores1);
    const tmp = projectId;
    const tmp3 = projectId;
    projectId = takeArrivedPlanResult;
    let current = closure_42.current;
    const tmp2 = dependencyMap;
    if (null != takeArrivedPlanResult) {
      if (null == current) {
        const findIndexResult = memo.findIndex((render_id) => render_id.render_id === takeArrivedPlanResult);
        num = 0;
        if (findIndexResult >= 0) {
          closure_44.current = false;
          closure_43.current = false;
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
  }, items46);
  ref10 = obj7.useRef(false);
  const items47 = [first1, callback4];
  const effect3 = obj7.useEffect(() => {
    if (first1) {
      const _setTimeout = setTimeout;
      const timeout = setTimeout(callback4, 3000);
      return () => clearTimeout(closure_0);
    }
  }, items47);
  const items48 = [projectId];
  const callback11 = obj7.useCallback(() => {
    metroImportAll(projectId);
  }, items48);
  const callback12 = obj7.useCallback(() => {
    ref2.current = false;
    ref9.current = true;
    const obj = useKeyboardIsOpen;
    if (obj.getKeyboardIsOpen()) {
      const tmpResult = ChatInputUtils;
      tmpResult.dismissKeyboard();
    }
  }, []);
  [tmp94, c64] = tmp18(obj7.useState(false), 2);
  tmp18(obj7.useState(false), 2);
  ref11 = obj7.useRef(null);
  ref12 = obj7.useRef(0);
  callback13 = obj7.useCallback(() => {
    const current = ref11.current;
    const current2 = closure_42.current;
    if (null != current) {
      const current3 = ref.current;
      let layout;
      if (current3 != null) {
        layout = current3.getLayout(current);
      }
    }
    let tmp5 = null != current2;
    const tmp4 = c64;
    if (tmp5) {
      tmp5 = null != tmp;
    }
    if (tmp5) {
      tmp5 = tmp.y >= current2.offsetY + current2.viewportHeight - ref12.current;
    }
    tmp4(tmp5);
  }, []);
  const items49 = [callback5, callback4, callback7, callback10, callback13];
  const items50 = [callback6, callback7, callback8, callback13];
  const callback14 = obj7.useCallback((nativeEvent) => {
    nativeEvent = nativeEvent.nativeEvent;
    closure_42.current = { offsetY: nativeEvent.contentOffset.y, viewportHeight: nativeEvent.layoutMeasurement.height, contentHeight: nativeEvent.contentSize.height };
    if (!ref5.current) {
      const tmp3 = callback5(closure_42.current);
      if ("reveal" === tmp3) {
        callback4();
      } else {
        const current = "scroll-then-confirm" === tmp3 && ref2.current;
        if (current) {
          callback7();
        }
      }
    }
    let current2 = null != ref8.current && ref9.current;
    if (current2) {
      const obj = conjureTranscriptScroll;
      current2 = obj.isNearBottom(tmp.current);
    }
    if (current2) {
      callback10(null);
    }
    callback13();
  }, items49);
  const callback15 = obj7.useCallback((arg0, contentHeight) => {
    closure_50.current.contentHeight = contentHeight;
    closure_50.current.measuredRowCount = ref6.current.rowCount;
    callback6();
    if (!ref10.current) {
      tmp2.current = true;
      callback8();
    }
    const timestamp = Date.now();
    const current = ref2.current && timestamp < ref3.current;
    if (current) {
      const _Math = Math;
      ref3.current = Math.min(timestamp + 500, ref4.current);
      callback7();
    }
    const current2 = closure_42.current;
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
      if (ref.current) {
        tmp13.current = false;
        const current3 = ref.current;
        if (current3 != null) {
          current3.scrollToEnd({ animated: true });
        }
      }
      callback13();
    }
  }, items50);
  const items51 = [callback13];
  const memo9 = obj7.useMemo(() => {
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
  }, items51);
  if (stateFromStores5) {
    const intl3 = tmp2(1112).intl;
    memo8 = intl3.string(tmp5(4356).mKK6wB);
  } else if (stateFromStores4) {
    const intl2 = tmp2(1112).intl;
    memo8 = intl2.string(tmp5(4356).xnCAaP);
  } else if (memo8 == null) {
    let intl = tmp2(1112).intl;
    memo8 = intl.string(tmp5(4356).L9EDub);
  }
  const items52 = [memo, memo6];
  let tmp101;
  const memo10 = obj7.useMemo(() => {
    if (null == memo6) {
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
  }, items52);
  if (null != memo6) {
    tmp101 = memo[memo6];
  }
  let checklistLiveResult = null == tmp101;
  if (!checklistLiveResult) {
    const tmp2Result23 = tmp2(19198);
    checklistLiveResult = tmp2Result23.checklistLive(tmp101);
  }
  let conjureTurnStartedAtResult;
  if (null != tmp101) {
    const tmp2Result24 = tmp2(14340);
    conjureTurnStartedAtResult = tmp2Result24.conjureTurnStartedAt(tmp101);
  }
  const items53 = [memo7];
  let tmp105;
  const memo11 = obj7.useMemo(() => {
    let runningTodoAgentsResult;
    if (null != memo7) {
      const obj = ConjureTodoAgents;
      runningTodoAgentsResult = obj.runningTodoAgents(tmp.tasks);
    } else {
      runningTodoAgentsResult = [];
    }
    return runningTodoAgentsResult;
  }, items53);
  if (null != memo6) {
    let render_id2;
    if (memo[memo6] != null) {
      render_id2 = tmp106.render_id;
    }
    tmp105 = render_id2;
  }
  let tmp108 = null != tmp105;
  if (tmp108) {
    tmp108 = null != obj21 && !obj21.has(tmp105) || tmp94;
    null != obj21 && !obj21.has(tmp105) || tmp94;
  }
  let tmp110 = null;
  if (stateFromStores3) {
    tmp110 = null;
    if (tmp56) {
      tmp110 = null;
      if (tmp108) {
        tmp110 = memo8;
      }
    }
  }
  const items54 = [bound, memo6, callback13];
  const effect4 = obj7.useEffect(() => {
    ref11.current = memo6;
    ref12.current = bound;
    let closure_0 = requestAnimationFrame(callback13);
    return () => cancelAnimationFrame(closure_0);
  }, items54);
  const items55 = [memo];
  closure_68 = obj7.useMemo(() => {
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
  }, items55);
  const items56 = [memo];
  onJumpToReplied = obj7.useCallback((arg0) => {
    let closure_0 = arg0;
    const findIndexResult = memo.findIndex((id) => id.id === closure_0);
    if (findIndexResult >= 0) {
      ref2.current = false;
      const current = ref.current;
      if (current != null) {
        const obj = { index: findIndexResult, animated: true, viewPosition: 0.5 };
        current.scrollToIndex(obj);
      }
    }
  }, items56);
  const items57 = [bound, memo6];
  const callback17 = obj7.useCallback(() => {
    if (null != memo6) {
      ref2.current = false;
      const current = ref.current;
      if (current != null) {
        const obj = { index: tmp, animated: true, viewPosition: 1, viewOffset: bound };
        current.scrollToIndex(obj);
      }
    }
  }, items57);
  const callback18 = obj7.useCallback(() => {
    const current = closure_42.current;
    let isNearBottomResult = null != current;
    if (isNearBottomResult) {
      const obj = conjureTranscriptScroll;
      isNearBottomResult = obj.isNearBottom(current);
    }
    if (isNearBottomResult) {
      ref.current = true;
    }
  }, []);
  ref13 = obj7.useRef(false);
  ref14 = obj7.useRef(false);
  closure_72 = obj7.useCallback((arg0) => {
    let tmp2 = arg0;
    const tmp = ref13;
    if (arg0) {
      tmp2 = !ref14.current;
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
  const items58 = [num];
  const effect5 = obj7.useEffect(() => {
    ref14.current = num > 0;
    let current = ref14.current && ref13.current;
    if (current) {
      ref13.current = false;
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
  }, items58);
  ref15 = obj7.useRef(false);
  const callback19 = obj7.useCallback(() => {
    ref15.current = true;
  }, []);
  const callback20 = obj7.useCallback(() => {
    ref15.current = false;
  }, []);
  const items59 = [projectId];
  const callback21 = obj7.useCallback(() => {
    const current = ref15.current;
    let keyboardIsOpen = !current;
    const tmp = ref15;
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
  const items60 = [projectId];
  const callback22 = obj7.useCallback((arg0, arg1) => {
    ref.current = true;
    React4(projectId, arg0, arg1);
  }, items59);
  let connectionLabelResult = null;
  const callback23 = obj7.useCallback(() => {
    metroImportDefault(projectId);
  }, items60);
  if ("open" !== stateFromStores8) {
    const tmp2Result25 = tmp2(19218);
    connectionLabelResult = tmp2Result25.connectionLabel(stateFromStores8);
  }
  const obj5 = { style: tmp.container, children: null };
  const tmp2Result26 = tmp2(14884);
  const conjureControlActive = tmp2Result26.useConjureControlActive(projectId);
  const items61 = [c14(tmp5(19219), { thinking: stateFromStores3, bleedBottom: bottom }), , ];
  const obj13 = { style: tmp.transcriptArea, onTouchEnd: callback21, onTouchCancel: callback20, children: onToggleChecklist(Provider, obj14) };
  obj14 = { value: callback19, children: items65 };
  Provider = tmp2(19069).ConjureCardTouchContext.Provider;
  if (first1) {
    const obj15 = { clearance: tmp61, children: c14(FlashList, obj16) };
    obj16 = {
      ref,
      fadingEdgeLength: 52,
      removeClippedSubviews: tmp2Result27.isIOS() && undefined,
      viewabilityConfig: memo9,
      onViewableItemsChanged: callback16,
      onScroll: callback14,
      onLayout: callback9,
      onScrollBeginDrag: callback12,
      onContentSizeChange: callback15,
      onStartReached: callback11,
      scrollEventThrottle: 16,
      keyboardShouldPersistTaps: "handled",
      contentInset: tmp128,
      ListHeaderComponent: tmp124Result,
      style: items62,
      contentContainerStyle: items63,
      data: memo,
      extraData: memo5,
      maintainVisibleContentPosition: obj23,
      keyExtractor(render_id) {
          return render_id.render_id;
        },
      ListFooterComponent: onToggleChecklist(tmp133, obj25),
      ListEmptyComponent: tmp124Result11,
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
          const obj = { projectId, message: item, groupStart: flag, first: 0 === index, isNewest: item.render_id === render_id, checklistSuperseded: set.has(item.render_id), secretRequestStatus: str, checklistExpanded: obj3.conjureCardExpanded(c14, item.render_id, obj2.has(item.render_id)), onToggleChecklist, planVersion: version, planSuperseded: true === superseded, planExpanded: conjureCardExpanded(tmp10, render_id, true === superseded1), onTogglePlan, replied: closure_68.get(item.render_id), onJumpToReplied, onApprovePlan: tmp14, onPickIdea: tmp16, onAnswerClarification: tmp17, clarificationLive: tmp18, clarificationDismissed: tmp20, onDismissClarification, onCardInputFocusChange: tmp22, canSend, appBuildRequestDismissed: tmp23, onDismissAppBuildRequest, onRestoreVersion: tmp25 };
          flag = closure_21[index];
          const tmp = gesture;
          const tmp3 = ConjureMessageRowDefault;
          if (flag == null) {
            flag = true;
          }
          str = memo3.get(item.render_id);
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
            if (item.render_id === memo4) {
              tmp14 = closure_22;
            }
          }
          tmp16 = undefined;
          if (canSend) {
            tmp16 = closure_23;
          }
          tmp17 = undefined;
          if (canSend) {
            tmp17 = closure_24;
          }
          tmp22 = undefined;
          tmp18 = null != item.clarification && item.clarification.id === memo2;
          tmp20 = null != item.clarification && item.clarification.id === c25;
          const tmp4Result2 = PlatformUtils;
          if (!tmp4Result2.isIOS()) {
            tmp22 = closure_72;
          }
          tmp25 = undefined;
          tmp23 = null != item.appBuildRequest && item.appBuildRequest.id === first;
          if (!stateFromStores3) {
            tmp25 = dependencyMap;
          }
          return tmp(tmp3, obj);
        }
    };
    FlashList = tmp2(7529).FlashList;
    tmp2Result27 = tmp2(1380);
    tmp2Result27.isIOS() && undefined;
    tmp128 = undefined;
    const tmp126 = closure_22;
    const tmp2Result28 = tmp2(1380);
    if (tmp2Result28.isIOS()) {
      tmp128 = { top: num };
      const obj17 = { top: num };
    }
    tmp124Result = null;
    const tmp2Result29 = tmp2(1380);
    if (!tmp2Result29.isIOS()) {
      tmp124Result = null;
      if (num > 0) {
        const obj18 = { style: obj19 };
        obj19 = { height: num };
        tmp124Result = tmp124(tmp123, obj18);
      }
    }
    items62 = [tmp.transcript, , ];
    const tmp2Result30 = tmp2(1380);
    let tmp131 = !tmp2Result30.isIOS();
    tmp2Result30.isIOS();
    if (tmp131) {
      tmp131 = { marginBottom: tmp61 - bound };
      const obj20 = { marginBottom: tmp61 - bound };
    }
    items62[1] = tmp131;
    items62[2] = !tmp68 && tmp.transcriptHidden;
    items63 = [tmp.transcriptContent, ];
    items63[1] = { paddingBottom: bound + tmp5(575).space.PX_8 };
    let AUTOSCROLL_THRESHOLD;
    const obj22 = { paddingBottom: bound + tmp5(575).space.PX_8 };
    if (!tmp86) {
      AUTOSCROLL_THRESHOLD = tmp2(19214).AUTOSCROLL_THRESHOLD;
    }
    const obj24 = { projectId, messages: memo, draftHasText: tmp39, onAskForIdeas: tmp135, onShow: callback18 };
    tmp135 = undefined;
    obj23 = { startRenderingFromBottom: true, autoscrollToBottomThreshold: AUTOSCROLL_THRESHOLD };
    tmp133 = c15;
    const tmp5Result = tmp5(19222);
    if (tmp50) {
      tmp135 = callback1;
    }
    obj25 = { children: items64 };
    items64 = [c14(tmp5Result, obj24, projectId), ];
    const obj26 = { projectId };
    items64[1] = c14(tmp2(19068).ConjureHostApprovalCards, obj26);
    tmp124Result11 = null;
    if ("loading" !== chatEmptyStateResult) {
      let AyiQEp;
      const obj27 = { style: tmp.placeholder, children: c14(Text, obj28) };
      Text = tmp2(5672).Text;
      const intl4 = tmp2(1112).intl;
      const string = intl4.string;
      if ("unavailable" === chatEmptyStateResult) {
        AyiQEp = tmp5(4356).Td4Sf4;
      } else {
        AyiQEp = tmp5(4356).AyiQEp;
      }
      obj28 = { variant: "body-sm/normal", color: "text-muted", children: string(AyiQEp) };
      tmp124Result11 = tmp124(tmp123, obj27);
    }
    tmp124Result12 = tmp124(tmp126, obj15);
  } else {
    const obj29 = { style: tmp.transcript };
    tmp124Result12 = tmp124(tmp123, obj29);
  }
  items65 = [tmp124Result12, , ];
  let tmp124Result13 = null;
  if (tmp26) {
    const obj30 = { projectId };
    tmp124Result13 = tmp124(tmp5(19390), obj30);
  }
  items65[1] = tmp124Result13;
  let tmp124Result14 = null;
  if (null != tmp110) {
    const obj31 = { line: tmp110, onJumpToActivity: callback17, bottom: tmp5(575).space.PX_12 + tmp61, todos: memo10, todosLive: checklistLiveResult, agents: memo11 };
    const tmp5Result4 = tmp5(19392);
    tmp124Result14 = tmp124(tmp5Result4, obj31);
  }
  items65[2] = tmp124Result14;
  items61[1] = c14(memo, obj13);
  const obj32 = { style: tmp.bottomStack, onLayout: callback3, children: null };
  const obj33 = { projectId, thinking: stateFromStores3, turnStartedAt: conjureTurnStartedAtResult, remixStartedAt: conjureRemixStartedAt, compacting: stateFromStores4, saving: stateFromStores5, recalling: tmp141, activity: stateFromStores6, projectUsage: stateFromStores7, connLabel: connectionLabelResult, controlling: conjureControlActive, connFailed: "failed" === stateFromStores8, thinkingOpen: tmp26, onToggleThinking: callback, queuedCount: memo1.length };
  tmp141 = "loading" === chatEmptyStateResult;
  const tmp5Result5 = tmp5(19393);
  if (tmp141) {
    tmp141 = 0 === memo.length;
  }
  const items66 = [c14(tmp5Result5, obj33), , ];
  if (null == visibleConjurePublishEval) {
    if (null == tmp8) {
      if (null == tmp6) {
        if (null == tmp7) {
          let tmp124Result15 = null;
          const obj34 = { style: notices, children: items67 };
          if (null != visibleConjurePublishEval) {
            const obj35 = { style: tmp.notice, children: c14(tmp5(19398), obj36, visibleConjurePublishEval.publishTurnId) };
            obj36 = { pending: visibleConjurePublishEval };
            tmp124Result15 = tmp124(tmp123, obj35);
          }
          items67 = [tmp124Result15, , , , , ];
          let tmp124Result16 = null;
          if (null != tmp8) {
            const obj37 = { style: tmp.notice, children: c14(tmp2(8000).InlineNotice, obj38) };
            obj38 = { type: "critical", role: "alert", message: tmp8.message, action: obj39 };
            obj39 = { text: tmp8.retry.text, onPress: tmp8.retry.onClick };
            tmp124Result16 = tmp124(tmp123, obj37);
          }
          items67[1] = tmp124Result16;
          let tmp124Result17 = null;
          if (null != tmp6) {
            const obj40 = { style: tmp.notice, children: c14(tmp2(8000).InlineNotice, obj41) };
            obj41 = { type: "warning", role: "status", message: null, onDismiss: null };
            ({ message: obj58.message, onDismiss: obj58.onDismiss } = tmp6);
            tmp124Result17 = tmp124(tmp123, obj40);
          }
          items67[2] = tmp124Result17;
          let tmp124Result18 = null;
          if (null != tmp7) {
            let str3 = "warning";
            const obj42 = { style: tmp.notice, children: c14(InlineNotice, obj43) };
            InlineNotice = tmp2(8000).InlineNotice;
            if (tmp7.blocked) {
              str3 = "critical";
            }
            obj43 = { type: str3, role: str4, message: tmp7.message };
            str4 = "status";
            if (tmp7.blocked) {
              str4 = "alert";
            }
            tmp124Result18 = tmp124(tmp123, obj42);
          }
          items67[3] = tmp124Result18;
          let tmp124Result19 = null;
          if (null != tmp46.request) {
            const obj44 = { style: tmp.notice, children: c14(tmp5(19376), obj45, tmp46.request.id) };
            obj45 = { projectId, request: tmp46.request, canSend: tmp50, onDismiss: tmp46.close, onSent: callback2 };
            tmp124Result19 = tmp124(tmp123, obj44);
          }
          items67[4] = tmp124Result19;
          let tmp124Result20 = null;
          if (null != conjureSetupAskBar.ask) {
            const obj46 = { style: tmp.notice, children: c14(tmp5(19400), obj47) };
            obj47 = { projectId, ask: null, onDismiss: null };
            ({ ask: obj64.ask, dismiss: obj64.onDismiss } = conjureSetupAskBar);
            tmp124Result20 = tmp124(tmp123, obj46);
          }
          items67[5] = tmp124Result20;
          items66[1] = onToggleChecklist(memo, obj34);
          const obj48 = { projectId, canSend: tmp50, aiPaused: true === blocked, running: stateFromStores3, onSend: callback22, onInterrupt: tmp150, onDraftHasTextChange: tmp40, hidden, onSendToOtherProjects: open };
          blocked = undefined;
          const tmp5Result6 = tmp5(19401);
          if (tmp7 != null) {
            blocked = tmp7.blocked;
          }
          tmp150 = undefined;
          if (stateFromStores3) {
            tmp150 = callback23;
          }
          open = undefined;
          if (null == tmp46.request) {
            open = tmp46.open;
          }
          items66[2] = c14(tmp5Result6, obj48);
          obj32.children = items66;
          items61[2] = onToggleChecklist(memo, obj32);
          obj5.children = items61;
          return onToggleChecklist(memo, obj5);
        }
      }
    }
  }
  notices = tmp.notices;
};
