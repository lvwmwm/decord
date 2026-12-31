// Module ID: 11400
// Function ID: 11401
// Name: ConjureNativeComposer
// Dependencies: [5, 32, 19, 17, 5399, 8062, 11392, 11401, 21, 575, 5398, 1114, 4499, 5917, 11402, 8271, 11391, 7987, 11478, 11364, 11394, 1383, 11481, 11480, 11396, 11288, 7574, 11206, 11479, 11483, 11169, 11208, 504, 11395, 11213, 11439, 11485, 10840, 11440, 11487, 11489, 5835, 11332, 11491, 11492, 11494, 11496, 10249, 10271, 11499, 11507, 5431, 11026, 5599, 11509, 11510, 5926, 11511, 7146, 11515, 11528, 11532, 11537, 2]
// Exports: default

// Module 11400 (ConjureNativeComposer)
import nativeDefault from "native" /* 575 */;
import intl12 from "intl" /* 1114 */;
import PlatformUtils from "PlatformUtils" /* 1383 */;
import _modDef4499 from "module_4499" /* 4499 */;
import ActionSheetActionCreators from "ActionSheetActionCreators" /* 5835 */;
import useToken from "useToken" /* 5917 */;
import Text_Text from "Text/Text" /* 5926 */;
import PlusLargeIcon from "PlusLargeIcon" /* 10271 */;
import MusicIcon from "MusicIcon" /* 10840 */;
import conjureStoredAttachments2 from "conjureStoredAttachments" /* 11206 */;
import openConjureNativeImages from "openConjureNativeImages" /* 11213 */;
import conjureComposerPrefill2 from "conjureComposerPrefill" /* 11288 */;
import ConjureModelSettingsSheet from "ConjureModelSettingsSheet" /* 11332 */;
import ConjureChatActionCreators from "ConjureChatActionCreators" /* 11394 */;
import conjurePickedFiles from "conjurePickedFiles" /* 11395 */;
import conjureAttachmentDrafts from "conjureAttachmentDrafts" /* 11396 */;
import ImageCarouselConstants from "ImageCarouselConstants" /* 11401 */;
import conjureComposerPills from "conjureComposerPills" /* 11478 */;
import conjureMentions from "conjureMentions" /* 11479 */;
import ChatInputParser from "ChatInputParser" /* 11480 */;
import ChatInputNativeCommandsDefault from "ChatInputNativeCommands" /* 11481 */;
import ImagesIcon from "ImagesIcon" /* 11485 */;
import FileUpIcon from "FileUpIcon" /* 11487 */;
import ChatArrowRightIcon from "ChatArrowRightIcon" /* 11489 */;
import ChatInputActionButtonDefault from "ChatInputActionButton" /* 11491 */;
import StopIcon from "StopIcon" /* 11492 */;
import ArrowLargeUpIcon from "ArrowLargeUpIcon" /* 11494 */;
import ChatInputActionButtonTransitionItemDefault from "ChatInputActionButtonTransitionItem" /* 11496 */;
import ConjureDesignFeedback from "ConjureDesignFeedback" /* 11509 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import AccessibilityStore from "AccessibilityStore" /* 5399 */;
import ConjureModelSettingsStore from "ConjureModelSettingsStore" /* 8062 */;
import ConjureComposerDraftStore from "ConjureComposerDraftStore" /* 11392 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5398 */;
import size_mod from "module_2" /* 2 */;

const ConjureModelSettingsSheetDefault = ConjureModelSettingsSheet;
let c1, closure_1, closure_2, getItemKey, map, nativeEvent, set, types;

