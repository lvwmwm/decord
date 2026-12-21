// Module ID: 19485
// Function ID: 19486
// Name: ConjureNativeChat
// Dependencies: [32, 19, 17, 2126, 7936, 7945, 7897, 7950, 7877, 21, 575, 671, 5299, 504, 19486, 19487, 19488, 1636, 7890, 19489, 19490, 19480, 19491, 19492, 19494, 19495, 19496, 19500, 19501, 19502, 19503, 19504, 19506, 10958, 1114, 4434, 19507, 6018, 19508, 7878, 19481, 1382, 19511, 7061, 5893, 19512, 19482, 14907, 19513, 19514, 19515, 15420, 19516, 11042, 7694, 19519, 11041, 5827, 19542, 19686, 19688, 19689, 19693, 8170, 19671, 19695, 19696, 19697, 19698, 6992, 5854, 2]
// Exports: default

// Module 19485 (ConjureNativeChat)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import _modDef671 from "module_671" /* 671 */;
import intl5 from "intl" /* 1114 */;
import PlatformUtils from "PlatformUtils" /* 1382 */;
import _modDef4434 from "module_4434" /* 4434 */;
import LinearGradientDefault from "LinearGradient" /* 5854 */;
import ToastActionCreatorsDefault from "ToastActionCreators" /* 6018 */;
import _modDef6992 from "module_6992" /* 6992 */;
import useKeyboardIsOpen from "useKeyboardIsOpen" /* 7061 */;
import conjureChatTurns from "conjureChatTurns" /* 7878 */;
import ConjureTimelineTree from "ConjureTimelineTree" /* 19481 */;
import conjurePublishCard from "conjurePublishCard" /* 19489 */;
import ConjureClarification from "ConjureClarification" /* 19492 */;
import ConjureTodoState from "ConjureTodoState" /* 19494 */;
import ConjureSecretRequestState from "ConjureSecretRequestState" /* 19495 */;
import conjureCardOverrides from "conjureCardOverrides" /* 19500 */;
import conjurePendingPlan from "conjurePendingPlan" /* 19501 */;
import ConjureChatGrouping from "ConjureChatGrouping" /* 19502 */;
import conjureAttachmentDrafts from "conjureAttachmentDrafts" /* 19503 */;
import ConjureAppBuildRequest from "ConjureAppBuildRequest" /* 19508 */;
import conjureTranscriptScroll from "conjureTranscriptScroll" /* 19511 */;
import ConjureTodoAgents from "ConjureTodoAgents" /* 19513 */;
import ConjureRepliedMessage from "ConjureRepliedMessage" /* 19514 */;
import confirmManagedCopyEditDefault from "confirmManagedCopyEdit" /* 19515 */;
import ConjureMessageRowDefault from "ConjureMessageRow" /* 19542 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import AppStateStore from "AppStateStore" /* 2126 */;
import ConjureConnectionStore_mod from "ConjureConnectionStore" /* 7936 */;
import ConjureManagedCopyStore from "ConjureManagedCopyStore" /* 7945 */;
import ConjurePublishStatusStore from "ConjurePublishStatusStore" /* 7897 */;
import ConjureSettingsStore from "ConjureSettingsStore" /* 7950 */;
import ConjureChatStore from "ConjureChatStore" /* 7877 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5299 */;
import size from "module_2" /* 2 */;

let map, nativeEvent, set, viewableItems;

