// Module ID: 11421
// Function ID: 11422
// Name: ConjureNativeComposer
// Dependencies: [5, 32, 19, 17, 5399, 8063, 11396, 11422, 21, 575, 5398, 1383, 1114, 4499, 5917, 11423, 8272, 7988, 7987, 11487, 11368, 11398, 11490, 11489, 11400, 11290, 7574, 11208, 11488, 11492, 11171, 11210, 504, 11399, 11215, 11406, 11494, 11496, 11498, 11500, 5835, 11334, 11502, 11503, 11505, 11507, 10251, 10273, 11510, 11518, 5431, 11028, 5599, 11520, 11418, 5407, 11521, 5926, 5940, 11522, 7146, 11526, 11539, 11543, 11548, 2]
// Exports: default

// Module 11421 (ConjureNativeComposer)
import nativeDefault from "native" /* 575 */;
import intl14 from "intl" /* 1114 */;
import _modDef4499 from "module_4499" /* 4499 */;
import AccessibilityAnnouncer2 from "AccessibilityAnnouncer" /* 5407 */;
import ActionSheetActionCreators from "ActionSheetActionCreators" /* 5835 */;
import useToken from "useToken" /* 5917 */;
import Text_Text from "Text/Text" /* 5926 */;
import PlusLargeIcon from "PlusLargeIcon" /* 10273 */;
import conjureStoredAttachments2 from "conjureStoredAttachments" /* 11208 */;
import openConjureNativeImages from "openConjureNativeImages" /* 11215 */;
import conjureComposerPrefill2 from "conjureComposerPrefill" /* 11290 */;
import ConjureModelSettingsSheet from "ConjureModelSettingsSheet" /* 11334 */;
import ConjureChatActionCreators from "ConjureChatActionCreators" /* 11398 */;
import conjurePickedFiles from "conjurePickedFiles" /* 11399 */;
import conjureAttachmentDrafts from "conjureAttachmentDrafts" /* 11400 */;
import ImageCarouselConstants from "ImageCarouselConstants" /* 11422 */;
import conjureComposerPills from "conjureComposerPills" /* 11487 */;
import conjureMentions from "conjureMentions" /* 11488 */;
import ChatInputParser from "ChatInputParser" /* 11489 */;
import ChatInputNativeCommandsDefault from "ChatInputNativeCommands" /* 11490 */;
import ImagesIcon from "ImagesIcon" /* 11494 */;
import FileUpIcon from "FileUpIcon" /* 11496 */;
import BrowserPlusIcon from "BrowserPlusIcon" /* 11498 */;
import ChatArrowRightIcon from "ChatArrowRightIcon" /* 11500 */;
import ChatInputActionButtonDefault from "ChatInputActionButton" /* 11502 */;
import StopIcon from "StopIcon" /* 11503 */;
import ArrowLargeUpIcon from "ArrowLargeUpIcon" /* 11505 */;
import ChatInputActionButtonTransitionItemDefault from "ChatInputActionButtonTransitionItem" /* 11507 */;
import ConjureDesignFeedback from "ConjureDesignFeedback" /* 11520 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import AccessibilityStore from "AccessibilityStore" /* 5399 */;
import ConjureModelSettingsStore from "ConjureModelSettingsStore" /* 8063 */;
import ConjureComposerDraftStore from "ConjureComposerDraftStore" /* 11396 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5398 */;
import PlatformUtils from "PlatformUtils" /* 1383 */;
import size_mod from "module_2" /* 2 */;

const ConjureModelSettingsSheetDefault = ConjureModelSettingsSheet;
let c1, c3, c4, map, nativeEvent, set;