let StyleSheet;
let closure_12;
let closure_14;
let map1;
let metroImportAll;
let metroImportDefault;
let metroRequire;
let obj10;
let obj11;
let obj12;
let obj13;
let obj14;
let obj15;
let obj16;
let obj17;
let obj18;
let obj19;
let obj2;
let obj20;
let obj21;
let obj22;
let obj23;
let obj24;
let obj4;
let obj5;
let obj6;
let obj7;
let obj8;
let obj9;
let size;
let size1;
let size2;
let tmp;
const RunAfterInteractionsUtils = tmp(7574);
function trailingItemKey(key) {
  return key.key;
}
function ConjureNativeDraftTile(draft) {
  let WarningIcon;
  let contentType2;
  let formatToPlainStringResult;
  let formatToPlainStringResult1;
  let intl5;
  let obj10;
  let obj21;
  let obj8;
  let str2;
  let tmp11Result;
  let tmp14;
  draft = draft.draft;
  const onOpen = draft.onOpen;
  const onRemove = draft.onRemove;
  const tmp = closure_17();
  const contentType = draft.contentType;
  const obj = useToken;
  const token = obj.useToken(nativeDefault.colors.TEXT_OVERLAY_LIGHT);
  const startsWithResult = contentType.startsWith("image/");
  const items = [onOpen, draft.localId];
  const items1 = [onRemove, draft.localId];
  const callback = react.useCallback(() => onOpen(draft.localId), items);
  const callback1 = react.useCallback(() => onRemove(draft.localId), items1);
  const obj2 = { itemKey: String(draft.localId), uri: str2, fileName: draft.name, isImage: startsWithResult, isVideo: contentType2.startsWith("video/"), accessibilityLabel: formatToPlainStringResult, accessibilityHint: formatToPlainStringResult1, removeAccessibilityLabel: intl5.formatToPlainString(intl12.t.FxKgb3, obj8), onPress: tmp14, onRemove: callback1, children: tmp11Result };
  const ImageCarouselTile = tmp2(11402).ImageCarouselTile;
  str2 = draft.previewUrl;
  if (str2 == null) {
    str2 = "";
  }
  contentType2 = draft.contentType;
  if ("uploading" === draft.status) {
    const intl3 = tmp2(1114).intl;
    const obj3 = { name: draft.name };
    formatToPlainStringResult = intl3.formatToPlainString(tmp4(4499).MWTYwv, obj3);
  } else if (null != draft.errorText) {
    const intl2 = tmp2(1114).intl;
    const obj5 = { name: null, error: null };
    ({ name: obj4.name, errorText: obj4.error } = draft);
    formatToPlainStringResult = intl2.formatToPlainString(tmp4(4499).U2WbGx, obj5);
  } else {
    const intl = tmp2(1114).intl;
    const obj6 = { name: draft.name };
    formatToPlainStringResult = intl.formatToPlainString(tmp2(1114).t.MJHFt9, obj6);
  }
  formatToPlainStringResult1 = undefined;
  if (startsWithResult && null != draft.previewUrl && "" !== draft.previewUrl) {
    const intl4 = tmp2(1114).intl;
    const obj7 = { name: draft.name };
    formatToPlainStringResult1 = intl4.formatToPlainString(tmp4(4499).GtNukg, obj7);
  }
  intl5 = tmp2(1114).intl;
  tmp14 = undefined;
  obj8 = { name: draft.name };
  if (startsWithResult && null != draft.previewUrl && "" !== draft.previewUrl) {
    tmp14 = callback;
  }
  if ("uploading" === draft.status) {
    const obj9 = { style: tmp.draftOverlay, children: authStore2(metroRequire, obj10) };
    obj10 = { size: "small", color: token };
    tmp11Result = tmp11(metroImportAll, obj9);
  } else {
    tmp11Result = null;
    if ("error" === draft.status) {
      const obj11 = { style: tmp.draftOverlay, children: authStore2(WarningIcon, obj21) };
      obj21 = { size: "sm", color: nativeDefault.colors.ICON_FEEDBACK_CRITICAL };
      WarningIcon = tmp2(8271).WarningIcon;
      tmp11Result = tmp11(metroImportAll, obj11);
    }
  }
  return authStore2(ImageCarouselTile, obj2);
}
({ ActivityIndicator: metroRequire, Pressable: metroImportDefault, StyleSheet, View: metroImportAll } = react_native);
const IMAGE_CAROUSEL_TILE_CLOSE_BUTTON_PADDING = ImageCarouselConstants.IMAGE_CAROUSEL_TILE_CLOSE_BUTTON_PADDING;
({ jsx: closure_12, jsxs: map1, Fragment: closure_14 } = Fragment);
const PX_8 = nativeDefault.space.PX_8;
let createStyles = createStyles_mod;
let obj = { pill: obj2 };
obj2 = { backgroundColor: nativeDefault.colors.MENTION_BACKGROUND, color: nativeDefault.colors.MENTION_FOREGROUND, borderRadius: nativeDefault.radii.xs };
let closure_16 = createStyles.createStyles(obj);
createStyles = createStyles_mod;
let obj3 = { container: obj4, containerFlushTop: { paddingTop: 0 }, boxShadowStacked: obj5, box: obj6, boxStacked: obj7, boxFocused: obj8, boxStackedFocused: obj9, boxSending: obj10, sendingStatus: obj11, replyBar: obj12, replyTarget: obj13, replyPreview: { flex: 1 }, boxContentsStacked: obj14, actionsRow: obj15, actionsAccessory: { flex: 1, flexDirection: "row" }, boxContents: obj16, input: obj17, prefixPill: obj18, inputStacked: obj19, draftCarousel: { marginTop: -IMAGE_CAROUSEL_TILE_CLOSE_BUTTON_PADDING, marginBottom: 0 }, draftOverlay: obj20, roundActionButton: obj21, trailingButton: size, trailingSlot: { alignItems: "center", justifyContent: "center" }, promptSendButton: size1, sendButtonActive: obj22, sendIconActive: obj23, promptSendIcon: size2, sendingButton: obj24 };
obj4 = { paddingHorizontal: nativeDefault.modules.mobile.CHAT_INPUT_CONTAINER_HORIZONTAL_PADDING, paddingTop: nativeDefault.space.PX_4, paddingBottom: nativeDefault.space.PX_8, gap: nativeDefault.space.PX_8 };
createStyles = createStyles.createStyles;
obj5 = { borderRadius: nativeDefault.radii.xl, backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH };
let merged = Object.assign(nativeDefault.shadows.SHADOW_HIGH);
obj6 = { backgroundColor: nativeDefault.colors.MOBILE_CHATINPUT_BACKGROUND_DEFAULT, borderWidth: nativeDefault.modules.mobile.CHAT_INPUT_FLOATING_ACCESSORY_BORDER_WIDTH, borderColor: nativeDefault.colors.MOBILE_CHATINPUT_BORDER_DEFAULT, borderRadius: nativeDefault.radii.xl, overflow: "hidden" };
obj7 = { backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH, borderColor: nativeDefault.colors.BORDER_NORMAL };
obj8 = { backgroundColor: nativeDefault.colors.MOBILE_CHATINPUT_BACKGROUND_ACTIVE, borderColor: nativeDefault.colors.MOBILE_CHATINPUT_BORDER_ACTIVE };
obj9 = { backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH, borderColor: nativeDefault.colors.BORDER_STRONG };
obj10 = { borderColor: nativeDefault.colors.BACKGROUND_BRAND };
obj11 = { flex: 1, flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8, paddingStart: nativeDefault.space.PX_8 };
obj12 = { flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: nativeDefault.space.PX_8, paddingHorizontal: nativeDefault.space.PX_16, paddingVertical: nativeDefault.space.PX_8, borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: nativeDefault.colors.BORDER_SUBTLE };
obj13 = { flex: 1, flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_4 };
obj14 = { paddingHorizontal: nativeDefault.modules.mobile.CHAT_INPUT_FLOATING_CONTENT_PADDING_HORIZONTAL, paddingVertical: nativeDefault.modules.mobile.CHAT_INPUT_FLOATING_CONTENT_PADDING_VERTICAL, gap: nativeDefault.space.PX_4 };
obj15 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.modules.mobile.CHAT_INPUT_FLOATING_CONTENT_GAP };
obj16 = { flexDirection: "row", alignItems: "flex-end", paddingHorizontal: nativeDefault.modules.mobile.CHAT_INPUT_FLOATING_CONTENT_PADDING_HORIZONTAL, paddingVertical: nativeDefault.modules.mobile.CHAT_INPUT_FLOATING_CONTENT_PADDING_VERTICAL, gap: nativeDefault.modules.mobile.CHAT_INPUT_FLOATING_CONTENT_GAP };
obj17 = { flex: 1, paddingHorizontal: nativeDefault.space.PX_4 };
obj18 = { alignItems: "center", justifyContent: "center", minWidth: nativeDefault.space.PX_24, minHeight: nativeDefault.space.PX_24, paddingHorizontal: nativeDefault.space.PX_6, borderRadius: nativeDefault.radii.round, backgroundColor: nativeDefault.colors.INTERACTIVE_ACCENT_BACKGROUND_DEFAULT };
obj19 = { paddingHorizontal: nativeDefault.space.PX_4 };
obj20 = { alignItems: "center", justifyContent: "center", backgroundColor: nativeDefault.colors.BACKGROUND_SCRIM_LIGHTBOX };
let merged1 = Object.assign(StyleSheet.absoluteFillObject);
obj21 = { borderRadius: nativeDefault.radii.round };
size = { width: nativeDefault.modules.mobile.CHAT_INPUT_SEND_BUTTON_WIDTH, height: nativeDefault.modules.mobile.CHAT_INPUT_SEND_BUTTON_HEIGHT, borderRadius: nativeDefault.radii.round };
size1 = { width: nativeDefault.space.PX_32, height: nativeDefault.space.PX_32, backgroundColor: nativeDefault.colors.BACKGROUND_MOD_NORMAL };
obj22 = { backgroundColor: nativeDefault.colors.CHAT_INPUT_SEND_BUTTON_ACTIVE_BACKGROUND };
obj23 = { tintColor: nativeDefault.colors.CHAT_INPUT_SEND_BUTTON_ICON_ACTIVE_TINT };
size2 = { width: nativeDefault.space.PX_20, height: nativeDefault.space.PX_20, tintColor: nativeDefault.colors.ICON_OVERLAY_LIGHT };
obj24 = { alignItems: "center", justifyContent: "center", backgroundColor: nativeDefault.colors.CHAT_INPUT_SEND_BUTTON_ACTIVE_BACKGROUND };
let closure_17 = createStyles(obj3);
let c20 = 1;
size = size_mod;
let result = size.fileFinishedImporting("modules/conjure/chat/native/ConjureNativeComposer.tsx");