let c9;
let closure_15;
let closure_16;
let closure_17;
let metroImportAll;
let metroImportDefault;
let obj3;
let obj4;
let obj5;
let obj6;
let tmp;
const ChatInputUtils = tmp(5893);
function TranscriptFade(children) {
  let obj3;
  let obj7;
  children = children.children;
  const clearance = children.clearance;
  const tmp = closure_22();
  let tmp3 = children;
  const obj = PlatformUtils;
  if (obj.isIOS()) {
    const obj2 = { style: tmp.transcript, maskElement: authStore4(View, obj3), children };
    obj3 = { style: tmp.transcript, children: items };
    items = [, , ];
    const obj4 = { style: tmp.maskSolid };
    const tmp6 = _modDef6992;
    items[0] = closure_15(View, obj4);
    const obj5 = { style: tmp.maskFade, colors: items, locations, start, end };
    items[1] = closure_15(LinearGradientDefault, obj5);
    const obj6 = { style: obj7 };
    const _Math = Math;
    obj7 = { height: Math.max(0, clearance - 52) };
    items[2] = closure_15(View, obj6);
    tmp3 = closure_15(tmp6, obj2);
  }
  return tmp3;
}
const View = react_native.View;
let ConjureConnectionStore = ConjureConnectionStore_mod;
({ interruptTurn: metroImportDefault, loadOlderHistory: metroImportAll, sendUserMessage: c9 } = ConjureConnectionStore);
ConjureConnectionStore = ConjureConnectionStore_mod;
({ jsx: closure_15, Fragment: closure_16, jsxs: closure_17 } = Fragment);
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
let closure_22 = createStyles(obj2);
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
  let hidden;
  let items69;
  let items70;
  let items71;
  let items72;
  let items74;
  let notices;
  let obj11;
  let obj14;
  let obj16;
  let obj19;
  let obj22;
  let obj28;
  let obj30;
  let obj31;
  let obj33;
  let obj35;
  let obj37;
  let obj40;
  let obj42;
  let obj5;
  let obj8;
  let open;
  let retrySpokenLineResult;
  let str4;
  let tmp100;
  let tmp101;
  let tmp114;
  let tmp147Result;
  let tmp147Result12;
  let tmp147Result13;
  let tmp151;
  let tmp156;
  let tmp158;
  let tmp165;
  let tmp174;
  let tmp177;
  let tmp24;
  let tmp25;
  let tmp2Result48;
  let tmp43;
  let tmp44;
  let tmp5Result7;
  let tmp65;
  let tmp81;
  let tmp88;
  const f120553 = () => {
    map = new Map();
    return map;
  };
  const f120556 = () => {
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
  let stateFromStores1;
  let stateFromStores2;
  let memo;
  let stateFromStores3;
  let c7;
  let stateFromStores10;
  let render_id;
  let memo1;
  set = undefined;
  let stateFromStores12;
  let memo2;
  c14 = undefined;
  c15 = undefined;
  let onToggleChecklist;
  let closure_17;
  c18 = undefined;
  c19 = undefined;
  let onTogglePlan;
  let closure_21;
  closure_22 = undefined;
  let closure_23;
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
  let closure_76;
  let callback18;
  let ref16;
  let ref17;
  let closure_80;
  let ref18;
  const composerRef = projectId.composerRef;
  let tmp = closure_22();
  let tmp2 = projectId;
  let tmp3 = dependencyMap;
  let obj = projectId(504);
  items = [stateFromStores3];
  let stateFromStores = obj.useStateFromStores(items, () => "active" === stateFromStores3.getState(), []);
  let tmp5 = num;
  let tmp6 = num(19486)(projectId);
  let tmp7 = num(19487)(projectId);
  let tmp8 = num(19488)(projectId);
  let obj2 = projectId(19488);
  const conjureRemixStartedAt = obj2.useConjureRemixStartedAt(projectId);
  const bottom = num(1636)().bottom;
  let tmp10 = projectId(7890);
  const useAckConjureProjectWhileViewing = tmp10.useAckConjureProjectWhileViewing;
  if (stateFromStores) {
    stateFromStores = !hidden;
  }
  const ackConjureProjectWhileViewing = useAckConjureProjectWhileViewing(projectId, stateFromStores);
  let tmp12 = c14;
  const items1 = [c14];
  const items2 = [projectId];
  const tmp2Result = tmp2(504);
  stateFromStores1 = tmp2Result.useStateFromStores(items1, () => ConjureChatStore.getMessages(projectId), items2);
  const items3 = [stateFromStores12];
  const items4 = [projectId];
  const tmp2Result27 = tmp2(504);
  stateFromStores2 = tmp2Result27.useStateFromStores(items3, () => ConjurePublishStatusStore.getPublishStatus(projectId), items4);
  const obj6 = stateFromStores2;
  const items5 = [stateFromStores1, stateFromStores2];
  memo = stateFromStores2.useMemo(() => {
    const obj = conjurePublishCard;
    return obj.withLivePublishCard(stateFromStores1, stateFromStores2);
  }, items5);
  const tmp2Result28 = tmp2(19490);
  const conjureQueuedMessages = tmp2Result28.useConjureQueuedMessages(projectId);
  const items6 = [c14];
  const items7 = [projectId];
  const tmp2Result29 = tmp2(504);
  stateFromStores3 = tmp2Result29.useStateFromStores(items6, () => ConjureChatStore.isThinking(projectId), items7);
  const items8 = [c14];
  const items9 = [projectId];
  const tmp2Result30 = tmp2(504);
  const stateFromStores4 = tmp2Result30.useStateFromStores(items8, () => ConjureChatStore.isCompacting(projectId), items9);
  const items10 = [c14];
  const items11 = [projectId];
  const tmp2Result31 = tmp2(504);
  const stateFromStores5 = tmp2Result31.useStateFromStores(items10, () => ConjureChatStore.getModelRetry(projectId), items11);
  let tmp18 = tmp5(19480)(stateFromStores5);
  const items12 = [c14];
  const items13 = [projectId];
  const tmp2Result32 = tmp2(504);
  const stateFromStores6 = tmp2Result32.useStateFromStores(items12, () => ConjureChatStore.isSaving(projectId), items13);
  const items14 = [c14];
  const items15 = [projectId];
  const tmp2Result33 = tmp2(504);
  const stateFromStores7 = tmp2Result33.useStateFromStores(items14, () => ConjureChatStore.getThinkingActivity(projectId), items15);
  const items16 = [c14];
  const items17 = [projectId];
  const tmp2Result34 = tmp2(504);
  const stateFromStores8 = tmp2Result34.useStateFromStores(items16, () => ConjureChatStore.getProjectUsage(projectId), items17);
  let tmp22 = stateFromStores1;
  [tmp24, tmp25] = stateFromStores1(stateFromStores2.useState(null), 2);
  c7 = tmp25;
  let tmp26 = null == tmp24;
  const tmp23 = stateFromStores1(stateFromStores2.useState(null), 2);
  if (!tmp26) {
    let tmp27 = stateFromStores3 && tmp24 === projectId;
    tmp26 = tmp27;
  }
  if (!tmp26) {
    tmp25(null);
  }
  const items18 = [projectId];
  let tmp30 = stateFromStores3;
  const callback = obj6.useCallback(() => _undefined((arg0) => {
    let tmp = null;
    if (arg0 !== projectId) {
      tmp = projectId;
    }
    return tmp;
  }), items18);
  if (stateFromStores3) {
    tmp30 = tmp24 === projectId;
  }
  const items19 = [memo1];
  const items20 = [projectId];
  const tmp2Result35 = tmp2(504);
  const stateFromStores9 = tmp2Result35.useStateFromStores(items19, () => ConjureConnectionStore.getConnState(projectId), items20);
  const items21 = [tmp12];
  const items22 = [projectId];
  const tmp2Result36 = tmp2(504);
  stateFromStores10 = tmp2Result36.useStateFromStores(items21, () => ConjureChatStore.hasLoadedHistory(projectId), items22);
  const items23 = [tmp12];
  const items24 = [projectId];
  const tmp2Result37 = tmp2(504);
  const stateFromStores11 = tmp2Result37.useStateFromStores(items23, () => ConjureChatStore.isHistoryUnavailable(projectId), items24);
  const tmp2Result38 = tmp2(19491);
  const chatEmptyStateResult = tmp2Result38.chatEmptyState({ historyLoaded: stateFromStores10, historyUnavailable: stateFromStores11, connState: stateFromStores9 });
  render_id = null;
  if (memo.length > 0) {
    let num2 = 1;
    render_id = memo[memo.length - 1].render_id;
  }
  const items25 = [memo];
  memo1 = obj6.useMemo(() => {
    const obj = ConjureClarification;
    const liveClarificationResult = obj.liveClarification(memo);
    id = undefined;
    if (liveClarificationResult != null) {
      id = liveClarificationResult.id;
    }
    return id;
  }, items25);
  const items26 = [memo];
  set = obj6.useMemo(() => {
    const obj = ConjureTodoState;
    return obj.supersededChecklists(memo);
  }, items26);
  const items27 = [memo2];
  const items28 = [projectId];
  const tmp2Result39 = tmp2(504);
  stateFromStores12 = tmp2Result39.useStateFromStores(items27, () => {
    const settings = ConjureSettingsStore.getSettings(projectId);
    let secrets;
    if (settings != null) {
      secrets = settings.secrets;
    }
    return secrets;
  }, items28);
  const items29 = [memo, stateFromStores12];
  memo2 = obj6.useMemo(() => {
    const obj = ConjureSecretRequestState;
    return obj.secretRequestStatuses(memo, stateFromStores12);
  }, items29);
  const tmp2Result40 = tmp2(19496);
  const conjureSetupAskBar = tmp2Result40.useConjureSetupAskBar(projectId, memo);
  [c14, c15] = tmp22(obj6.useState(f120553), 2);
  tmp22(obj6.useState(f120553), 2);
  onToggleChecklist = obj6.useCallback((arg0, arg1) => {
    let closure_0 = arg0;
    let closure_1 = arg1;
    _undefined2((get) => {
      const obj = projectId(closure_2_2[27]);
      return obj.toggleConjureCard(get, closure_0, closure_1);
    });
  }, []);
  const items30 = [memo];
  closure_17 = obj6.useMemo(() => {
    const obj = conjurePendingPlan;
    return obj.planVersions(memo);
  }, items30);
  [c18, c19] = tmp22(obj6.useState(f120556), 2);
  tmp22(obj6.useState(f120556), 2);
  onTogglePlan = obj6.useCallback((arg0, arg1) => {
    let closure_0 = arg0;
    let closure_1 = arg1;
    _undefined3((get) => {
      const obj = projectId(closure_2_2[27]);
      return obj.toggleConjureCard(get, closure_0, closure_1);
    });
  }, []);
  const items31 = [memo];
  closure_21 = obj6.useMemo(() => {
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
  }, items31);
  const items32 = [projectId];
  closure_22 = obj6.useCallback((implementation_prompt) => {
    const obj = conjureAttachmentDrafts;
    obj.sendConjureCardReply(projectId, implementation_prompt.implementation_prompt);
  }, items32);
  [tmp43, tmp44] = tmp22(tmp5(19504)(projectId), 2);
  tmp22(tmp5(19504)(projectId), 2);
  const tmp45 = tmp5(19506)(projectId);
  const tmp2Result41 = tmp2(10958);
  const visibleConjurePublishEval = tmp2Result41.useVisibleConjurePublishEval(projectId, !hidden, stateFromStores3, tmp43);
  const items33 = [projectId];
  const items34 = [projectId];
  const callback1 = obj6.useCallback(() => {
    const intl = intl5.intl;
    React4(projectId, intl.string(_modDef4434["t5CN3+"]));
  }, items33);
  closure_23 = obj6.useCallback((implementation_prompt, clarificationAnswers, attachments) => {
    const obj = conjureAttachmentDrafts;
    const obj2 = { clarificationAnswers, attachments };
    obj.sendConjureCardReply(projectId, implementation_prompt, obj2);
  }, items34);
  const tmp22Result15 = tmp22(obj6.useState(null), 2);
  first = tmp22Result15[0];
  onDismissClarification = tmp22Result15[1];
  const tmp22Result16 = tmp22(obj6.useState(null), 2);
  first1 = tmp22Result16[0];
  onDismissAppBuildRequest = tmp22Result16[1];
  const tmp52 = tmp5(19507)(projectId);
  let tmp53 = null != tmp45;
  if (tmp53) {
    tmp53 = null == memo1 || memo1 === first;
  }
  if (tmp53) {
    tmp53 = null == tmp52.request;
  }
  sent = tmp52.sent;
  const request = tmp52.request;
  id = undefined;
  if (request != null) {
    id = request.id;
  }
  const items35 = [id, sent];
  let tmp58 = tmp57;
  const callback2 = obj6.useCallback((arr) => {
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
  if ("open" !== stateFromStores9) {
    let str = "connecting";
    tmp58 = "connecting" === stateFromStores9;
  }
  canSend = tmp58;
  const items36 = [memo];
  memo3 = obj6.useMemo(() => {
    const obj = conjurePendingPlan;
    return obj.pendingPlanRenderId(memo);
  }, items36);
  ref = obj6.useRef(true);
  const effect = obj6.useEffect(() => {
    ref.current = true;
    return () => {
      ref.current = false;
    };
  }, []);
  ref2 = obj6.useRef(null);
  const items37 = [projectId];
  const effect1 = obj6.useEffect(() => {
    ref2.current = null;
  }, items37);
  const items38 = [tmp58, memo3];
  const effect2 = obj6.useEffect(() => {
    const tmp = canSend && null != memo3;
    if (!tmp) {
      ref2.current = null;
    }
  }, items38);
  ref3 = obj6.useRef({ canSend: tmp58, pendingPlanId: memo3, lastMessageKey: render_id, projectId });
  const items39 = [tmp58, memo3, render_id, projectId];
  const layoutEffect = obj6.useLayoutEffect(() => {
    const obj = { canSend, pendingPlanId: memo3, lastMessageKey: render_id, projectId };
    ref3.current = obj;
  }, items39);
  const items40 = [projectId];
  closure_35 = obj6.useCallback(() => {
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
        sendConjureCardReply(projectId, intl.string(_modDef4434.EMgIuY));
      }
    }
  }, items40);
  [tmp65, c36] = tmp22(obj6.useState(null), 2);
  let projectId1;
  tmp22(obj6.useState(null), 2);
  if (tmp65 != null) {
    projectId1 = tmp65.projectId;
  }
  target = null;
  if (projectId1 === projectId) {
    target = tmp65.target;
  }
  const tmp22Result18 = tmp22(obj6.useState(null), 2);
  closure_38 = tmp22Result18[1];
  const items41 = [projectId];
  const first2 = tmp22Result18[0];
  closure_39 = obj6.useCallback((target) => {
    const obj = { projectId, target };
    _undefined4(obj);
    closure_38((arg0) => {
      num = arg0;
      if (arg0 == null) {
        num = 0;
      }
      return num + 1;
    });
  }, items41);
  const callback3 = obj6.useCallback(() => _undefined4(null), []);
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
  const items42 = [tmp58, memo3, joined, first1, memo1, id1];
  const items43 = [memo];
  const memo4 = obj6.useMemo(() => ({ canSend, pendingPlanId: memo3, secretStatusesKey: joined, dismissedAppBuildRequestId: first1, liveClarificationId: memo1, replyingToId: id1 }), items42);
  memo5 = obj6.useMemo(() => {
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
  }, items43);
  const items44 = [memo, memo5];
  memo6 = obj6.useMemo(() => {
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
  }, items44);
  let tmp76 = null != memo6;
  if (tmp76) {
    tmp76 = memo6.steps.length > 0 || memo6.tasks.length > 0;
  }
  const items45 = [memo6];
  let memo7 = obj6.useMemo(() => {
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
  }, items45);
  [obj22, c44] = tmp22(obj6.useState(null), 2);
  tmp22(obj6.useState(null), 2);
  [tmp81, c45] = tmp22(obj6.useState(64), 2);
  tmp22(obj6.useState(64), 2);
  const tmp22Result21 = tmp22(obj6.useState(false), 2);
  first3 = tmp22Result21[0];
  closure_47 = tmp22Result21[1];
  const callback4 = obj6.useCallback((nativeEvent) => {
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
  bound = tmp81;
  const tmp2Result42 = tmp2(1382);
  if (!tmp2Result42.isIOS()) {
    let _Math = Math;
    bound = Math.min(tmp81, 52);
  }
  ref = obj6.useRef(null);
  closure_50 = obj6.useRef(null);
  ref4 = obj6.useRef(false);
  ref5 = obj6.useRef(true);
  ref6 = obj6.useRef(0);
  ref7 = obj6.useRef(0);
  [tmp88, c55] = tmp22(obj6.useState(false), 2);
  tmp22(obj6.useState(false), 2);
  ref8 = obj6.useRef(false);
  callback5 = obj6.useCallback(() => {
    ref8.current = true;
    _undefined7(true);
  }, []);
  closure_58 = obj6.useRef({ viewportHeight: 0, contentHeight: 0, measuredRowCount: null });
  ref9 = obj6.useRef({ rowCount: 0, historySettled: false });
  callback6 = obj6.useCallback((arg0) => {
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
  const items46 = [callback6, callback5];
  callback7 = obj6.useCallback(() => {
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
  }, items46);
  historySettled = tmp92;
  const items47 = [memo.length, stateFromStores10 || stateFromStores11, callback7];
  const layoutEffect1 = obj6.useLayoutEffect(() => {
    const obj = { rowCount: memo.length, historySettled };
    ref9.current = obj;
    let closure_0 = requestAnimationFrame(callback7);
    return () => cancelAnimationFrame(closure_0);
  }, items47);
  callback8 = obj6.useCallback(() => {
    const animationFrame = requestAnimationFrame(() => {
      if (ref2.current) {
        const current = ref.current;
        if (current != null) {
          current.scrollToEnd({ animated: false });
        }
      }
    });
  }, []);
  callback9 = obj6.useCallback(() => {
    const timestamp = Date.now();
    ref6.current = timestamp + 500;
    ref7.current = timestamp + 2000;
  }, []);
  const items48 = [projectId, callback9];
  const effect3 = obj6.useEffect(() => {
    ref5.current = true;
    callback9();
  }, items48);
  const items49 = [stateFromStores10, callback9];
  const effect4 = obj6.useEffect(() => {
    const tmp = stateFromStores10;
    if (tmp) {
      callback9();
    }
  }, items49);
  ref10 = obj6.useRef(null);
  const items50 = [callback7];
  const callback10 = obj6.useCallback((nativeEvent) => {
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
  }, items50);
  closure_66 = obj6.useRef(null);
  [tmp100, tmp101] = tmp22(obj6.useState(null), 2);
  c67 = tmp101;
  const tmp102 = null != tmp100 && tmp100.projectId !== projectId;
  tmp22(obj6.useState(null), 2);
  if (tmp102) {
    tmp101(null);
  }
  ref11 = obj6.useRef(null);
  ref12 = obj6.useRef(false);
  callback11 = obj6.useCallback((current) => {
    ref11.current = current;
    ref12.current = false;
    _undefined8(current);
  }, []);
  let projectId2;
  if (tmp100 != null) {
    projectId2 = tmp100.projectId;
  }
  let tmp106 = projectId2 === projectId;
  if (tmp106) {
    const planId = tmp100.planId;
    const atResult = stateFromStores1.at(-1);
    let render_id1;
    if (atResult != null) {
      render_id1 = atResult.render_id;
    }
    tmp106 = planId === render_id1;
  }
  const items51 = [projectId, stateFromStores1, memo, callback11];
  const effect5 = obj6.useEffect(() => {
    let obj = projectId(dependencyMap[28]);
    const takeArrivedPlanResult = obj.takeArrivedPlan(closure_66, projectId, stateFromStores1);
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
        tmp(tmp2[42]);
      }
    }
  }, items51);
  ref13 = obj6.useRef(false);
  const items52 = [first3, callback5];
  const effect6 = obj6.useEffect(() => {
    if (first3) {
      const _setTimeout = setTimeout;
      const timeout = setTimeout(callback5, 3000);
      return () => clearTimeout(closure_0);
    }
  }, items52);
  const items53 = [projectId];
  const callback12 = obj6.useCallback(() => {
    metroImportAll(projectId);
  }, items53);
  const callback13 = obj6.useCallback(() => {
    ref5.current = false;
    ref12.current = true;
    const obj = useKeyboardIsOpen;
    if (obj.getKeyboardIsOpen()) {
      const tmpResult = ChatInputUtils;
      tmpResult.dismissKeyboard();
    }
  }, []);
  [tmp114, c72] = tmp22(obj6.useState(false), 2);
  tmp22(obj6.useState(false), 2);
  ref14 = obj6.useRef(null);
  ref15 = obj6.useRef(0);
  callback14 = obj6.useCallback(() => {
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
  const items54 = [callback6, callback5, callback8, callback11, callback14];
  const items55 = [callback7, callback8, callback9, callback14];
  const callback15 = obj6.useCallback((nativeEvent) => {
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
  }, items54);
  const callback16 = obj6.useCallback((arg0, contentHeight) => {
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
  }, items55);
  const items56 = [callback14];
  const memo8 = obj6.useMemo(() => {
    const obj = { itemVisiblePercentThreshold: projectId(dependencyMap[45]).MIN_VISIBLE_PERCENT };
    return obj;
  }, []);
  const callback17 = obj6.useCallback((viewableItems) => {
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
  }, items56);
  if (stateFromStores6) {
    const intl3 = tmp2(1114).intl;
    memo7 = intl3.string(tmp5(4434).mKK6wB);
  } else if (null != stateFromStores5) {
    const tmp2Result43 = tmp2(19482);
    memo7 = tmp2Result43.thinkingLabelText(tmp5(4434).rOmyii, stateFromStores5, tmp18);
  } else if (stateFromStores4) {
    const intl2 = tmp2(1114).intl;
    memo7 = intl2.string(tmp5(4434).xnCAaP);
  } else if (memo7 == null) {
    let intl = tmp2(1114).intl;
    memo7 = intl.string(tmp5(4434).L9EDub);
  }
  const items57 = [memo, memo5];
  let tmp121;
  const memo9 = obj6.useMemo(() => {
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
  }, items57);
  if (null != memo5) {
    tmp121 = memo[memo5];
  }
  let checklistLiveResult = null == tmp121;
  if (!checklistLiveResult) {
    const tmp2Result44 = tmp2(19494);
    checklistLiveResult = tmp2Result44.checklistLive(tmp121);
  }
  let conjureTurnStartedAtResult;
  if (null != tmp121) {
    const tmp2Result45 = tmp2(14907);
    conjureTurnStartedAtResult = tmp2Result45.conjureTurnStartedAt(tmp121);
  }
  const items58 = [memo6];
  let tmp125;
  const memo10 = obj6.useMemo(() => {
    let runningTodoAgentsResult;
    if (null != memo6) {
      const obj = ConjureTodoAgents;
      runningTodoAgentsResult = obj.runningTodoAgents(tmp.tasks);
    } else {
      runningTodoAgentsResult = [];
    }
    return runningTodoAgentsResult;
  }, items58);
  if (null != memo5) {
    let render_id2;
    if (memo[memo5] != null) {
      render_id2 = tmp126.render_id;
    }
    tmp125 = render_id2;
  }
  let tmp128 = null != tmp125;
  if (tmp128) {
    tmp128 = null != obj22 && !obj22.has(tmp125) || tmp114;
    null != obj22 && !obj22.has(tmp125) || tmp114;
  }
  let tmp130 = null;
  if (stateFromStores3) {
    tmp130 = null;
    if (tmp76) {
      tmp130 = null;
      if (tmp128) {
        tmp130 = memo7;
      }
    }
  }
  const items59 = [bound, memo5, callback14];
  const effect7 = obj6.useEffect(() => {
    ref14.current = memo5;
    ref15.current = bound;
    let closure_0 = requestAnimationFrame(callback14);
    return () => cancelAnimationFrame(closure_0);
  }, items59);
  const items60 = [memo];
  closure_76 = obj6.useMemo(() => {
    const obj = ConjureRepliedMessage;
    const repliedMessagesByIdResult = obj.repliedMessagesById(memo);
    map = new Map();
    const iter = memo[Symbol.iterator]();
    const nextResult = iter.next();
    while (iter !== undefined) {
      let tmp3 = nextResult;
      if (null != nextResult.in_reply_to) {
        let value = repliedMessagesByIdResult.get(tmp3.in_reply_to);
        if (null != value) {
          let result = map.set(tmp3.render_id, tmp6);
        }
      }
      continue;
    }
    return map;
  }, items60);
  const items61 = [memo];
  callback18 = obj6.useCallback((arg0) => {
    let closure_0 = arg0;
    const findIndexResult = memo.findIndex((id) => {
      let tmp2 = id.id === closure_0;
      if (!tmp2) {
        const obj = projectId(closure_2_2[49]);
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
  }, items61);
  const items62 = [target, callback18];
  const items63 = [bound, memo5];
  const callback19 = obj6.useCallback(() => {
    if (null != target) {
      callback18(tmp.id);
    }
  }, items62);
  const callback20 = obj6.useCallback(() => {
    if (null != memo5) {
      ref5.current = false;
      const current = ref.current;
      if (current != null) {
        const obj = { index: tmp, animated: true, viewPosition: 1, viewOffset: bound };
        current.scrollToIndex(obj);
      }
    }
  }, items63);
  const callback21 = obj6.useCallback(() => {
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
  ref16 = obj6.useRef(false);
  ref17 = obj6.useRef(false);
  closure_80 = obj6.useCallback((arg0) => {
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
  const items64 = [num];
  const effect8 = obj6.useEffect(() => {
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
  }, items64);
  ref18 = obj6.useRef(false);
  const callback22 = obj6.useCallback(() => {
    ref18.current = true;
  }, []);
  const callback23 = obj6.useCallback(() => {
    ref18.current = false;
  }, []);
  const items65 = [projectId];
  const callback24 = obj6.useCallback(() => {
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
  const callback25 = obj6.useCallback((arg0, arg1, inReplyTo) => {
    ref4.current = true;
    let tmp3;
    const tmp = React4;
    const tmp2 = projectId;
    if (null != inReplyTo) {
      tmp3 = { inReplyTo };
      const obj = { inReplyTo };
    }
    tmp(tmp2, arg0, arg1, tmp3);
  }, items65);
  const items66 = [projectId];
  const items67 = [projectId];
  const callback26 = obj6.useCallback((fn) => {
    const copy = ConjureManagedCopyStore.getCopy(projectId);
    if (null != copy) {
      if (!copy.updatesPaused) {
        confirmManagedCopyEditDefault(fn);
      }
    }
    fn();
  }, items66);
  let connectionLabelResult = null;
  const callback27 = obj6.useCallback(() => {
    metroImportDefault(projectId);
  }, items67);
  if ("open" !== stateFromStores9) {
    const tmp2Result46 = tmp2(19482);
    connectionLabelResult = tmp2Result46.connectionLabel(stateFromStores9);
  }
  let obj3 = { style: tmp.container, children: null };
  const tmp2Result47 = tmp2(15420);
  const conjureControlActive = tmp2Result47.useConjureControlActive(projectId);
  const items68 = [c15(tmp5(19516), { thinking: stateFromStores3, bleedBottom: bottom }), , ];
  const obj4 = { style: tmp.transcriptArea, onTouchEnd: callback24, onTouchCancel: callback23, children: closure_17(Provider, obj5) };
  obj5 = { value: callback22, children: items72 };
  Provider = tmp2(11042).ConjureCardTouchContext.Provider;
  if (first3) {
    const obj7 = { clearance: tmp81, children: c15(FlashList, obj8) };
    obj8 = {
      ref,
      fadingEdgeLength: 52,
      removeClippedSubviews: tmp2Result48.isIOS() && undefined,
      viewabilityConfig: memo8,
      onViewableItemsChanged: callback17,
      onScroll: callback15,
      onLayout: callback10,
      onScrollBeginDrag: callback13,
      onContentSizeChange: callback16,
      onStartReached: callback12,
      scrollEventThrottle: 16,
      keyboardShouldPersistTaps: "handled",
      contentInset: tmp151,
      ListHeaderComponent: tmp147Result,
      style: items69,
      contentContainerStyle: items70,
      data: memo,
      extraData: memo4,
      maintainVisibleContentPosition: obj14,
      keyExtractor(render_id) {
          return render_id.render_id;
        },
      ListFooterComponent: closure_17(tmp156, obj16),
      ListEmptyComponent: tmp147Result12,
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
          const obj = { projectId, message: item, groupStart: flag, first: 0 === index, isNewest: item.render_id === render_id, checklistSuperseded: set.has(item.render_id), secretRequestStatus: str, checklistExpanded: obj3.conjureCardExpanded(c14, item.render_id, obj2.has(item.render_id)), onToggleChecklist, planVersion: version, planSuperseded: true === superseded, planExpanded: conjureCardExpanded(tmp10, render_id, true === superseded1), onTogglePlan, replied: closure_76.get(item.render_id), onJumpToReplied: callback18, onReply: tmp14, isReplyTarget: tmp16, onApprovePlan: tmp18, onPickIdea: tmp20, onAnswerClarification: tmp21, clarificationLive: tmp22, clarificationDismissed: tmp24, onDismissClarification, onCardInputFocusChange: tmp26, canSend, appBuildRequestDismissed: tmp27, onDismissAppBuildRequest, onRestoreVersion: tmp29 };
          flag = closure_21[index];
          const tmp = closure_15;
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
            tmp26 = closure_80;
          }
          tmp29 = undefined;
          tmp27 = null != item.appBuildRequest && item.appBuildRequest.id === first1;
          if (!stateFromStores3) {
            tmp29 = dependencyMap;
          }
          return tmp(tmp3, obj);
        }
    };
    FlashList = tmp2(7694).FlashList;
    tmp2Result48 = tmp2(1382);
    tmp2Result48.isIOS() && undefined;
    tmp151 = undefined;
    const tmp149 = closure_23;
    const tmp2Result49 = tmp2(1382);
    if (tmp2Result49.isIOS()) {
      tmp151 = { top: num };
      const obj9 = { top: num };
    }
    tmp147Result = null;
    const tmp2Result50 = tmp2(1382);
    if (!tmp2Result50.isIOS()) {
      tmp147Result = null;
      if (num > 0) {
        const obj10 = { style: obj11 };
        obj11 = { height: num };
        tmp147Result = tmp147(tmp146, obj10);
      }
    }
    items69 = [tmp.transcript, , ];
    const tmp2Result51 = tmp2(1382);
    let tmp154 = !tmp2Result51.isIOS();
    tmp2Result51.isIOS();
    if (tmp154) {
      tmp154 = { marginBottom: tmp81 - bound };
      const obj12 = { marginBottom: tmp81 - bound };
    }
    items69[1] = tmp154;
    items69[2] = !tmp88 && tmp.transcriptHidden;
    items70 = [tmp.transcriptContent, ];
    items70[1] = { paddingBottom: bound + tmp5(575).space.PX_8 };
    let AUTOSCROLL_THRESHOLD;
    const obj13 = { paddingBottom: bound + tmp5(575).space.PX_8 };
    if (!tmp106) {
      AUTOSCROLL_THRESHOLD = tmp2(19511).AUTOSCROLL_THRESHOLD;
    }
    const obj15 = { projectId, messages: memo, draftHasText: tmp43, onAskForIdeas: tmp158, onShow: callback21 };
    tmp158 = undefined;
    obj14 = { startRenderingFromBottom: true, autoscrollToBottomThreshold: AUTOSCROLL_THRESHOLD };
    tmp156 = onToggleChecklist;
    const tmp5Result = tmp5(19519);
    if (tmp58) {
      tmp158 = callback1;
    }
    obj16 = { children: items71 };
    items71 = [c15(tmp5Result, obj15, projectId), ];
    const obj17 = { projectId };
    items71[1] = c15(tmp2(11041).ConjureHostApprovalCards, obj17);
    tmp147Result12 = null;
    if ("loading" !== chatEmptyStateResult) {
      let AyiQEp;
      const obj18 = { style: tmp.placeholder, children: c15(Text, obj19) };
      Text = tmp2(5827).Text;
      const intl4 = tmp2(1114).intl;
      const string = intl4.string;
      if ("unavailable" === chatEmptyStateResult) {
        AyiQEp = tmp5(4434).Td4Sf4;
      } else {
        AyiQEp = tmp5(4434).AyiQEp;
      }
      obj19 = { variant: "body-sm/normal", color: "text-muted", children: string(AyiQEp) };
      tmp147Result12 = tmp147(tmp146, obj18);
    }
    tmp147Result13 = tmp147(tmp149, obj7);
  } else {
    const obj20 = { style: tmp.transcript };
    tmp147Result13 = tmp147(tmp146, obj20);
  }
  items72 = [tmp147Result13, , ];
  let tmp147Result14 = null;
  if (tmp30) {
    const obj21 = { projectId };
    tmp147Result14 = tmp147(tmp5(19686), obj21);
  }
  items72[1] = tmp147Result14;
  let tmp147Result15 = null;
  if (null != tmp130) {
    const obj23 = { line: tmp130, spokenLine: retrySpokenLineResult, onJumpToActivity: callback20, bottom: tmp5(575).space.PX_12 + tmp81, todos: memo9, todosLive: checklistLiveResult, agents: memo10 };
    retrySpokenLineResult = undefined;
    const tmp5Result5 = tmp5(19688);
    if (!stateFromStores6) {
      if (null != stateFromStores5) {
        const tmp2Result52 = tmp2(19482);
        retrySpokenLineResult = tmp2Result52.retrySpokenLine(stateFromStores5);
      }
    }
    tmp147Result15 = tmp147(tmp5Result5, obj23);
  }
  items72[2] = tmp147Result15;
  items68[1] = c15(memo, obj4);
  const obj24 = { style: tmp.bottomStack, onLayout: callback4, children: null };
  const obj25 = { projectId, thinking: stateFromStores3, turnStartedAt: conjureTurnStartedAtResult, remixStartedAt: conjureRemixStartedAt, compacting: stateFromStores4, retry: stateFromStores5, saving: stateFromStores6, recalling: tmp165, activity: stateFromStores7, projectUsage: stateFromStores8, connLabel: connectionLabelResult, controlling: conjureControlActive, connFailed: "failed" === stateFromStores9, thinkingOpen: tmp30, onToggleThinking: callback };
  tmp165 = "loading" === chatEmptyStateResult;
  const tmp5Result6 = tmp5(19689);
  if (tmp165) {
    tmp165 = 0 === memo.length;
  }
  const items73 = [c15(tmp5Result6, obj25), , ];
  if (null == visibleConjurePublishEval) {
    if (null == tmp8) {
      if (null == tmp6) {
        if (null == tmp7) {
          if (!tmp53) {
            let tmp147Result16 = null;
            const obj26 = { style: notices, children: items74 };
            if (null != visibleConjurePublishEval) {
              const obj27 = { style: tmp.notice, children: c15(tmp5(19693), obj28, visibleConjurePublishEval.publishTurnId) };
              obj28 = { pending: visibleConjurePublishEval };
              tmp147Result16 = tmp147(tmp146, obj27);
            }
            items74 = [tmp147Result16, , , , , , , ];
            let tmp147Result17 = null;
            if (null != tmp8) {
              const obj29 = { style: tmp.notice, children: c15(tmp2(8170).InlineNotice, obj30) };
              obj30 = { type: "critical", role: "alert", message: tmp8.message, action: obj31 };
              obj31 = { text: tmp8.retry.text, onPress: tmp8.retry.onClick };
              tmp147Result17 = tmp147(tmp146, obj29);
            }
            items74[1] = tmp147Result17;
            let tmp147Result18 = null;
            if (null != tmp6) {
              const obj32 = { style: tmp.notice, children: c15(tmp2(8170).InlineNotice, obj33) };
              obj33 = { type: "warning", role: "status", message: null, onDismiss: null };
              ({ message: obj61.message, onDismiss: obj61.onDismiss } = tmp6);
              tmp147Result18 = tmp147(tmp146, obj32);
            }
            items74[2] = tmp147Result18;
            let tmp147Result19 = null;
            if (null != tmp7) {
              let str3 = "warning";
              const obj34 = { style: tmp.notice, children: c15(InlineNotice, obj35) };
              InlineNotice = tmp2(8170).InlineNotice;
              if (tmp7.blocked) {
                str3 = "critical";
              }
              obj35 = { type: str3, role: str4, message: tmp7.message };
              str4 = "status";
              if (tmp7.blocked) {
                str4 = "alert";
              }
              tmp147Result19 = tmp147(tmp146, obj34);
            }
            items74[3] = tmp147Result19;
            let tmp147Result20 = null;
            if (null != tmp52.request) {
              const obj36 = { style: tmp.notice, children: c15(tmp5(19671), obj37, tmp52.request.id) };
              obj37 = { projectId, request: tmp52.request, canSend: tmp58, onDismiss: tmp52.close, onSent: callback2 };
              tmp147Result20 = tmp147(tmp146, obj36);
            }
            items74[4] = tmp147Result20;
            const obj38 = { projectId };
            items74[5] = c15(tmp5(19695), obj38);
            let tmp147Result21 = null;
            if (null != conjureSetupAskBar.ask) {
              const obj39 = { style: tmp.notice, children: c15(tmp5(19696), obj40) };
              obj40 = { projectId, ask: null, onDismiss: null };
              ({ ask: obj68.ask, dismiss: obj68.onDismiss } = conjureSetupAskBar);
              tmp147Result21 = tmp147(tmp146, obj39);
            }
            items74[6] = tmp147Result21;
            let tmp147Result22 = null;
            if (tmp53) {
              const obj41 = { style: tmp.notice, children: c15(tmp5Result7, obj42) };
              obj42 = { bar: tmp45, canSend: tmp174, onSendPrompt: callback25 };
              tmp174 = tmp58;
              tmp5Result7 = tmp5(19697);
              if (tmp58) {
                tmp174 = !stateFromStores3;
              }
              tmp147Result22 = tmp147(tmp146, obj41);
            }
            items74[7] = tmp147Result22;
            items73[1] = closure_17(memo, obj26);
            const obj43 = { projectId, canSend: tmp58, aiPaused: true === blocked, running: stateFromStores3, onSend: callback25, replyingTo: target, onCancelReply: callback3, onJumpToReplying: callback19, queued: conjureQueuedMessages, confirmBeforeSend: callback26, onInterrupt: tmp177, onDraftHasTextChange: tmp44, focusRequest: first2, hidden, ref: composerRef, onSendToOtherProjects: open };
            blocked = undefined;
            const tmp5Result8 = tmp5(19698);
            if (tmp7 != null) {
              blocked = tmp7.blocked;
            }
            tmp177 = undefined;
            if (stateFromStores3) {
              tmp177 = callback27;
            }
            open = undefined;
            if (null == tmp52.request) {
              open = tmp52.open;
            }
            items73[2] = c15(tmp5Result8, obj43);
            obj24.children = items73;
            items68[2] = closure_17(memo, obj24);
            obj3.children = items68;
            return closure_17(memo, obj3);
          }
        }
      }
    }
  }
  notices = tmp.notices;
};