let StyleSheet;
let closure_12;
let closure_14;
let map1;
let metroImportAll;
let metroImportDefault;
let metroRequire;
let num;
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
  const tmp = closure_18();
  const contentType = draft.contentType;
  const obj = useToken;
  const token = obj.useToken(nativeDefault.colors.TEXT_OVERLAY_LIGHT);
  const startsWithResult = contentType.startsWith("image/");
  const items = [onOpen, draft.localId];
  const items1 = [onRemove, draft.localId];
  const callback = react.useCallback(() => onOpen(draft.localId), items);
  const callback1 = react.useCallback(() => onRemove(draft.localId), items1);
  const obj2 = { itemKey: String(draft.localId), uri: str2, fileName: draft.name, isImage: startsWithResult, isVideo: contentType2.startsWith("video/"), accessibilityLabel: formatToPlainStringResult, accessibilityHint: formatToPlainStringResult1, removeAccessibilityLabel: intl5.formatToPlainString(intl14.t.FxKgb3, obj8), onPress: tmp14, onRemove: callback1, children: tmp11Result };
  const ImageCarouselTile = tmp2(11423).ImageCarouselTile;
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
      WarningIcon = tmp2(8272).WarningIcon;
      tmp11Result = tmp11(metroImportAll, obj11);
    }
  }
  return authStore2(ImageCarouselTile, obj2);
}
({ ActivityIndicator: metroRequire, Pressable: metroImportDefault, StyleSheet, View: metroImportAll } = react_native);
const IMAGE_CAROUSEL_TILE_CLOSE_BUTTON_PADDING = ImageCarouselConstants.IMAGE_CAROUSEL_TILE_CLOSE_BUTTON_PADDING;
({ jsx: closure_12, jsxs: map1, Fragment: closure_14 } = Fragment);
const PX_32 = nativeDefault.space.PX_32;
let closure_16 = (PX_32 - 20) / 2;
let createStyles = createStyles_mod;
let obj = { pill: obj2 };
obj2 = { backgroundColor: nativeDefault.colors.MENTION_BACKGROUND, color: nativeDefault.colors.MENTION_FOREGROUND, borderRadius: nativeDefault.radii.xs };
let closure_17 = createStyles.createStyles(obj);
createStyles = createStyles_mod;
let obj3 = { container: obj4, containerFlushTop: { paddingTop: 0 }, boxShadow: obj5, box: obj6, boxFocused: obj7, boxSending: obj8, sendingStatus: obj9, replyBar: obj10, replyTarget: obj11, replyPreview: { flex: 1 }, boxContents: obj12, inputRow: obj13, actionsRow: obj14, actionsAccessory: { flex: 1, flexDirection: "row", alignItems: "center" }, input: { flex: 1, paddingHorizontal: num }, prefixPill: obj15, draftCarousel: { marginTop: -IMAGE_CAROUSEL_TILE_CLOSE_BUTTON_PADDING, marginBottom: 0 }, archiveHint: obj16, archiveHintText: { flex: 1 }, draftOverlay: obj17, actionButton: size, trailingButton: size1, trailingSlot: { width: PX_32, height: PX_32, alignItems: "center", justifyContent: "center" }, sendButtonActive: obj18, sendIconActive: size2, sendingButton: obj19 };
obj4 = { paddingHorizontal: nativeDefault.space.PX_16, paddingTop: nativeDefault.space.PX_4, paddingBottom: nativeDefault.space.PX_8, gap: nativeDefault.space.PX_8 };
createStyles = createStyles.createStyles;
obj5 = { borderRadius: nativeDefault.radii.lg, backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH };
let merged = Object.assign(nativeDefault.shadows.SHADOW_HIGH);
obj6 = { backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH, borderWidth: 1, borderColor: nativeDefault.colors.BORDER_MUTED, borderRadius: nativeDefault.radii.lg, overflow: "hidden" };
obj7 = { borderColor: nativeDefault.colors.BORDER_SUBTLE };
obj8 = { borderColor: nativeDefault.colors.BACKGROUND_BRAND };
obj9 = { flex: 1, flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8, paddingStart: nativeDefault.space.PX_6 };
obj10 = { flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: nativeDefault.space.PX_8, paddingHorizontal: nativeDefault.space.PX_16, paddingVertical: nativeDefault.space.PX_8, borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: nativeDefault.colors.BORDER_SUBTLE };
obj11 = { flex: 1, flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_4 };
obj12 = { padding: nativeDefault.space.PX_10, gap: nativeDefault.space.PX_10 };
obj13 = { flexDirection: "row", alignItems: "flex-start", gap: nativeDefault.space.PX_6 };
obj14 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8 };
num = 0;
if (!PlatformUtils.isIOS()) {
  num = nativeDefault.space.PX_6;
}
obj15 = { alignItems: "center", justifyContent: "center", minWidth: nativeDefault.space.PX_24, minHeight: nativeDefault.space.PX_24, marginTop: nativeDefault.space.PX_4, marginStart: nativeDefault.space.PX_6, paddingHorizontal: nativeDefault.space.PX_6, borderRadius: nativeDefault.radii.round, backgroundColor: nativeDefault.colors.INTERACTIVE_ACCENT_BACKGROUND_DEFAULT };
obj16 = { flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: nativeDefault.space.PX_8, paddingHorizontal: nativeDefault.space.PX_12, paddingVertical: nativeDefault.space.PX_8, borderRadius: nativeDefault.radii.sm, backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE };
obj17 = { alignItems: "center", justifyContent: "center", backgroundColor: nativeDefault.colors.BACKGROUND_SCRIM_LIGHTBOX };
let merged1 = Object.assign(StyleSheet.absoluteFillObject);
size = { width: PX_32, height: PX_32, marginHorizontal: 0, borderRadius: nativeDefault.radii.sm };
size1 = { width: PX_32, height: PX_32, marginHorizontal: 0, borderRadius: nativeDefault.radii.sm, borderWidth: 1, borderColor: nativeDefault.colors.BORDER_MUTED, backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGHEST };
obj18 = { backgroundColor: nativeDefault.colors.BACKGROUND_BRAND, borderColor: nativeDefault.colors.BACKGROUND_BRAND };
size2 = { width: nativeDefault.space.PX_20, height: nativeDefault.space.PX_20, tintColor: nativeDefault.colors.ICON_OVERLAY_LIGHT };
obj19 = { alignItems: "center", justifyContent: "center", backgroundColor: nativeDefault.colors.BACKGROUND_BRAND, borderColor: nativeDefault.colors.BACKGROUND_BRAND };
let closure_18 = createStyles(obj3);
let c21 = 1;
size = size_mod;
let result = size.fileFinishedImporting("modules/conjure/chat/native/ConjureNativeComposer.tsx");