export default function ConjureNativeComposer(projectId) {
  let CircleXIcon;
  let Text3;
  let _undefined;
  let _undefined2;
  let _undefined3;
  let aiPaused;
  let c34;
  let c35;
  let callback14Result;
  let canSend;
  let children;
  let closure_18;
  let intl10;
  let intl11;
  let intl2;
  let intl3;
  let intl6;
  let intl7;
  let intl8;
  let intl9;
  let items36;
  let items37;
  let items40;
  let items42;
  let items43;
  let items44;
  let items46;
  let items47;
  let items48;
  let items50;
  let num2;
  let obj11;
  let obj18;
  let obj22;
  let obj24;
  let obj27;
  let obj38;
  let obj5;
  let obj7;
  let obj8;
  let onJumpToReplying;
  let placeholder;
  let queued;
  let sending;
  let stackedAccessory;
  let stringResult;
  let tmp122;
  let tmp23;
  let tmp34;
  let tmp36;
  let tmp47Result4;
  let tmp47Result6;
  projectId = projectId.projectId;
  ({ canSend, aiPaused } = projectId);
  if (aiPaused === undefined) {
    aiPaused = false;
  }
  let running = projectId.running;
  let onSend = projectId.onSend;
  let replyingTo = projectId.replyingTo;
  if (replyingTo === undefined) {
    replyingTo = null;
  }
  const onCancelReply = projectId.onCancelReply;
  ({ queued, onJumpToReplying } = projectId);
  if (queued === undefined) {
    queued = [];
  }
  const confirmBeforeSend = projectId.confirmBeforeSend;
  const onInterrupt = projectId.onInterrupt;
  const onDraftHasTextChange = projectId.onDraftHasTextChange;
  let flag = projectId.hidden;
  if (flag === undefined) {
    flag = false;
  }
  const onSendToOtherProjects = projectId.onSendToOtherProjects;
  const onSendFiles = projectId.onSendFiles;
  ({ stackedAccessory, placeholder, sending } = projectId);
  if (sending === undefined) {
    sending = false;
  }
  const focusRequest = projectId.focusRequest;
  const onFocusChange = projectId.onFocusChange;
  canSend = undefined;
  let closure_15;
  closure_16 = undefined;
  let conjureAgentHiddenMode;
  getItemKey = undefined;
  let str;
  let closure_20;
  let closure_21;
  let callback;
  let pill;
  let callback1;
  let closure_26;
  let c27;
  let ref1;
  let conjureAttachmentDraftList;
  let first1;
  let closure_31;
  let closure_32;
  let memo;
  c34 = undefined;
  c35 = undefined;
  let callback2;
  let ref2;
  let first2;
  let closure_39;
  let conjureStoredAttachments;
  let memo1;
  let closure_42;
  let closure_43;
  let start;
  let closure_45;
  let callback6;
  let onRemove;
  let memo3;
  let onOpen;
  let callback7;
  let callback9;
  let callback10;
  let closure_53;
  let sendable;
  let callback11;
  let callback12;
  let token4;
  let callback14;
  let c59;
  let ref = projectId.ref;
  if (canSend) {
    canSend = !aiPaused;
  }
  if (canSend) {
    canSend = !sending;
  }
  let tmp2 = null != onSendFiles;
  closure_15 = tmp2;
  let tmp3 = canSend;
  if (tmp3) {
    let tmp4 = tmp2;
    if (!tmp4) {
      let tmp5 = projectId;
      let obj = projectId(onSend[16]);
      tmp4 = !obj.isPendingNativeCreateId(projectId);
    }
    tmp3 = tmp4;
  }
  closure_16 = tmp3;
  let tmp7 = projectId;
  let tmp8 = onSend;
  let obj2 = projectId(onSend[17]);
  let tmp9 = !tmp2;
  conjureAgentHiddenMode = tmp9;
  if (!tmp2) {
    conjureAgentHiddenMode = obj2.useConjureAgentHiddenMode(projectId);
  }
  const tmp11 = undefined !== stackedAccessory;
  getItemKey = tmp11;
  let obj3 = confirmBeforeSend;
  let tmp12 = onCancelReply;
  let num = 1;
  const first = onCancelReply(confirmBeforeSend.useState(() => {
    const obj = conjureComposerPills;
    return obj.decodeConjurePills(ConjureComposerDraftStore.getDraft(projectId));
  }), 1)[0];
  const tmp14 = onCancelReply(confirmBeforeSend.useState(first.text), 2);
  str = tmp14[0];
  closure_20 = tmp14[1];
  const tmp7Result = tmp7(tmp8[19]);
  const conjureLinkPrefetch = tmp7Result.useConjureLinkPrefetch(str);
  closure_21 = confirmBeforeSend.useRef(first.pills);
  ref = confirmBeforeSend.useRef(str);
  let items = [str];
  const effect = confirmBeforeSend.useEffect(() => {
    ref.current = str;
  }, items);
  let items1 = [projectId];
  callback = confirmBeforeSend.useCallback((current) => {
    const setComposerDraft = ConjureChatActionCreators.setComposerDraft;
    ConjureChatActionCreators;
    const obj = conjureComposerPills;
    setComposerDraft(projectId, obj.encodeConjurePills(current, closure_21.current));
    closure_20(current);
  }, items1);
  let tmp18 = closure_16();
  pill = tmp18;
  let items2 = [tmp18];
  callback1 = confirmBeforeSend.useCallback((arr, arg1) => {
    let isIOSResult = null == arg1;
    if (isIOSResult) {
      const obj = PlatformUtils;
      isIOSResult = obj.isIOS();
    }
    if (!isIOSResult) {
      const updateTextBlocks = ChatInputNativeCommandsDefault.updateTextBlocks;
      const current = ref1.current;
      ChatInputNativeCommandsDefault;
      const conjurePillNodes = conjureComposerPills.conjurePillNodes;
      const current2 = closure_21.current;
      conjureComposerPills;
      const obj2 = ChatInputParser;
      updateTextBlocks(current, conjurePillNodes(arr, current2, obj2.convertToNativeStyle(pill.pill)), arg1);
    }
  }, items2);
  const tmp20 = "" !== str.trim();
  closure_26 = tmp20;
  const items3 = [tmp20, onDraftHasTextChange];
  const effect1 = confirmBeforeSend.useEffect(() => {
    let tmpResult;
    if (onDraftHasTextChange != null) {
      tmpResult = tmp(closure_26);
    }
    return tmpResult;
  }, items3);
  let tmp22 = onCancelReply(confirmBeforeSend.useState(null), 2);
  [num2, tmp23] = tmp22;
  c27 = tmp23;
  ref1 = confirmBeforeSend.useRef(null);
  const tmp25 = onCancelReply(confirmBeforeSend.useState(projectId), 2);
  if (tmp25[0] !== projectId) {
    let tmp26 = tmp25[1](projectId);
    tmp23(null);
  }
  const items4 = [projectId];
  const effect2 = obj3.useEffect(() => {
    const obj = conjureComposerPills;
    const decodeConjurePillsResult = obj.decodeConjurePills(ConjureComposerDraftStore.getDraft(projectId));
    closure_21.current = decodeConjurePillsResult.pills;
    closure_20(decodeConjurePillsResult.text);
    const obj2 = ChatInputNativeCommandsDefault;
    obj2.setText(ref1.current, decodeConjurePillsResult.text);
    callback1(decodeConjurePillsResult.text);
  }, items4);
  const items5 = [flag];
  const effect3 = obj3.useEffect(() => {
    const tmp = flag;
    if (tmp) {
      const obj = ChatInputNativeCommandsDefault;
      obj.blur(ref1.current);
    }
  }, items5);
  const tmp7Result14 = tmp7(tmp8[24]);
  conjureAttachmentDraftList = tmp7Result14.useConjureAttachmentDraftList(projectId, "chat");
  const tmp12Result = tmp12(obj3.useState([]), 2);
  first1 = tmp12Result[0];
  closure_31 = tmp12Result[1];
  closure_32 = obj3.useRef(first1);
  const items6 = [first1];
  const effect4 = obj3.useEffect(() => {
    closure_32.current = first1;
  }, items6);
  const items7 = [tmp2, first1, conjureAttachmentDraftList];
  memo = obj3.useMemo(() => {
    let mapped;
    const tmp = closure_15;
    if (tmp) {
      mapped = first1.map((localId) => {
        let errorText;
        let file;
        ({ file, errorText } = localId);
        const obj = { localId: localId.localId, name: file.name, contentType: file.contentType, status: str, errorText, previewUrl: file.uri };
        str = "ready";
        if (null != errorText) {
          str = "error";
        }
        return obj;
      });
    } else {
      mapped = conjureAttachmentDraftList;
    }
    return mapped;
  }, items7);
  [tmp34, c34] = tmp12(obj3.useState(false), 2);
  tmp12(obj3.useState(false), 2);
  [tmp36, c35] = tmp12(obj3.useState(null), 2);
  tmp12(obj3.useState(null), 2);
  callback2 = obj3.useCallback(() => {
    const obj = ChatInputNativeCommandsDefault;
    obj.focus(ref1.current);
    const obj2 = ChatInputNativeCommandsDefault;
    obj2.openSystemKeyboard(ref1.current);
  }, []);
  const items8 = [focusRequest, callback2];
  const effect5 = obj3.useEffect(() => {
    if (null != focusRequest) {
      callback2();
    }
  }, items8);
  ref2 = obj3.useRef(null);
  const effect6 = obj3.useEffect(() => () => {
    const current = ref.current;
    let cancelResult;
    if (current != null) {
      cancelResult = current.cancel();
    }
    return cancelResult;
  }, []);
  const tmp7Result15 = tmp7(tmp8[25]);
  const conjureComposerPrefill = tmp7Result15.useConjureComposerPrefill(projectId, !flag, (arg0) => {
    const obj = conjureComposerPrefill2;
    const result = obj.conjureComposerPrefilledDraft(ref.current, arg0);
    callback(result);
    const obj2 = ChatInputNativeCommandsDefault;
    obj2.setText(ref1.current, result);
    const obj3 = ChatInputNativeCommandsDefault;
    obj3.setSelectedRange(ref1.current, result.length, 0);
    callback1(result);
    const tmp7 = canSend;
    if (tmp7) {
      const current = ref2.current;
      const tmp8 = ref2;
      if (current != null) {
        current.cancel();
      }
      const tmpResult = RunAfterInteractionsUtils;
      tmp8.current = tmpResult.runAfterInteractions(callback2);
    }
  });
  const callback3 = obj3.useCallback((nativeEvent) => {
    _undefined(nativeEvent.nativeEvent.height);
  }, []);
  const tmp12Result6 = tmp12(obj3.useState(null), 2);
  first2 = tmp12Result6[0];
  closure_39 = tmp12Result6[1];
  const items9 = [callback, str, callback1];
  const callback4 = obj3.useCallback((nativeEvent) => {
    nativeEvent = nativeEvent.nativeEvent;
    if (nativeEvent.text !== str) {
      callback(nativeEvent.text);
      callback1(nativeEvent.text, nativeEvent.editId);
    }
    let end = null;
    const tmp5 = closure_39;
    if (nativeEvent.start === nativeEvent.end) {
      end = nativeEvent.end;
    }
    tmp5(end);
  }, items9);
  const tmp7Result16 = tmp7(tmp8[27]);
  conjureStoredAttachments = tmp7Result16.useConjureStoredAttachments(projectId);
  const items10 = [str, first2, canSend, flag, tmp2];
  memo1 = obj3.useMemo(() => {
    let result = null;
    if (null != first2) {
      result = null;
      if (canSend) {
        result = null;
        if (!flag) {
          result = null;
          if (!closure_15) {
            const obj = conjureMentions;
            result = obj.findConjureMentionQuery(str, tmp);
          }
        }
      }
    }
    return result;
  }, items10);
  let text;
  const tmp48 = running(tmp8[29]);
  if (memo1 != null) {
    text = memo1.text;
  }
  if (text == null) {
    text = null;
  }
  const tmp48Result = tmp48(projectId, text);
  closure_42 = tmp48Result;
  let str2 = null;
  const tmp47Result = running(tmp8[29]);
  if (str.includes("@")) {
    str2 = "";
  }
  const tmp47ResultResult = tmp47Result(projectId, str2, false);
  closure_43 = tmp47ResultResult;
  start = undefined;
  if (memo1 != null) {
    start = memo1.start;
  }
  if (start == null) {
    start = null;
  }
  const items11 = [start, projectId];
  const effect7 = obj3.useEffect(() => {
    if (null != start) {
      const obj = conjureStoredAttachments2;
      conjureStoredAttachments = obj.fetchConjureStoredAttachments(projectId);
    }
  }, items11);
  const items12 = [memo1, tmp48Result, conjureStoredAttachments];
  const memo2 = obj3.useMemo(() => {
    let items;
    if (null == memo1) {
      items = [];
    } else {
      const obj = conjureMentions;
      items = obj.filterConjureMentionCandidates(closure_42, conjureStoredAttachments, tmp.text);
    }
    return items;
  }, items12);
  const items13 = [memo1, callback, str, callback1, projectId];
  const callback5 = obj3.useCallback((kind) => {
    let conjureFilePillIconResult;
    if (null != memo1) {
      let combined;
      let name;
      const current = closure_21.current;
      if ("user" === kind.kind) {
        const _HermesInternal2 = HermesInternal;
        combined = "<@" + kind.user.id + ">";
      } else {
        const _HermesInternal = HermesInternal;
        combined = "<file:" + kind.file.id + ">";
      }
      if ("user" === kind.kind) {
        const obj = projectId(onSend[18]);
        name = obj.conjureUserPillLabel(kind.user.id);
      } else {
        name = kind.file.name;
      }
      const obj2 = projectId(onSend[18]);
      const conjurePillTextResult = obj2.conjurePillText(current, name, combined);
      running = conjurePillTextResult;
      const obj3 = { raw: combined, icon: conjureFilePillIconResult };
      conjureFilePillIconResult = null;
      set = current.set;
      if ("user" !== kind.kind) {
        const obj4 = projectId(onSend[18]);
        conjureFilePillIconResult = obj4.conjureFilePillIcon();
      }
      const result = set(conjurePillTextResult, obj3);
      const _HermesInternal3 = HermesInternal;
      const combined1 = "" + conjurePillTextResult + " ";
      const sum = str.slice(0, tmp.start) + combined1;
      const sum1 = sum + str.slice(tmp.end);
      const sum2 = tmp.start + combined1.length;
      callback(sum1);
      closure_39(sum2);
      const obj5 = running(onSend[22]);
      obj5.setText(ref1.current, sum1);
      const obj6 = running(onSend[22]);
      obj6.setSelectedRange(ref1.current, sum2, 0);
      callback1(sum1);
      let hasItem = "file" === kind.kind;
      if (hasItem) {
        const CONJURE_VIEWABLE_IMAGE_TYPES = projectId(onSend[30]).CONJURE_VIEWABLE_IMAGE_TYPES;
        hasItem = CONJURE_VIEWABLE_IMAGE_TYPES.has(kind.file.content_type);
      }
      if (hasItem) {
        const obj7 = projectId(onSend[31]);
        const attachmentUrl = obj7.getAttachmentUrl(current, kind.file.id);
        attachmentUrl.then((icon) => {
          const value = current.get(running);
          if (null != value) {
            value.icon = icon;
            callback1(ref.current);
          }
        }, () => {

        });
      }
    }
  }, items13);
  const tmp7Result17 = tmp7(tmp8[13]);
  const token = tmp7Result17.useToken(tmp47(tmp8[9]).modules.mobile.CHAT_INPUT_ACTION_BUTTON_SIZE);
  const tmp7Result18 = tmp7(tmp8[13]);
  const token1 = tmp7Result18.useToken(tmp47(tmp8[9]).modules.mobile.CHAT_INPUT_SEND_BUTTON_HEIGHT);
  const tmp7Result19 = tmp7(tmp8[13]);
  const token2 = tmp7Result19.useToken(tmp47(tmp8[9]).modules.mobile.CHAT_INPUT_SEND_BUTTON_WIDTH);
  const tmp7Result20 = tmp7(tmp8[13]);
  const token3 = tmp7Result20.useToken(tmp47(tmp8[9]).modules.mobile.CHAT_INPUT_ACTION_BUTTON_MARGIN);
  const items14 = [onSendToOtherProjects];
  const tmp7Result21 = tmp7(tmp8[32]);
  const stateFromStores = tmp7Result21.useStateFromStores(items14, () => onSendToOtherProjects.useReducedMotion);
  const bound = Math.max(0, (token1 - token) / 2);
  const bound1 = Math.min(closure_15, Math.max(0, (token - 20) / 2));
  let _Math = Math;
  const _Math2 = Math;
  const minResult = min(120, max(token, num2));
  const _Math3 = Math;
  const min2 = Math.min;
  if (tmp11) {
    num = 2;
  }
  const bound2 = Math.max(min2(120, 20 * num + 2 * bound1), minResult);
  const tmp65 = conjureAgentHiddenMode();
  closure_45 = tmp65;
  const items15 = [projectId, tmp2, first1.length];
  callback6 = obj3.useCallback((arr) => {
    let substr;
    if (0 !== arr.length) {
      let length;
      if (closure_15) {
        let tmp4 = first1;
        length = first1.length;
      } else {
        let tmp = projectId;
        let tmp2 = onSend;
        let obj = projectId(onSend[24]);
        let tmp3 = substr;
        length = obj.getConjureAttachmentDrafts(substr, "chat").length;
      }
      const diff = projectId(onSend[30]).CONJURE_MAX_ATTACHMENTS_PER_MESSAGE - length;
      substr = arr;
      if (arr.length > diff) {
        const intl = projectId(onSend[11]).intl;
        const formatToPlainString = intl.formatToPlainString;
        let obj2 = { count: projectId(onSend[30]).CONJURE_MAX_ATTACHMENTS_PER_MESSAGE };
        const Q0aCVZ = running(onSend[12]).Q0aCVZ;
        _undefined3(formatToPlainString(Q0aCVZ, obj2));
        const _Math = Math;
        substr = arr.slice(0, Math.max(0, diff));
        arr = substr;
      } else {
        _undefined3(null);
      }
      if (closure_15) {
        closure_31((arg0) => {
          const items = [
            ...arg0,
            ...substr.map((file) => {
              let result;
              const obj = { localId: +closure_20, file, errorText: result };
              closure_20 = tmp + 1;
              result = undefined;
              if (null != file.size) {
                const obj2 = substr(closure_1_2[30]);
                const tmp3 = substr;
                const tmp4 = closure_1_2;
                if (!obj2.isConjureAttachmentWithinLimit(file.size, file.contentType)) {
                  const tmp3Result = tmp3(tmp4[24]);
                  result = tmp3Result.conjureAttachmentTooLargeText(file.contentType);
                }
              }
              return obj;
            })
          ];
          return items;
        });
      } else {
        const mapped = arr.map((name) => {
          let obj4;
          let obj6;
          let tmpResult;
          let closure_0 = name;
          let obj = { name: name.name, contentType: name.contentType, previewUrl: name.uri };
          if (null != name.size) {
            let obj3;
            const obj2 = substr(onSend[30]);
            const tmp = substr;
            const tmp2 = onSend;
            if (!obj2.isConjureAttachmentWithinLimit(name.size, name.contentType)) {
              obj3 = { draft: obj4 };
              obj4 = { status: "error", errorText: tmpResult.conjureAttachmentTooLargeText(name.contentType) };
              const merged = Object.assign(obj);
              tmpResult = tmp(tmp2[24]);
            }
            return obj3;
          }
          const obj5 = {
            draft: obj6,
            upload() {
              const obj = projectId(onSend[33]);
              return obj.uploadConjurePickedFile(substr, name);
            }
          };
          obj6 = { status: "uploading" };
          const merged1 = Object.assign(obj);
          obj3 = obj5;
        });
        let obj3 = projectId(onSend[24]);
        let result = obj3.addConjureAttachmentDrafts(substr, "chat", mapped);
      }
    }
  }, items15);
  const items16 = [projectId, tmp2];
  onRemove = obj3.useCallback((arg0) => {
    let closure_0 = arg0;
    const tmp = closure_15;
    if (tmp) {
      closure_31((arr) => arr.filter((localId) => localId.localId !== closure_1_0));
    } else {
      const obj = conjureAttachmentDrafts;
      const result = obj.removeConjureAttachmentDraft(projectId, "chat", arg0);
    }
  }, items16);
  const items17 = [memo];
  memo3 = obj3.useMemo(() => memo.filter((previewUrl) => {
    let startsWithResult = null != previewUrl.previewUrl && "" !== previewUrl.previewUrl;
    if (startsWithResult) {
      const contentType = previewUrl.contentType;
      startsWithResult = contentType.startsWith("image/");
    }
    return startsWithResult;
  }), items17);
  const items18 = [memo3];
  onOpen = obj3.useCallback((arg0) => {
    let closure_0 = arg0;
    const findIndexResult = memo3.findIndex((localId) => localId.localId === closure_0);
    const arr = memo3;
    if (findIndexResult >= 0) {
      const obj = openConjureNativeImages;
      const result = obj.openConjureNativeImageUris(arr.map((previewUrl) => ({ uri: previewUrl.previewUrl, alt: previewUrl.name })), findIndexResult, { shareable: false, disableDownload: true });
    }
  }, items18);
  const items19 = [callback6];
  callback7 = obj3.useCallback(replyingTo(function*(arg0, value) {
    let c2;
    let closure_0;
    if (onSend === 2) {
      onSend = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp2 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj3 = { value, done: true };
        return obj3;
      } else {
        return { value: "JSON", done: null };
      }
    } else {
      try {
        onSend = 2;
        if (0 === c1) {
          if (arg0 === 1) {
            onSend = 3;
            throw value;
          } else if (arg0 === 2) {
            onSend = 3;
            const obj4 = { value, done: true };
            return obj4;
          } else {
            projectId = callback6;
            c1 = 1;
            const obj2 = projectId(onSend[33]);
            onSend = 1;
            const obj5 = { value: obj2.pickConjurePhotos("mixed", projectId(onSend[30]).CONJURE_MAX_ATTACHMENTS_PER_MESSAGE), done: false };
            return obj5;
          }
        } else if (arg0 === 1) {
          onSend = 3;
          throw value;
        } else if (arg0 === 2) {
          onSend = 3;
          const obj = { value, done: true };
          return obj;
        } else {
          projectId(value);
          onSend = 3;
          return { value: "JSON", done: null };
        }
      } catch (tmp9) {
        onSend = 3;
        throw tmp9;
      }
    }
  }), items19);
  const items20 = [callback6, tmp3];
  const callback8 = obj3.useCallback((nativeEvent) => {
    let obj2;
    let type;
    let url;
    ({ url, type } = nativeEvent.nativeEvent);
    const tmp = closure_16;
    if (tmp) {
      const obj = { uri: url, name: obj2.pickedName(url, null), contentType: type, size: null };
      obj2 = conjurePickedFiles;
      const tmp2 = callback6;
      if (type == null) {
        type = "application/octet-stream";
      }
      const items = [obj];
      tmp2(items);
    }
  }, items20);
  const useCallback = obj3.useCallback;
  projectId = replyingTo((types) => {
    let c3 = 0;
    let c4 = 0;
    return (function*(arg0, value) {
      if (c4 === 2) {
        c4 = 3;
        str = "Generator functions may not be called on executing generators";
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp3 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          return { value, done: true };
        } else {
          return { value: "JSON", done: null };
        }
      } else {
        try {
          c4 = 2;
          if (0 === c3) {
            if (arg0 === 1) {
              c4 = 3;
              throw value;
            } else if (arg0 === 2) {
              c4 = 3;
              return { value, done: true };
            } else {
              closure_2 = tmp4;
              closure_1 = tmp;
              types = undefined;
              let obj2 = types(onSend[35]);
              c3 = 1;
              c4 = 1;
              const obj5 = { pickMultiple: true, types };
              const obj6 = { value: obj2.handleDocumentSelection(obj5), done: false };
              return obj6;
            }
          } else if (arg0 === 1) {
            c4 = 3;
            throw value;
          } else if (arg0 === 2) {
            c4 = 3;
            let obj = { value, done: true };
            return obj;
          } else {
            types = value;
            if (null != types) {
              closure_1_46(types.map((uri) => {
                let obj2;
                const obj = { uri: uri.uri, name: obj2.pickedName(uri.uri, uri.name), contentType: str, size };
                str = uri.type;
                obj2 = types(closure_1_2[33]);
                if (str == null) {
                  str = "application/octet-stream";
                }
                size = uri.size;
                if (size == null) {
                  size = null;
                }
                return obj;
              }));
            }
            c4 = 3;
            return { value: "JSON", done: null };
          }
        } catch (tmp16) {
          c4 = 3;
          throw tmp16;
        }
      }
    })();
  });
  const items21 = [callback6];
  callback9 = useCallback(function() {
    return closure_0(...arguments);
  }, items21);
  const items22 = [onSendToOtherProjects, callback];
  callback10 = obj3.useCallback(() => {
    const current = ref.current;
    if (onSendToOtherProjects != null) {
      const withConjureMentionNames = projectId(onSend[28]).withConjureMentionNames;
      const tmp4 = projectId(onSend[28]);
      let obj = projectId(onSend[18]);
      tmp(withConjureMentionNames(obj.encodeConjurePills(current, closure_21.current)), function() {
        if (ref.current === current) {
          const _Map = Map;
          const self = this;
          const self2 = this;
          closure_21.current = new Map();
          map = new Map();
          callback("");
          const obj = ChatInputNativeCommandsDefault;
          obj.setText(ref1.current, "");
        }
      });
    }
  }, items22);
  const items23 = [callback7, callback9, onSendToOtherProjects, callback10];
  const memo4 = obj3.useMemo(() => {
    let intl;
    let intl2;
    let intl3;
    let intl4;
    let items2;
    const obj = { label: intl.string(_modDef4499["51+9lc"]), IconComponent: ImagesIcon.ImagesIcon, action: callback7 };
    intl = intl12.intl;
    let items = [obj, , ];
    const obj2 = {
      label: intl2.string(_modDef4499["10ljr2"]),
      IconComponent: MusicIcon.MusicIcon,
      action() {
        const items = [projectId(onSend[38]).types.audio];
        return callback9(items);
      }
    };
    intl2 = intl12.intl;
    items[1] = obj2;
    const obj3 = {
      label: intl3.string(_modDef4499.aotDee),
      IconComponent: FileUpIcon.FileUpIcon,
      action() {
        return callback9();
      }
    };
    intl3 = intl12.intl;
    items[2] = obj3;
    if (null != onSendToOtherProjects) {
      const obj4 = { label: intl4.string(_modDef4499["5HmLrK"]), IconComponent: ChatArrowRightIcon.ChatArrowRightIcon, action: callback10 };
      intl4 = tmp2(1114).intl;
      const items1 = [obj4];
      items2 = items1;
    } else {
      items2 = [];
    }
    HermesBuiltin.arraySpread(items, items2, 3);
    return items;
  }, items23);
  const everyResult = memo.every((status) => "ready" === status.status);
  let tmp74 = "" !== str.trim();
  if (!tmp74) {
    if (!tmp2) {
      tmp9 = memo.length > 0;
    }
    tmp74 = tmp9;
  }
  closure_53 = tmp74;
  sendable = tmp75;
  const items24 = [callback];
  callback11 = obj3.useCallback(() => {
    closure_21.current = new Map();
    new Map();
    callback("");
    const obj = ChatInputNativeCommandsDefault;
    obj.setText(ref1.current, "");
    _undefined3(null);
  }, items24);
  const items25 = [callback2, callback, callback11, projectId];
  const imperativeHandle = obj3.useImperativeHandle(ref, () => {
    let ref3;
    let ref4;
    let obj = {
      focus: callback2,
      blur() {
        const obj = running(onSend[22]);
        return obj.blur(ref3.current);
      },
      clear() {
        ref4.current = [];
        ref2.current = "";
        closure_1_31([]);
        callback11();
      },
      restore(current, arr) {
        flag = arg2;
        if (arg2 === undefined) {
          flag = false;
        }
        const tmp = projectId;
        let obj = projectId(onSend[18]);
        let tmp3 = ref2;
        let tmp4 = ref;
        str = obj.encodeConjurePills(ref2.current, ref.current);
        const trimmed = str.trim();
        "" !== trimmed && trimmed !== current.trim();
        if (!flag) {
          const _Map = Map;
          const self = this;
          const self2 = this;
          tmp4.current = new Map();
          tmp3.current = current;
          map = new Map();
          callback(current);
          let obj2 = running(tmp2[22]);
          obj2.setText(ref3.current, current);
          _undefined3(null);
          if (null != arr) {
            const mapped = arr.map((file) => {
              let result;
              const obj = { localId: +closure_20, file, errorText: result };
              closure_20 = tmp + 1;
              result = undefined;
              if (null != file.size) {
                const obj2 = closure_1_0(closure_1_2[30]);
                const tmp3 = closure_1_0;
                const tmp4 = closure_1_2;
                if (!obj2.isConjureAttachmentWithinLimit(file.size, file.contentType)) {
                  const tmp3Result = tmp3(tmp4[24]);
                  result = tmp3Result.conjureAttachmentTooLargeText(file.contentType);
                }
              }
              return obj;
            });
            ref4.current = mapped;
            closure_1_31(mapped);
          }
        } else if ("" === trimmed) {
          const tmpResult = tmp(onSend[20]);
          tmpResult.setComposerDraft(closure_1_0, "");
        }
      },
      replaceText(arg0) {
        ref.current = new Map();
        new Map();
        callback(arg0);
        const obj = running(onSend[22]);
        obj.setText(ref3.current, arg0);
        callback2();
      }
    };
    return obj;
  }, items25);
  const items26 = [onSend, replyingTo, onCancelReply, confirmBeforeSend, onSendFiles, first1, projectId, canSend && tmp74 && everyResult, str, tmp47ResultResult, conjureAgentHiddenMode, callback11];
  callback12 = obj3.useCallback(() => {
    function commitSend() {
      return obj(...arguments);
    }
    let obj = function _commitSend() {
      obj = _asyncToGenerator(async (arg0, value) => {
        if (c2 === 2) {
          c2 = 3;
          throw new TypeError("Generator functions may not be called on executing generators");
        } else if (tmp3 === 3) {
          if (arg0 === 1) {
            throw value;
          } else if (arg0 === 2) {
            const obj2 = { value, done: true };
            return obj2;
          } else {
            return { value: "JSON", done: null };
          }
        } else {
          try {
            c2 = 2;
            if (0 === c1) {
              if (arg0 === 1) {
                c2 = 3;
                throw value;
              } else if (arg0 === 2) {
                c2 = 3;
                const obj4 = { value, done: true };
                return obj4;
              } else {
                let closure_0 = tmp;
                if (null == closure_1_10) {
                  const obj3 = conjureTypedMentions(commitSend[24]);
                  result = obj3.takeConjureAttachmentRefs(closure_0, "chat");
                  let id;
                  if (id != null) {
                    id = id.id;
                  }
                  if (c2 != null) {
                    let tmp18;
                    const tmp17 = running;
                    if (result.length > 0) {
                      tmp18 = result;
                    }
                    tmp16(tmp17, tmp18, id);
                  }
                  if (null != id) {
                    if (closure_1_4 != null) {
                      closure_1_4();
                    }
                  }
                  closure_1_55();
                } else {
                  c1 = 1;
                  c2 = 1;
                  const obj5 = { value: tmp27(conjureTypedMentions, closure_1_30.map((file) => file.file)), done: false };
                  return obj5;
                }
              }
            } else if (arg0 === 1) {
              c2 = 3;
              throw value;
            } else if (arg0 === 2) {
              c2 = 3;
              obj = { value, done: true };
              return obj;
            } else if (value) {
              closure_1_31([]);
              closure_1_55();
            }
            c2 = 3;
            return { value: "JSON", done: null };
          } catch (tmp23) {
            c2 = 3;
            throw tmp23;
          }
        }
      });
      return obj(...arguments);
    };
    const tmp = closure_54;
    if (tmp) {
      const tmp3 = onSend;
      const resolveConjureTypedMentions = projectId(onSend[28]).resolveConjureTypedMentions;
      const tmp4 = projectId(onSend[28]);
      obj = projectId(onSend[18]);
      const conjureTypedMentions = resolveConjureTypedMentions(obj.encodeConjurePills(str, closure_21.current), closure_43);
      let result = conjureTypedMentions;
      if (null == onSendFiles) {
        result = conjureTypedMentions;
        if (conjureAgentHiddenMode) {
          const tmp2Result = projectId(tmp3[17]);
          result = tmp2Result.withConjureAgentHiddenPrefix(conjureTypedMentions);
        }
      }
      running = result;
      if (null != confirmBeforeSend) {
        const tmp2Result2 = projectId(tmp3[17]);
        if (!tmp2Result2.isConjureAgentHiddenMessage(result)) {
          tmp13(() => {
            commitSend();
          });
        }
      }
      commitSend();
    }
  }, items26);
  const items27 = [onSendFiles];
  const items28 = [projectId];
  const tmp7Result22 = tmp7(tmp8[32]);
  const stateFromStores1 = tmp7Result22.useStateFromStores(items27, () => null != ConjureModelSettingsStore.getModelSettings(projectId), items28);
  const items29 = [projectId];
  const callback13 = obj3.useCallback(() => {
    let obj2;
    const tmp = ActionSheetActionCreators;
    const showActionSheet = tmp.showActionSheet;
    const obj = { content: authStore2(ConjureModelSettingsSheetDefault, obj2), key: ConjureModelSettingsSheet.CONJURE_MODEL_SETTINGS_SHEET_KEY };
    obj2 = { projectId };
    showActionSheet(obj);
  }, items29);
  const tmp7Result23 = tmp7(tmp8[13]);
  token4 = tmp7Result23.useToken(tmp47(tmp8[9]).colors.ICON_OVERLAY_LIGHT);
  const items30 = [sending, tmp74, running, canSend && tmp74 && everyResult];
  const memo5 = obj3.useMemo(() => {
    str = "sending";
    if (!sending) {
      let str2 = "send";
      let str3 = "send";
      if (!closure_53) {
        const tmp2 = running;
        if (tmp2) {
          str2 = "stop";
        }
        str3 = str2;
      }
      str = str3;
    }
    const items = [];
    const obj = { key: str, sendable };
    items[0] = obj;
    return items;
  }, items30);
  const items31 = [tmp65, tmp11, token4, onInterrupt, callback12];
  callback14 = obj3.useCallback((key) => {
    let intl;
    let intl2;
    let obj3;
    let tmp26;
    let tmp27;
    let tmp28Result;
    if ("sending" === key.key) {
      let tintColor;
      const items = [closure_45.trailingButton, , ];
      let promptSendButton2 = closure_18;
      const tmp22 = authStore2;
      const tmp23 = metroImportAll;
      if (closure_18) {
        promptSendButton2 = tmp24.promptSendButton;
      }
      items[1] = promptSendButton2;
      items[2] = closure_45.sendingButton;
      const obj2 = { style: items, accessibilityState: { busy: true }, children: tmp26(tmp27, obj3) };
      tmp26 = authStore2;
      tmp27 = metroRequire;
      if (closure_18) {
        tintColor = token4;
      } else {
        tintColor = tmp24.sendIconActive.tintColor;
      }
      obj3 = { size: "small", color: tintColor };
      tmp28Result = tmp22(tmp23, obj2);
    } else if ("stop" === key.key) {
      const obj4 = { style: closure_45.trailingButton, IconComponent: StopIcon.StopIcon, onPress: onInterrupt, disabled: null == onInterrupt, accessibilityLabel: intl2.string(_modDef4499.wiguT0) };
      const tmp12 = ChatInputActionButtonDefault;
      intl2 = intl12.intl;
      tmp28Result = authStore2(tmp12, obj4);
    } else {
      const items1 = [closure_45.trailingButton, ];
      let promptSendButton = closure_18;
      const tmp28 = authStore2;
      const tmp31 = ChatInputActionButtonDefault;
      if (closure_18) {
        promptSendButton = tmp32.promptSendButton;
      }
      items1[1] = promptSendButton;
      const obj = { active: true, style: items1, activeStyle: closure_45.sendButtonActive, activeIconStyle: closure_18 ? closure_45.promptSendIcon : closure_45.sendIconActive, IconComponent: ArrowLargeUpIcon.ArrowLargeUpIcon, accessibilityLabel: intl.string(intl12.t.geKm7t), onPress: callback12, disabled: !key.sendable };
      intl = intl12.intl;
      tmp28Result = tmp28(tmp31, obj);
    }
    return tmp28Result;
  }, items31);
  const items32 = [callback14];
  const items33 = [onFocusChange];
  const callback15 = obj3.useCallback((arg0, arg1, state, cleanup) => {
    const obj = { state, cleanup, withBounce: true, children: callback14(arg1) };
    const tmp = ChatInputActionButtonTransitionItemDefault;
    return authStore2(tmp, obj, arg0);
  }, items32);
  const items34 = [onFocusChange];
  const callback16 = obj3.useCallback(() => {
    _undefined2(true);
    if (onFocusChange != null) {
      onFocusChange(true);
    }
  }, items33);
  let tmp87 = null != tmp36;
  const callback17 = obj3.useCallback(() => {
    _undefined2(false);
    if (onFocusChange != null) {
      onFocusChange(false);
    }
  }, items34);
  if (!tmp87) {
    tmp87 = memo.length > 0;
  }
  if (!tmp87) {
    tmp87 = memo2.length > 0;
  }
  let num3 = 0;
  if (!tmp11) {
    num3 = bound;
  }
  let obj4 = { style: { paddingBottom: num3 }, children: focusRequest(tmp7(tmp8[47]).ContextMenu, obj5) };
  obj5 = {
    items: memo4,
    align: "above",
    children(arg0) {
      let accessibilityActions;
      let intl;
      let onAccessibilityAction;
      let onPress;
      ({ ref, onPress, accessibilityActions, onAccessibilityAction } = arg0);
      const obj = { ref, style: closure_45.roundActionButton, IconComponent: PlusLargeIcon.PlusLargeIcon, onPress, disabled: !closure_16, accessibilityLabel: intl.string(_modDef4499.hFS71Z), accessibilityActions, onAccessibilityAction };
      const tmp = ChatInputActionButtonDefault;
      intl = intl12.intl;
      return authStore2(tmp, obj);
    }
  };
  const tmp88Result = focusRequest(flag, obj4);
  const items35 = [tmp11 ? tmp65.inputStacked : tmp65.input, ];
  let num4 = 0;
  if (!tmp11) {
    num4 = bound;
  }
  let obj6 = { style: items35, onPress: callback2, disabled: minResult >= bound2, accessible: false, children: focusRequest(flag, obj7) };
  items35[1] = { marginBottom: num4, height: bound2 };
  obj7 = { style: { height: minResult }, children: focusRequest(tmp47Result4, obj8) };
  obj8 = { ref: ref1, editable: canSend, shouldShowCursor: !sending, maxHeight: 120, verticalInset: bound1, placeholder, accessibilityLabel: intl2.string(running(tmp8[12]).ldNl9x), onBeginFocus: callback16, onEndBlur: callback17, onChangeContentSize: callback3, onSelectionOrTextChange: callback4, onPasteImage: callback8 };
  tmp47Result4 = running(tmp8[49]);
  if (placeholder == null) {
    let zZ9NgM;
    let intl = tmp7(tmp8[11]).intl;
    const string = intl.string;
    const tmp47Result5 = running(tmp8[12]);
    if (aiPaused) {
      zZ9NgM = tmp47Result5.Z0hyNL;
    } else if (canSend) {
      let prop;
      if (conjureAgentHiddenMode) {
        prop = tmp47Result5["0/ll2Z"];
      } else {
        prop = running ? tmp47Result5["0BJa/0"] : tmp47Result5.TEeU7z;
      }
      zZ9NgM = prop;
    } else {
      zZ9NgM = tmp47Result5.zZ9NgM;
    }
    placeholder = string(zZ9NgM);
  }
  intl2 = tmp7(tmp8[11]).intl;
  const tmp88Result11 = focusRequest(onDraftHasTextChange, obj6);
  let tmp88Result12 = null;
  if (!tmp11) {
    tmp88Result12 = null;
    if (stateFromStores1) {
      const obj9 = { style: items36, children: focusRequest(tmp47Result6, obj11) };
      items36 = [tmp65.trailingSlot, ];
      const obj10 = { height: token1 };
      items36[1] = obj10;
      obj11 = { style: tmp65.roundActionButton, IconComponent: tmp7(tmp8[50]).FiltersHorizontalIcon, onPress: callback13, disabled: !canSend, accessibilityLabel: intl3.string(running(tmp8[12])["3E7Yc0"]) };
      tmp47Result6 = running(tmp8[43]);
      intl3 = tmp7(tmp8[11]).intl;
      tmp88Result12 = tmp88(tmp89, obj9);
    }
  }
  const obj12 = { style: items37, children: callback14Result };
  items37 = [tmp65.trailingSlot, { width: token2 + 2 * token3, height: token1 }];
  if (stateFromStores) {
    callback14Result = callback14(memo5[0]);
  } else {
    const obj13 = { items: memo5, renderItem: callback15, getItemKey };
    callback14Result = tmp88(tmp7(tmp8[51]).TransitionGroup, obj13);
  }
  const tmp88Result13 = focusRequest(flag, obj12);
  let role;
  const useMessageAuthorUser = tmp7(tmp8[52]).useMessageAuthorUser;
  tmp7(tmp8[52]);
  if (replyingTo != null) {
    role = replyingTo.role;
  }
  let userId;
  if ("user" === role) {
    userId = replyingTo.userId;
  }
  const messageAuthorUser = useMessageAuthorUser(userId);
  const tmp7Result25 = tmp7(tmp8[53]);
  let name = tmp7Result25.useName(messageAuthorUser);
  let role1;
  if (replyingTo != null) {
    role1 = replyingTo.role;
  }
  if ("assistant" === role1) {
    const intl5 = tmp7(tmp8[11]).intl;
    stringResult = intl5.string(tmp47(tmp8[12]).uk6jhJ);
  } else {
    stringResult = name;
    if (name == null) {
      let intl4 = tmp7(tmp8[11]).intl;
      stringResult = intl4.string(tmp7(tmp8[11]).t.KD6OJJ);
    }
  }
  c59 = stringResult;
  const items38 = [replyingTo];
  const memo6 = obj3.useMemo(() => {
    let result = null;
    if (null != replyingTo) {
      const obj = ConjureDesignFeedback;
      result = obj.parseConjureDesignRemark(tmp.content);
    }
    return result;
  }, items38);
  let str3 = "";
  if (null != replyingTo) {
    let body;
    if (memo6 != null) {
      body = memo6.body;
    }
    if (body == null) {
      body = replyingTo.content;
    }
    const str5 = body.replace(/\s+/g, " ");
    str3 = str5.trim();
  }
  let str6 = "";
  if (null != replyingTo) {
    let str7;
    if ("" !== str3) {
      const tmp7Result26 = tmp7(tmp8[28]);
      str7 = tmp7Result26.withConjureMentionNames(str3);
    } else {
      str7 = replyingTo.previewFallback;
      if (str7 == null) {
        str7 = "";
      }
    }
    str6 = str7;
  }
  const items39 = [tmp65.container, ];
  const obj14 = { style: items39, children: items40 };
  const tmp111 = tmp11 && !tmp87 && tmp65.containerFlushTop;
  items39[1] = tmp111;
  items40 = [focusRequest(running(tmp8[55]), { projectId, suggestions: memo2, onSelect: callback5 }), , , , ];
  let tmp88Result14 = null;
  if (null != tmp36) {
    const obj15 = { variant: "body-xs/normal", color: "text-feedback-critical", children: tmp36 };
    tmp88Result14 = tmp88(tmp7(tmp8[56]).Text, obj15);
  }
  items40[1] = tmp88Result14;
  items40[2] = memo.map((errorText) => {
    let intl;
    let obj3;
    let tmp = null;
    if (null != errorText.errorText) {
      const obj = { variant: "body-xs/normal", color: "text-feedback-critical", lineClamp: 2, children: intl.formatToPlainString(running(onSend[12]).U2WbGx, obj3) };
      const Text = projectId(onSend[56]).Text;
      intl = projectId(onSend[11]).intl;
      obj3 = { name: null, error: null };
      ({ name: obj2.name, errorText: obj2.error } = errorText);
      tmp = focusRequest(Text, obj, errorText.localId);
    }
    return tmp;
  });
  let tmp88Result15 = null;
  if (memo.length > 0) {
    const obj16 = {
      visible: true,
      style: tmp65.draftCarousel,
      children: memo.map((draft) => {
          const obj = { draft, onOpen, onRemove };
          return authStore2(ConjureNativeDraftTile, obj, draft.localId);
        })
    };
    const ImageCarouselRow = tmp7(tmp8[14]).ImageCarouselRow;
    tmp88Result15 = tmp88(ImageCarouselRow, obj16);
  }
  items40[3] = tmp88Result15;
  let boxShadowStacked;
  if (tmp11) {
    boxShadowStacked = tmp65.boxShadowStacked;
  }
  const items41 = [tmp65.box, tmp11 && tmp65.boxStacked, , ];
  const obj17 = { style: boxShadowStacked, children: onFocusChange(flag, obj18) };
  if (tmp34) {
    tmp34 = tmp11 ? tmp65.boxStackedFocused : tmp65.boxFocused;
  }
  items41[2] = tmp34;
  obj18 = { style: items41, children: items42 };
  const tmp115 = sending && tmp65.boxSending;
  items41[3] = tmp115;
  let tmp88Result16 = null;
  if (queued.length > 0) {
    const obj19 = { projectId, queued };
    tmp88Result16 = tmp88(tmp47(tmp8[57]), obj19);
  }
  items42 = [tmp88Result16, , , ];
  let tmp110Result = null;
  if (null != replyingTo) {
    tmp110Result = null;
    if (null != onCancelReply) {
      const obj20 = { style: tmp65.replyBar, children: items44 };
      const obj21 = { style: tmp65.replyTarget, onPress: onJumpToReplying, accessibilityRole: "button", accessibilityLabel: intl6.formatToPlainString(tmp7(tmp8[11]).t.EpJL4E, obj22), children: items43 };
      intl6 = tmp7(tmp8[11]).intl;
      obj22 = { username: stringResult };
      const obj23 = { variant: "body-sm/normal", color: "text-default", lineClamp: 1, children: intl7.format(tmp7(tmp8[11]).t["8E4GxS"], obj24) };
      let Text = tmp7(tmp8[56]).Text;
      intl7 = tmp7(tmp8[11]).intl;
      obj24 = {
        userHook(arg0, arg1) {
              str = "text-default";
              const Text = Text_Text.Text;
              const tmp = authStore2;
              if ("assistant" === replyingTo.role) {
                str = "text-brand";
              }
              const obj = { variant: "body-sm/semibold", color: str, children };
              return tmp(Text, obj, arg1);
            }
      };
      items43 = [focusRequest(Text, obj23), ];
      let tmp88Result17 = null;
      if ("" !== str6) {
        let _HermesInternal = HermesInternal;
        const obj25 = { variant: "body-sm/normal", color: "text-muted", lineClamp: 1, style: tmp65.replyPreview, children: "\u00B7 " + str6 };
        const Text2 = tmp7(tmp8[56]).Text;
        tmp88Result17 = tmp88(Text2, obj25);
      }
      items43[1] = tmp88Result17;
      items44 = [onFocusChange(onDraftHasTextChange, obj21), ];
      const obj26 = { hitSlop: 8, onPress: onCancelReply, accessibilityRole: "button", accessibilityLabel: intl8.string(tmp7(tmp8[11]).t.jSnJGT), children: focusRequest(CircleXIcon, obj27) };
      intl8 = tmp7(tmp8[11]).intl;
      obj27 = { size: "xs", color: running(tmp8[9]).colors.ICON_MUTED };
      CircleXIcon = tmp7(tmp8[58]).CircleXIcon;
      items44[1] = focusRequest(onDraftHasTextChange, obj26);
      tmp110Result = tmp110(tmp89, obj20);
    }
  }
  items42[1] = tmp110Result;
  let tmp88Result18 = null;
  if (!tmp2) {
    const obj28 = { projectId, disabled: !canSend };
    tmp88Result18 = tmp88(tmp47(tmp8[59]), obj28);
  }
  items42[2] = tmp88Result18;
  const obj29 = { style: null, children: null };
  if (tmp11) {
    let tmp110Result2;
    obj29.style = tmp65.boxContentsStacked;
    const items45 = [tmp88Result11, ];
    const obj30 = { style: tmp65.actionsRow, children: items48 };
    if (sending) {
      let tmp88Result19;
      const obj31 = { style: tmp65.sendingStatus, accessibilityLiveRegion: "polite", children: items46 };
      items46 = [focusRequest(tmp7(tmp8[60]).AILoader, { size: 10, color: "text-subtle" }), ];
      if (stateFromStores) {
        const obj32 = { variant: "body-xs/medium", color: "text-subtle", children: intl11.string(running(tmp8[12]).L9EDub) };
        const Text4 = tmp7(tmp8[56]).Text;
        intl11 = tmp7(tmp8[11]).intl;
        tmp88Result19 = tmp88(Text4, obj32);
      } else {
        const obj33 = { text: intl10.string(running(tmp8[12]).L9EDub), variant: "body-xs/medium", color: "text-subtle", duration: tmp7(tmp8[62]).INDICATOR_PASS_MS };
        const AIShimmer = tmp7(tmp8[61]).AIShimmer;
        intl10 = tmp7(tmp8[11]).intl;
        tmp88Result19 = tmp88(AIShimmer, obj33);
      }
      items46[1] = tmp88Result19;
      tmp110Result2 = tmp110(tmp89, obj31);
    } else {
      const obj34 = { children: items47 };
      items47 = [tmp88Result, ];
      const obj35 = { style: tmp65.actionsAccessory, children: stackedAccessory };
      items47[1] = focusRequest(flag, obj35);
      tmp110Result2 = tmp110(canSend, obj34);
    }
    items48 = [tmp110Result2, tmp88Result13];
    items45[1] = onFocusChange(flag, obj30);
    obj29.children = items45;
    tmp122 = obj29;
  } else {
    obj29.style = tmp65.boxContents;
    const items49 = [tmp88Result, , , , ];
    let tmp88Result20 = null;
    if (conjureAgentHiddenMode) {
      const obj36 = { style: items50, hitSlop: 4, onPress: callback13, accessibilityRole: "button", accessibilityLabel: intl9.string(running(tmp8[12])["Qcs+fU"]), testID: "conjure-collaborator-chat-pill", children: focusRequest(Text3, obj38) };
      items50 = [tmp65.prefixPill, ];
      const obj37 = { marginBottom: bound + (token - 24) / 2 };
      items50[1] = obj37;
      intl9 = tmp7(tmp8[11]).intl;
      obj38 = { variant: "body-sm/semibold", color: "text-brand", children: tmp7(tmp8[17]).CONJURE_AGENT_HIDDEN_PREFIX };
      Text3 = tmp7(tmp8[56]).Text;
      tmp88Result20 = tmp88(tmp91, obj36);
    }
    items49[1] = tmp88Result20;
    items49[2] = tmp88Result11;
    items49[3] = tmp88Result12;
    if (!tmp11) {
      if (!sending) {
        if (!tmp74) {
          let tmp121;
          if (!running) {
            tmp121 = null;
          }
          items49[4] = tmp121;
          obj29.children = items49;
          tmp122 = obj29;
        }
      }
    }
    tmp121 = tmp88Result13;
  }
  items42[3] = onFocusChange(flag, tmp122);
  items40[4] = focusRequest(flag, obj17);
  return onFocusChange(flag, obj14);
};