export default function ConjureNativeComposer(projectId) {
  let CircleXIcon;
  let Text4;
  let _undefined;
  let _undefined2;
  let _undefined3;
  let aiPaused;
  let boxFocused;
  let c35;
  let c36;
  let callback15Result;
  let canSend;
  let children;
  let intl10;
  let intl11;
  let intl12;
  let intl13;
  let intl2;
  let intl3;
  let intl6;
  let intl7;
  let intl8;
  let intl9;
  let items35;
  let items40;
  let items41;
  let items43;
  let items44;
  let items45;
  let items46;
  let items47;
  let items48;
  let items49;
  let items50;
  let num;
  let obj18;
  let obj22;
  let obj24;
  let obj27;
  let obj32;
  let obj6;
  let obj7;
  let onJumpToReplying;
  let placeholder;
  let queued;
  let sending;
  let stackedAccessory;
  let stringResult;
  let tmp109Result4;
  let tmp22;
  let tmp34;
  let tmp45Result4;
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
  const onImport = projectId.onImport;
  const onImportHeldFile = projectId.onImportHeldFile;
  const onSendToOtherProjects = projectId.onSendToOtherProjects;
  const onSendFiles = projectId.onSendFiles;
  ({ stackedAccessory, placeholder, sending } = projectId);
  if (sending === undefined) {
    sending = false;
  }
  const focusRequest = projectId.focusRequest;
  const onFocusChange = projectId.onFocusChange;
  canSend = undefined;
  closure_17 = undefined;
  closure_18 = undefined;
  let conjureAgentHiddenMode;
  let str;
  let closure_21;
  let closure_22;
  let callback;
  let pill;
  let callback1;
  let closure_27;
  let c28;
  let ref1;
  let conjureAttachmentDraftList;
  let first1;
  let closure_32;
  let closure_33;
  let memo;
  c35 = undefined;
  c36 = undefined;
  let callback2;
  let ref2;
  let first2;
  let closure_40;
  let conjureStoredAttachments;
  let memo1;
  let closure_43;
  let closure_44;
  let start;
  let closure_46;
  let callback6;
  let callback7;
  let memo3;
  let onOpen;
  let callback8;
  let callback10;
  let callback11;
  let closure_54;
  let sendable;
  let callback12;
  let callback13;
  let token;
  let callback15;
  let c60;
  let first3;
  let localId;
  let closure_63;
  let ref = projectId.ref;
  if (canSend) {
    canSend = !aiPaused;
  }
  if (canSend) {
    canSend = !sending;
  }
  let tmp2 = null != onSendFiles;
  closure_17 = tmp2;
  let tmp3 = canSend;
  if (tmp3) {
    let tmp4 = tmp2;
    if (!tmp4) {
      let tmp5 = projectId;
      let obj = projectId(onSend[17]);
      tmp4 = !obj.isPendingNativeCreateId(projectId);
    }
    tmp3 = tmp4;
  }
  closure_18 = tmp3;
  let tmp7 = projectId;
  let tmp8 = onSend;
  let obj2 = projectId(onSend[18]);
  let tmp9 = !tmp2;
  conjureAgentHiddenMode = tmp9;
  if (!tmp2) {
    conjureAgentHiddenMode = obj2.useConjureAgentHiddenMode(projectId);
  }
  let obj3 = confirmBeforeSend;
  const tmp11 = onCancelReply;
  const first = onCancelReply(confirmBeforeSend.useState(() => {
    const obj = conjureComposerPills;
    return obj.decodeConjurePills(ConjureComposerDraftStore.getDraft(projectId));
  }), 1)[0];
  const tmp13 = onCancelReply(confirmBeforeSend.useState(first.text), 2);
  str = tmp13[0];
  closure_21 = tmp13[1];
  const tmp7Result = tmp7(tmp8[20]);
  const conjureLinkPrefetch = tmp7Result.useConjureLinkPrefetch(str);
  closure_22 = confirmBeforeSend.useRef(first.pills);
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
    setComposerDraft(projectId, obj.encodeConjurePills(current, closure_22.current));
    closure_21(current);
  }, items1);
  let tmp17 = closure_17();
  pill = tmp17;
  let items2 = [tmp17];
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
      const current2 = closure_22.current;
      conjureComposerPills;
      const obj2 = ChatInputParser;
      updateTextBlocks(current, conjurePillNodes(arr, current2, obj2.convertToNativeStyle(pill.pill)), arg1);
    }
  }, items2);
  const tmp19 = "" !== str.trim();
  closure_27 = tmp19;
  let items3 = [tmp19, onDraftHasTextChange];
  const effect1 = confirmBeforeSend.useEffect(() => {
    let tmpResult;
    if (onDraftHasTextChange != null) {
      tmpResult = tmp(closure_27);
    }
    return tmpResult;
  }, items3);
  [num, tmp22] = onCancelReply(confirmBeforeSend.useState(null), 2);
  c28 = tmp22;
  const tmp21 = onCancelReply(confirmBeforeSend.useState(null), 2);
  ref1 = confirmBeforeSend.useRef(null);
  let tmp24 = onCancelReply(confirmBeforeSend.useState(projectId), 2);
  if (tmp24[0] !== projectId) {
    tmp24[1](projectId);
    tmp22(null);
  }
  const items4 = [projectId];
  const effect2 = obj3.useEffect(() => {
    const obj = conjureComposerPills;
    const decodeConjurePillsResult = obj.decodeConjurePills(ConjureComposerDraftStore.getDraft(projectId));
    closure_22.current = decodeConjurePillsResult.pills;
    closure_21(decodeConjurePillsResult.text);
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
  const tmp7Result11 = tmp7(tmp8[24]);
  conjureAttachmentDraftList = tmp7Result11.useConjureAttachmentDraftList(projectId, "chat");
  const tmp11Result = tmp11(obj3.useState([]), 2);
  first1 = tmp11Result[0];
  closure_32 = tmp11Result[1];
  closure_33 = obj3.useRef(first1);
  const items6 = [first1];
  const effect4 = obj3.useEffect(() => {
    closure_33.current = first1;
  }, items6);
  const items7 = [tmp2, first1, conjureAttachmentDraftList];
  memo = obj3.useMemo(() => {
    let mapped;
    const tmp = closure_17;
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
  [boxFocused, c35] = tmp11(obj3.useState(false), 2);
  tmp11(obj3.useState(false), 2);
  [tmp34, c36] = tmp11(obj3.useState(null), 2);
  tmp11(obj3.useState(null), 2);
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
  const tmp7Result12 = tmp7(tmp8[25]);
  const conjureComposerPrefill = tmp7Result12.useConjureComposerPrefill(projectId, !flag, (arg0) => {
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
  const tmp11Result6 = tmp11(obj3.useState(null), 2);
  first2 = tmp11Result6[0];
  closure_40 = tmp11Result6[1];
  const items9 = [callback, str, callback1];
  const callback4 = obj3.useCallback((nativeEvent) => {
    nativeEvent = nativeEvent.nativeEvent;
    if (nativeEvent.text !== str) {
      callback(nativeEvent.text);
      callback1(nativeEvent.text, nativeEvent.editId);
    }
    let end = null;
    const tmp5 = closure_40;
    if (nativeEvent.start === nativeEvent.end) {
      end = nativeEvent.end;
    }
    tmp5(end);
  }, items9);
  const tmp7Result13 = tmp7(tmp8[27]);
  conjureStoredAttachments = tmp7Result13.useConjureStoredAttachments(projectId);
  const items10 = [str, first2, canSend, flag, tmp2];
  memo1 = obj3.useMemo(() => {
    let result = null;
    if (null != first2) {
      result = null;
      if (canSend) {
        result = null;
        if (!flag) {
          result = null;
          if (!closure_17) {
            const obj = conjureMentions;
            result = obj.findConjureMentionQuery(str, tmp);
          }
        }
      }
    }
    return result;
  }, items10);
  let text;
  const tmp46 = running(tmp8[29]);
  if (memo1 != null) {
    text = memo1.text;
  }
  if (text == null) {
    text = null;
  }
  const tmp46Result = tmp46(projectId, text);
  closure_43 = tmp46Result;
  let str2 = null;
  const tmp45Result = running(tmp8[29]);
  if (str.includes("@")) {
    str2 = "";
  }
  const tmp45ResultResult = tmp45Result(projectId, str2, false);
  closure_44 = tmp45ResultResult;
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
  const items12 = [memo1, tmp46Result, conjureStoredAttachments];
  const memo2 = obj3.useMemo(() => {
    let items;
    if (null == memo1) {
      items = [];
    } else {
      const obj = conjureMentions;
      items = obj.filterConjureMentionCandidates(closure_43, conjureStoredAttachments, tmp.text);
    }
    return items;
  }, items12);
  const items13 = [memo1, callback, str, callback1, projectId];
  const callback5 = obj3.useCallback((kind) => {
    let conjureFilePillIconResult;
    if (null != memo1) {
      let combined;
      let name;
      const current = closure_22.current;
      if ("user" === kind.kind) {
        const _HermesInternal2 = HermesInternal;
        combined = "<@" + kind.user.id + ">";
      } else {
        const _HermesInternal = HermesInternal;
        combined = "<file:" + kind.file.id + ">";
      }
      if ("user" === kind.kind) {
        const obj = projectId(onSend[19]);
        name = obj.conjureUserPillLabel(kind.user.id);
      } else {
        name = kind.file.name;
      }
      const obj2 = projectId(onSend[19]);
      const conjurePillTextResult = obj2.conjurePillText(current, name, combined);
      running = conjurePillTextResult;
      const obj3 = { raw: combined, icon: conjureFilePillIconResult };
      conjureFilePillIconResult = null;
      set = current.set;
      if ("user" !== kind.kind) {
        const obj4 = projectId(onSend[19]);
        conjureFilePillIconResult = obj4.conjureFilePillIcon();
      }
      const result = set(conjurePillTextResult, obj3);
      const _HermesInternal3 = HermesInternal;
      const combined1 = "" + conjurePillTextResult + " ";
      const sum = str.slice(0, tmp.start) + combined1;
      const sum1 = sum + str.slice(tmp.end);
      const sum2 = tmp.start + combined1.length;
      callback(sum1);
      closure_40(sum2);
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
  const items14 = [onImport];
  const tmp7Result14 = tmp7(tmp8[32]);
  const stateFromStores = tmp7Result14.useStateFromStores(items14, () => onImport.useReducedMotion);
  let _Math = Math;
  const _Math2 = Math;
  const minResult = min(120, max(onFocusChange, num));
  const bound = Math.max(tmp55, minResult);
  const tmp58 = closure_18();
  closure_46 = tmp58;
  const items15 = [projectId, tmp2, first1.length];
  callback6 = obj3.useCallback((arr) => {
    let substr;
    if (0 !== arr.length) {
      let length;
      if (closure_17) {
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
        const intl = projectId(onSend[12]).intl;
        const formatToPlainString = intl.formatToPlainString;
        let obj2 = { count: projectId(onSend[30]).CONJURE_MAX_ATTACHMENTS_PER_MESSAGE };
        const Q0aCVZ = running(onSend[13]).Q0aCVZ;
        _undefined3(formatToPlainString(Q0aCVZ, obj2));
        const _Math = Math;
        substr = arr.slice(0, Math.max(0, diff));
        arr = substr;
      } else {
        _undefined3(null);
      }
      if (closure_17) {
        closure_32((arg0) => {
          const items = [
            ...arg0,
            ...substr.map((file) => {
              let result;
              const obj = { localId: +closure_21, file, errorText: result };
              closure_21 = tmp + 1;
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
  callback7 = obj3.useCallback((arg0) => {
    let closure_0 = arg0;
    const tmp = closure_17;
    if (tmp) {
      closure_32((arr) => arr.filter((localId) => localId.localId !== closure_1_0));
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
  callback8 = obj3.useCallback(replyingTo(function*(arg0, value) {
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
  const callback9 = obj3.useCallback((nativeEvent) => {
    let obj2;
    let type;
    let url;
    ({ url, type } = nativeEvent.nativeEvent);
    const tmp = closure_18;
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
  const items21 = [callback6];
  callback10 = obj3.useCallback(replyingTo(function*(arg0, value) {
    let c2;
    let closure_0;
    if (c3 === 2) {
      c3 = 3;
      str = "Generator functions may not be called on executing generators";
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp3 === 3) {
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
        let tmp;
        c3 = 2;
        if (0 === onSend) {
          if (arg0 === 1) {
            c3 = 3;
            throw value;
          } else if (arg0 === 2) {
            c3 = 3;
            const obj4 = { value, done: true };
            return obj4;
          } else {
            let closure_1 = tmp4;
            tmp = undefined;
            let obj2 = tmp(onSend[35]);
            onSend = 1;
            c3 = 1;
            const obj5 = { value: obj2.handleDocumentSelection({ pickMultiple: true }), done: false };
            return obj5;
          }
        } else if (arg0 === 1) {
          c3 = 3;
          throw value;
        } else if (arg0 === 2) {
          c3 = 3;
          let obj = { value, done: true };
          return obj;
        } else {
          tmp = value;
          if (null != tmp) {
            closure_129_47(tmp.map((uri) => {
              let obj2;
              const obj = { uri: uri.uri, name: obj2.pickedName(uri.uri, uri.name), contentType: str, size };
              str = uri.type;
              obj2 = closure_1_0(closure_1_2[33]);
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
          c3 = 3;
          return { value: "JSON", done: null };
        }
      } catch (tmp15) {
        c3 = 3;
        throw tmp15;
      }
    }
  }), items21);
  const items22 = [onSendToOtherProjects, callback];
  callback11 = obj3.useCallback(() => {
    const current = ref.current;
    if (onSendToOtherProjects != null) {
      const withConjureMentionNames = projectId(onSend[28]).withConjureMentionNames;
      const tmp4 = projectId(onSend[28]);
      let obj = projectId(onSend[19]);
      tmp(withConjureMentionNames(obj.encodeConjurePills(current, closure_22.current)), function() {
        if (ref.current === current) {
          const _Map = Map;
          const self = this;
          const self2 = this;
          closure_22.current = new Map();
          map = new Map();
          callback("");
          const obj = ChatInputNativeCommandsDefault;
          obj.setText(ref1.current, "");
        }
      });
    }
  }, items22);
  const items23 = [callback8, callback10, onImport, onSendToOtherProjects, callback11];
  const memo4 = obj3.useMemo(() => {
    let intl;
    let intl2;
    let intl3;
    let intl4;
    const obj = { label: intl.string(_modDef4499["51+9lc"]), IconComponent: ImagesIcon.ImagesIcon, action: callback8 };
    intl = intl14.intl;
    const items = [obj, ];
    const obj2 = { label: intl2.string(_modDef4499.hFS71Z), IconComponent: FileUpIcon.FileUpIcon, action: callback10 };
    intl2 = intl14.intl;
    items[1] = obj2;
    const items1 = [items];
    if (null != onImport) {
      const push = items1.push;
      const obj3 = { label: intl3.string(_modDef4499["p/k5i7"]), IconComponent: BrowserPlusIcon.BrowserPlusIcon, action: tmp4 };
      intl3 = tmp(1114).intl;
      const items2 = [obj3];
      push(items2);
    }
    if (null != onSendToOtherProjects) {
      const push2 = items1.push;
      const obj4 = { label: intl4.string(_modDef4499["5HmLrK"]), IconComponent: ChatArrowRightIcon.ChatArrowRightIcon, action: callback11 };
      intl4 = tmp(1114).intl;
      const items3 = [obj4];
      push2(items3);
    }
    return items1;
  }, items23);
  const everyResult = memo.every((status) => "ready" === status.status);
  let tmp69 = "" !== str.trim();
  const tmp62 = replyingTo;
  if (!tmp69) {
    if (!tmp2) {
      tmp9 = memo.length > 0;
    }
    tmp69 = tmp9;
  }
  closure_54 = tmp69;
  sendable = tmp70;
  const items24 = [callback];
  callback12 = obj3.useCallback(() => {
    closure_22.current = new Map();
    new Map();
    callback("");
    const obj = ChatInputNativeCommandsDefault;
    obj.setText(ref1.current, "");
    _undefined3(null);
  }, items24);
  const items25 = [callback2, callback, callback12, projectId];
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
        closure_1_32([]);
        callback12();
      },
      restore(current, arr) {
        flag = arg2;
        if (arg2 === undefined) {
          flag = false;
        }
        const tmp = projectId;
        let obj = projectId(onSend[19]);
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
              const obj = { localId: +closure_21, file, errorText: result };
              closure_21 = tmp + 1;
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
            closure_1_32(mapped);
          }
        } else if ("" === trimmed) {
          const tmpResult = tmp(onSend[21]);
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
  const items26 = [onSend, replyingTo, onCancelReply, confirmBeforeSend, onSendFiles, first1, projectId, canSend && tmp69 && everyResult, str, tmp45ResultResult, conjureAgentHiddenMode, callback12];
  callback13 = obj3.useCallback(() => {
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
                if (null == closure_1_12) {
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
                  closure_1_56();
                } else {
                  c1 = 1;
                  c2 = 1;
                  const obj5 = { value: tmp27(conjureTypedMentions, closure_1_31.map((file) => file.file)), done: false };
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
              closure_1_32([]);
              closure_1_56();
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
    const tmp = closure_55;
    if (tmp) {
      const tmp3 = onSend;
      const resolveConjureTypedMentions = projectId(onSend[28]).resolveConjureTypedMentions;
      const tmp4 = projectId(onSend[28]);
      obj = projectId(onSend[19]);
      const conjureTypedMentions = resolveConjureTypedMentions(obj.encodeConjurePills(str, closure_22.current), closure_44);
      let result = conjureTypedMentions;
      if (null == onSendFiles) {
        result = conjureTypedMentions;
        if (conjureAgentHiddenMode) {
          const tmp2Result = projectId(tmp3[18]);
          result = tmp2Result.withConjureAgentHiddenPrefix(conjureTypedMentions);
        }
      }
      running = result;
      if (null != confirmBeforeSend) {
        const tmp2Result2 = projectId(tmp3[18]);
        if (!tmp2Result2.isConjureAgentHiddenMessage(result)) {
          tmp13(() => {
            commitSend();
          });
        }
      }
      commitSend();
    }
  }, items26);
  const items27 = [onImportHeldFile];
  const items28 = [projectId];
  const items29 = [projectId];
  const tmp7Result15 = tmp7(tmp8[32]);
  const stateFromStores1 = tmp7Result15.useStateFromStores(items27, () => null != ConjureModelSettingsStore.getModelSettings(projectId), items28);
  const callback14 = obj3.useCallback(() => {
    let obj2;
    const tmp = ActionSheetActionCreators;
    const showActionSheet = tmp.showActionSheet;
    const obj = { content: authStore2(ConjureModelSettingsSheetDefault, obj2), key: ConjureModelSettingsSheet.CONJURE_MODEL_SETTINGS_SHEET_KEY };
    obj2 = { projectId };
    showActionSheet(obj);
  }, items29);
  const tmp7Result16 = tmp7(tmp8[14]);
  token = tmp7Result16.useToken(tmp45(tmp8[9]).colors.ICON_OVERLAY_LIGHT);
  const items30 = [sending, tmp69, running, canSend && tmp69 && everyResult];
  const memo5 = obj3.useMemo(() => {
    str = "sending";
    if (!sending) {
      let str2 = "send";
      let str3 = "send";
      if (!closure_54) {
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
  const items31 = [tmp58, token, onInterrupt, callback13];
  callback15 = obj3.useCallback((key) => {
    let intl;
    let intl2;
    let items;
    let obj3;
    let tmp14;
    if ("sending" === key.key) {
      const obj2 = { style: items, accessibilityState: { busy: true }, children: authStore2(metroRequire, obj3) };
      items = [, ];
      ({ trailingButton: arr[0], sendingButton: arr[1] } = closure_46);
      obj3 = { size: "small", color: token };
      tmp14 = authStore2(metroImportAll, obj2);
    } else if ("stop" === key.key) {
      const obj = { style: closure_46.trailingButton, IconComponent: StopIcon.StopIcon, onPress: onInterrupt, disabled: null == onInterrupt, accessibilityLabel: intl.string(_modDef4499.wiguT0) };
      const tmp4 = ChatInputActionButtonDefault;
      intl = intl14.intl;
      tmp14 = authStore2(tmp4, obj);
    } else {
      ({ trailingButton: obj4.style, sendButtonActive: obj4.activeStyle, sendIconActive: obj4.activeIconStyle } = closure_46);
      const obj7 = { active: true, style: null, activeStyle: null, activeIconStyle: null, IconComponent: ArrowLargeUpIcon.ArrowLargeUpIcon, accessibilityLabel: intl2.string(intl14.t.geKm7t), onPress: callback13, disabled: !key.sendable };
      const tmp24 = ChatInputActionButtonDefault;
      intl2 = intl14.intl;
      tmp14 = authStore2(tmp24, obj7);
    }
    return tmp14;
  }, items31);
  const items32 = [callback15];
  const items33 = [onFocusChange];
  const callback16 = obj3.useCallback((arg0, arg1, state, cleanup) => {
    const obj = { state, cleanup, withBounce: true, children: callback15(arg1) };
    const tmp = ChatInputActionButtonTransitionItemDefault;
    return authStore2(tmp, obj, arg0);
  }, items32);
  const items34 = [onFocusChange];
  const callback17 = obj3.useCallback(() => {
    _undefined2(true);
    if (onFocusChange != null) {
      onFocusChange(true);
    }
  }, items33);
  let tmp82 = null != tmp34;
  const callback18 = obj3.useCallback(() => {
    _undefined2(false);
    if (onFocusChange != null) {
      onFocusChange(false);
    }
  }, items34);
  if (!tmp82) {
    tmp82 = memo.length > 0;
  }
  if (!tmp82) {
    tmp82 = memo2.length > 0;
  }
  let obj4 = {
    items: memo4,
    align: "above",
    children(arg0) {
      let accessibilityActions;
      let intl;
      let onAccessibilityAction;
      let onPress;
      ({ ref, onPress, accessibilityActions, onAccessibilityAction } = arg0);
      const obj = { ref, style: closure_46.actionButton, IconComponent: PlusLargeIcon.PlusLargeIcon, onPress, disabled: !closure_18, accessibilityLabel: intl.string(_modDef4499.hFS71Z), accessibilityActions, onAccessibilityAction };
      const tmp = ChatInputActionButtonDefault;
      intl = intl14.intl;
      return authStore2(tmp, obj);
    }
  };
  let obj5 = { style: items35, onPress: callback2, disabled: minResult >= bound, accessible: false, children: onSendFiles(flag, obj6) };
  items35 = [tmp58.input, { height: bound }];
  obj6 = { style: { height: minResult }, children: onSendFiles(tmp45Result4, obj7) };
  obj7 = { ref: ref1, editable: canSend, shouldShowCursor: !sending, maxHeight: 120, verticalInset: canSend, placeholder, accessibilityLabel: intl2.string(running(tmp8[13]).ldNl9x), onBeginFocus: callback17, onEndBlur: callback18, onChangeContentSize: callback3, onSelectionOrTextChange: callback4, onPasteImage: callback9 };
  const tmp84 = onSendFiles(tmp7(tmp8[46]).ContextMenu, obj4);
  tmp45Result4 = running(tmp8[48]);
  if (placeholder == null) {
    let zZ9NgM;
    let intl = tmp7(tmp8[12]).intl;
    const string = intl.string;
    const tmp45Result5 = running(tmp8[13]);
    if (aiPaused) {
      zZ9NgM = tmp45Result5.Z0hyNL;
    } else if (canSend) {
      let prop;
      if (conjureAgentHiddenMode) {
        prop = tmp45Result5["0/ll2Z"];
      } else {
        prop = running ? tmp45Result5["0BJa/0"] : tmp45Result5.TEeU7z;
      }
      zZ9NgM = prop;
    } else {
      zZ9NgM = tmp45Result5.zZ9NgM;
    }
    placeholder = string(zZ9NgM);
  }
  intl2 = tmp7(tmp8[12]).intl;
  let tmp83Result10 = null;
  const tmp83Result = onSendFiles(onDraftHasTextChange, obj5);
  if (undefined === stackedAccessory) {
    tmp83Result10 = null;
    if (stateFromStores1) {
      const obj8 = { style: tmp58.actionButton, IconComponent: tmp7(tmp8[49]).FiltersHorizontalIcon, onPress: callback14, disabled: !canSend, accessibilityLabel: intl3.string(running(tmp8[13])["3E7Yc0"]) };
      const tmp45Result6 = running(tmp8[42]);
      intl3 = tmp7(tmp8[12]).intl;
      tmp83Result10 = tmp83(tmp45Result6, obj8);
    }
  }
  const obj9 = { style: tmp58.trailingSlot, children: callback15Result };
  if (stateFromStores) {
    callback15Result = callback15(memo5[0]);
  } else {
    const obj10 = { items: memo5, renderItem: callback16, getItemKey: conjureAgentHiddenMode };
    callback15Result = tmp83(tmp7(tmp8[50]).TransitionGroup, obj10);
  }
  let role;
  const tmp83Result11 = onSendFiles(flag, obj9);
  const useMessageAuthorUser = tmp7(tmp8[51]).useMessageAuthorUser;
  tmp7(tmp8[51]);
  if (replyingTo != null) {
    role = replyingTo.role;
  }
  let userId;
  if ("user" === role) {
    userId = replyingTo.userId;
  }
  const messageAuthorUser = useMessageAuthorUser(userId);
  const tmp7Result18 = tmp7(tmp8[52]);
  let name = tmp7Result18.useName(messageAuthorUser);
  let role1;
  if (replyingTo != null) {
    role1 = replyingTo.role;
  }
  if ("assistant" === role1) {
    const intl5 = tmp7(tmp8[12]).intl;
    stringResult = intl5.string(tmp45(tmp8[13]).uk6jhJ);
  } else {
    stringResult = name;
    if (name == null) {
      let intl4 = tmp7(tmp8[12]).intl;
      stringResult = intl4.string(tmp7(tmp8[12]).t.KD6OJJ);
    }
  }
  c60 = stringResult;
  const items36 = [replyingTo];
  const memo6 = obj3.useMemo(() => {
    let result = null;
    if (null != replyingTo) {
      const obj = ConjureDesignFeedback;
      result = obj.parseConjureDesignRemark(tmp.content);
    }
    return result;
  }, items36);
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
      const tmp7Result19 = tmp7(tmp8[28]);
      str7 = tmp7Result19.withConjureMentionNames(str3);
    } else {
      str7 = replyingTo.previewFallback;
      if (str7 == null) {
        str7 = "";
      }
    }
    str6 = str7;
  }
  first3 = null;
  if (!sending) {
    first3 = null;
    if (tmp2) {
      first3 = null;
      if (null != onImportHeldFile) {
        first3 = null;
        if (1 === first1.length) {
          first3 = null;
          const tmp7Result20 = tmp7(tmp8[54]);
          if (tmp7Result20.isConjureArchiveFileName(first1[0].file.name)) {
            if (null == first1[0].file.size) {
              first3 = first1[0];
            } else {
              first3 = null;
            }
          }
        }
      }
    }
  }
  localId = undefined;
  if (first3 != null) {
    localId = first3.localId;
  }
  if (localId == null) {
    localId = null;
  }
  const items37 = [localId];
  const effect8 = obj3.useEffect(() => {
    if (null != localId) {
      const AccessibilityAnnouncer = AccessibilityAnnouncer2.AccessibilityAnnouncer;
      const announce = AccessibilityAnnouncer.announce;
      const intl = intl14.intl;
      announce(intl.string(_modDef4499["9+Mpie"]), "polite");
    }
  }, items37);
  const items38 = [onImportHeldFile, callback7, first3];
  closure_63 = obj3.useCallback(tmp62(function*(arg0, value) {
    if (c4 === 2) {
      c4 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp4 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj2 = { value, done: true };
        return obj2;
      } else {
        return { value: "JSON", done: null };
      }
    } else {
      let c2;
      try {
        c4 = 2;
        if (0 === c3) {
          if (arg0 === 1) {
            c4 = 3;
            throw value;
          } else if (arg0 === 2) {
            c4 = 3;
            const obj3 = { value, done: true };
            return obj3;
          } else {
            let closure_1 = tmp;
            let closure_0 = tmp2;
            localId = undefined;
            if (null != first3) {
              if (null != onImportHeldFile) {
                localId = tmp11.localId;
                c2 = 1;
                c3 = 2;
                c4 = 1;
                const obj4 = { value: tmp12(first3.file), done: false };
                return obj4;
              }
            }
          }
        } else if (1 === tmp5) {
          c2 = 0;
        } else if (arg0 === 1) {
          c4 = 3;
          throw value;
        } else if (arg0 === 2) {
          c2 = 0;
          c4 = 3;
          const obj = { value, done: true };
          return obj;
        } else {
          if (value) {
            closure_129_48(localId);
          }
          c2 = 0;
        }
        c4 = 3;
        return { value: "JSON", done: null };
      } catch (tmp13) {
        if (0 === c2) {
          c4 = 3;
          throw tmp13;
        } else {
          c3 = 1;
        }
      }
    }
  }), items38);
  const items39 = [tmp58.container, ];
  const obj11 = { style: items39, children: items40 };
  const tmp110 = undefined !== stackedAccessory && !tmp82 && tmp58.containerFlushTop;
  items39[1] = tmp110;
  items40 = [onSendFiles(running(tmp8[56]), { projectId, suggestions: memo2, onSelect: callback5 }), , , , , ];
  let tmp83Result12 = null;
  if (null != tmp34) {
    const obj12 = { variant: "body-xs/normal", color: "text-feedback-critical", children: tmp34 };
    tmp83Result12 = tmp83(tmp7(tmp8[57]).Text, obj12);
  }
  items40[1] = tmp83Result12;
  items40[2] = memo.map((errorText) => {
    let intl;
    let obj3;
    let tmp = null;
    if (null != errorText.errorText) {
      const obj = { variant: "body-xs/normal", color: "text-feedback-critical", lineClamp: 2, children: intl.formatToPlainString(running(onSend[13]).U2WbGx, obj3) };
      const Text = projectId(onSend[57]).Text;
      intl = projectId(onSend[12]).intl;
      obj3 = { name: null, error: null };
      ({ name: obj2.name, errorText: obj2.error } = errorText);
      tmp = onSendFiles(Text, obj, errorText.localId);
    }
    return tmp;
  });
  let tmp83Result13 = null;
  if (memo.length > 0) {
    const obj13 = {
      visible: true,
      style: tmp58.draftCarousel,
      children: memo.map((draft) => {
          const obj = { draft, onOpen, onRemove: callback7 };
          return authStore2(ConjureNativeDraftTile, obj, draft.localId);
        })
    };
    const ImageCarouselRow = tmp7(tmp8[15]).ImageCarouselRow;
    tmp83Result13 = tmp83(ImageCarouselRow, obj13);
  }
  items40[3] = tmp83Result13;
  let tmp109Result = null;
  if (null != first3) {
    const obj14 = { style: tmp58.archiveHint, children: items41 };
    const obj15 = { variant: "body-sm/medium", color: "text-default", style: tmp58.archiveHintText, children: intl6.string(running(tmp8[13])["9+Mpie"]) };
    let Text = tmp7(tmp8[57]).Text;
    intl6 = tmp7(tmp8[12]).intl;
    items41 = [onSendFiles(Text, obj15), ];
    const obj16 = {
      size: "sm",
      variant: "secondary",
      text: intl7.string(running(tmp8[13])["p/k5i7"]),
      onPress() {
          closure_63();
        }
    };
    const Button = tmp7(tmp8[58]).Button;
    intl7 = tmp7(tmp8[12]).intl;
    items41[1] = onSendFiles(Button, obj16);
    tmp109Result = tmp109(tmp86, obj14);
  }
  items40[4] = tmp109Result;
  let boxShadow;
  if (undefined !== stackedAccessory) {
    boxShadow = tmp58.boxShadow;
  }
  const items42 = [tmp58.box, , ];
  const obj17 = { style: boxShadow, children: sending(flag, obj18) };
  if (boxFocused) {
    boxFocused = tmp58.boxFocused;
  }
  items42[1] = boxFocused;
  obj18 = { style: items42, children: items43 };
  const tmp115 = sending && tmp58.boxSending;
  items42[2] = tmp115;
  let tmp83Result14 = null;
  if (queued.length > 0) {
    const obj19 = { projectId, queued };
    tmp83Result14 = tmp83(tmp45(tmp8[59]), obj19);
  }
  items43 = [tmp83Result14, , , ];
  let tmp109Result3 = null;
  if (null != replyingTo) {
    tmp109Result3 = null;
    if (null != onCancelReply) {
      const obj20 = { style: tmp58.replyBar, children: items45 };
      const obj21 = { style: tmp58.replyTarget, onPress: onJumpToReplying, accessibilityRole: "button", accessibilityLabel: intl8.formatToPlainString(tmp7(tmp8[12]).t.EpJL4E, obj22), children: items44 };
      intl8 = tmp7(tmp8[12]).intl;
      obj22 = { username: stringResult };
      const obj23 = { variant: "body-sm/normal", color: "text-default", lineClamp: 1, children: intl9.format(tmp7(tmp8[12]).t["8E4GxS"], obj24) };
      const Text2 = tmp7(tmp8[57]).Text;
      intl9 = tmp7(tmp8[12]).intl;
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
      items44 = [onSendFiles(Text2, obj23), ];
      let tmp83Result15 = null;
      if ("" !== str6) {
        let _HermesInternal = HermesInternal;
        const obj25 = { variant: "body-sm/normal", color: "text-muted", lineClamp: 1, style: tmp58.replyPreview, children: "\u00B7 " + str6 };
        const Text3 = tmp7(tmp8[57]).Text;
        tmp83Result15 = tmp83(Text3, obj25);
      }
      items44[1] = tmp83Result15;
      items45 = [sending(onDraftHasTextChange, obj21), ];
      const obj26 = { hitSlop: 8, onPress: onCancelReply, accessibilityRole: "button", accessibilityLabel: intl10.string(tmp7(tmp8[12]).t.jSnJGT), children: onSendFiles(CircleXIcon, obj27) };
      intl10 = tmp7(tmp8[12]).intl;
      obj27 = { size: "xs", color: running(tmp8[9]).colors.ICON_MUTED };
      CircleXIcon = tmp7(tmp8[60]).CircleXIcon;
      items45[1] = onSendFiles(onDraftHasTextChange, obj26);
      tmp109Result3 = tmp109(tmp86, obj20);
    }
  }
  items43[1] = tmp109Result3;
  let tmp83Result16 = null;
  if (!tmp2) {
    const obj28 = { projectId, disabled: !canSend };
    tmp83Result16 = tmp83(tmp45(tmp8[61]), obj28);
  }
  items43[2] = tmp83Result16;
  let tmp83Result17 = null;
  const obj29 = { style: tmp58.boxContents, children: items47 };
  const obj30 = { style: tmp58.inputRow, children: items46 };
  if (conjureAgentHiddenMode) {
    const obj31 = { style: tmp58.prefixPill, hitSlop: 4, onPress: callback14, accessibilityRole: "button", accessibilityLabel: intl11.string(running(tmp8[13])["Qcs+fU"]), testID: "conjure-collaborator-chat-pill", children: onSendFiles(Text4, obj32) };
    intl11 = tmp7(tmp8[12]).intl;
    obj32 = { variant: "body-sm/semibold", color: "text-brand", children: tmp7(tmp8[18]).CONJURE_AGENT_HIDDEN_PREFIX };
    Text4 = tmp7(tmp8[57]).Text;
    tmp83Result17 = tmp83(tmp85, obj31);
  }
  items46 = [tmp83Result17, tmp83Result];
  items47 = [sending(flag, obj30), ];
  const obj33 = { style: tmp58.actionsRow, children: items50 };
  if (sending) {
    let tmp83Result18;
    const obj34 = { style: tmp58.sendingStatus, accessibilityLiveRegion: "polite", children: items48 };
    items48 = [onSendFiles(tmp7(tmp8[62]).AILoader, { size: 10, color: "text-subtle" }), ];
    if (stateFromStores) {
      const obj35 = { variant: "body-xs/medium", color: "text-subtle", children: intl13.string(running(tmp8[13]).L9EDub) };
      const Text5 = tmp7(tmp8[57]).Text;
      intl13 = tmp7(tmp8[12]).intl;
      tmp83Result18 = tmp83(Text5, obj35);
    } else {
      const obj36 = { text: intl12.string(running(tmp8[13]).L9EDub), variant: "body-xs/medium", color: "text-subtle", duration: tmp7(tmp8[64]).INDICATOR_PASS_MS };
      const AIShimmer = tmp7(tmp8[63]).AIShimmer;
      intl12 = tmp7(tmp8[12]).intl;
      tmp83Result18 = tmp83(AIShimmer, obj36);
    }
    items48[1] = tmp83Result18;
    tmp109Result4 = tmp109(tmp86, obj34);
  } else {
    const obj37 = { children: items49 };
    items49 = [tmp84, , ];
    const obj38 = { style: tmp58.actionsAccessory, children: stackedAccessory };
    items49[1] = onSendFiles(flag, obj38);
    items49[2] = tmp83Result10;
    tmp109Result4 = tmp109(focusRequest, obj37);
  }
  items50 = [tmp109Result4, tmp83Result11];
  items47[1] = sending(flag, obj33);
  items43[3] = sending(flag, obj29);
  items40[5] = onSendFiles(flag, obj17);
  return sending(flag, obj11);
};
