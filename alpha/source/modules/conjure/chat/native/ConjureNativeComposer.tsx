// Module ID: 19829
// Function ID: 19830
// Name: ConjureNativeComposer
// Dependencies: [5, 32, 19, 17, 5399, 8048, 19639, 11913, 21, 575, 5398, 1114, 4499, 5916, 11912, 8273, 19830, 15566, 19831, 1383, 13484, 12932, 19637, 11267, 7573, 11184, 19599, 19832, 11145, 11186, 504, 19793, 11191, 11462, 13977, 10841, 11463, 12925, 12055, 5834, 11312, 13697, 19616, 17541, 12258, 13704, 10250, 10272, 13711, 5431, 12366, 5598, 19585, 19833, 5925, 19834, 7145, 2]
// Exports: default

// Module 19829 (ConjureNativeComposer)
import nativeDefault from "native" /* 575 */;
import intl8 from "intl" /* 1114 */;
import PlatformUtils from "PlatformUtils" /* 1383 */;
import _modDef4499 from "module_4499" /* 4499 */;
import ActionSheetActionCreators from "ActionSheetActionCreators" /* 5834 */;
import useToken from "useToken" /* 5916 */;
import Text_Text from "Text/Text" /* 5925 */;
import PlusLargeIcon from "PlusLargeIcon" /* 10272 */;
import MusicIcon from "MusicIcon" /* 10841 */;
import conjureStoredAttachments2 from "conjureStoredAttachments" /* 11184 */;
import openConjureNativeImages from "openConjureNativeImages" /* 11191 */;
import conjureComposerPrefill2 from "conjureComposerPrefill" /* 11267 */;
import ConjureModelSettingsSheet from "ConjureModelSettingsSheet" /* 11312 */;
import ImageCarouselConstants from "ImageCarouselConstants" /* 11913 */;
import ChatArrowRightIcon from "ChatArrowRightIcon" /* 12055 */;
import ArrowLargeUpIcon from "ArrowLargeUpIcon" /* 12258 */;
import FileUpIcon from "FileUpIcon" /* 12925 */;
import ChatInputParser from "ChatInputParser" /* 12932 */;
import ChatInputNativeCommandsDefault from "ChatInputNativeCommands" /* 13484 */;
import ChatInputActionButtonDefault from "ChatInputActionButton" /* 13697 */;
import ChatInputActionButtonTransitionItemDefault from "ChatInputActionButtonTransitionItem" /* 13704 */;
import ImagesIcon from "ImagesIcon" /* 13977 */;
import FiltersHorizontalIcon from "FiltersHorizontalIcon" /* 17541 */;
import ConjureDesignFeedback from "ConjureDesignFeedback" /* 19585 */;
import conjureMentions from "conjureMentions" /* 19599 */;
import StopIcon from "StopIcon" /* 19616 */;
import conjureAttachmentDrafts from "conjureAttachmentDrafts" /* 19637 */;
import conjurePickedFiles from "conjurePickedFiles" /* 19793 */;
import conjureComposerPills from "conjureComposerPills" /* 19830 */;
import ConjureChatActionCreators from "ConjureChatActionCreators" /* 19831 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import AccessibilityStore from "AccessibilityStore" /* 5399 */;
import ConjureModelSettingsStore from "ConjureModelSettingsStore" /* 8048 */;
import ConjureComposerDraftStore from "ConjureComposerDraftStore" /* 19639 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5398 */;
import size_mod from "module_2" /* 2 */;

const ConjureModelSettingsSheetDefault = ConjureModelSettingsSheet;
let c1, closure_1, closure_2, map, nativeEvent, set, types;

let StyleSheet;
let closure_12;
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
const RunAfterInteractionsUtils = tmp(7573);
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
  const tmp = closure_16();
  const contentType = draft.contentType;
  const obj = useToken;
  const token = obj.useToken(nativeDefault.colors.TEXT_OVERLAY_LIGHT);
  const startsWithResult = contentType.startsWith("image/");
  const items = [onOpen, draft.localId];
  const items1 = [onRemove, draft.localId];
  const callback = react.useCallback(() => onOpen(draft.localId), items);
  const callback1 = react.useCallback(() => onRemove(draft.localId), items1);
  const obj2 = { itemKey: String(draft.localId), uri: str2, fileName: draft.name, isImage: startsWithResult, isVideo: contentType2.startsWith("video/"), accessibilityLabel: formatToPlainStringResult, accessibilityHint: formatToPlainStringResult1, removeAccessibilityLabel: intl5.formatToPlainString(intl8.t.FxKgb3, obj8), onPress: tmp14, onRemove: callback1, children: tmp11Result };
  const ImageCarouselTile = tmp2(11912).ImageCarouselTile;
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
      WarningIcon = tmp2(8273).WarningIcon;
      tmp11Result = tmp11(metroImportAll, obj11);
    }
  }
  return authStore2(ImageCarouselTile, obj2);
}
({ ActivityIndicator: metroRequire, Pressable: metroImportDefault, StyleSheet, View: metroImportAll } = react_native);
const IMAGE_CAROUSEL_TILE_CLOSE_BUTTON_PADDING = ImageCarouselConstants.IMAGE_CAROUSEL_TILE_CLOSE_BUTTON_PADDING;
({ jsx: closure_12, jsxs: map1 } = Fragment);
const PX_8 = nativeDefault.space.PX_8;
let createStyles = createStyles_mod;
let obj = { pill: obj2 };
obj2 = { backgroundColor: nativeDefault.colors.MENTION_BACKGROUND, color: nativeDefault.colors.MENTION_FOREGROUND, borderRadius: nativeDefault.radii.xs };
let closure_15 = createStyles.createStyles(obj);
createStyles = createStyles_mod;
let obj3 = { container: obj4, containerFlushTop: { paddingTop: 0 }, box: obj5, boxFocused: obj6, replyBar: obj7, replyTarget: obj8, replyPreview: { flex: 1 }, boxContentsStacked: obj9, actionsRow: obj10, actionsAccessory: { flex: 1, flexDirection: "row" }, boxContents: obj11, input: obj12, inputStacked: obj13, draftCarousel: { marginTop: -IMAGE_CAROUSEL_TILE_CLOSE_BUTTON_PADDING, marginBottom: 0 }, draftOverlay: obj14, trailingButton: size, trailingSlot: { alignItems: "center", justifyContent: "center" }, sendButton: obj15, promptSendButton: size1, sendButtonActive: obj16, sendIconActive: obj17, promptSendIcon: size2, sendingButton: obj18 };
obj4 = { paddingHorizontal: nativeDefault.modules.mobile.CHAT_INPUT_CONTAINER_HORIZONTAL_PADDING, paddingTop: nativeDefault.space.PX_4, paddingBottom: nativeDefault.space.PX_8, gap: nativeDefault.space.PX_8 };
createStyles = createStyles.createStyles;
obj5 = { backgroundColor: nativeDefault.colors.MOBILE_CHATINPUT_BACKGROUND_DEFAULT, borderWidth: nativeDefault.modules.mobile.CHAT_INPUT_FLOATING_ACCESSORY_BORDER_WIDTH, borderColor: nativeDefault.colors.MOBILE_CHATINPUT_BORDER_DEFAULT, borderRadius: nativeDefault.modules.mobile.CHAT_INPUT_FLOATING_BORDER_RADIUS, overflow: "hidden" };
obj6 = { backgroundColor: nativeDefault.colors.MOBILE_CHATINPUT_BACKGROUND_ACTIVE, borderColor: nativeDefault.colors.MOBILE_CHATINPUT_BORDER_ACTIVE };
obj7 = { flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: nativeDefault.space.PX_8, paddingHorizontal: nativeDefault.space.PX_12, paddingVertical: nativeDefault.space.PX_8, borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: nativeDefault.colors.BORDER_SUBTLE };
obj8 = { flex: 1, flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_4 };
obj9 = { paddingHorizontal: nativeDefault.modules.mobile.CHAT_INPUT_FLOATING_CONTENT_PADDING_HORIZONTAL, paddingVertical: nativeDefault.modules.mobile.CHAT_INPUT_FLOATING_CONTENT_PADDING_VERTICAL, gap: nativeDefault.space.PX_4 };
obj10 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.modules.mobile.CHAT_INPUT_FLOATING_CONTENT_GAP };
obj11 = { flexDirection: "row", alignItems: "flex-end", paddingHorizontal: nativeDefault.modules.mobile.CHAT_INPUT_FLOATING_CONTENT_PADDING_HORIZONTAL, paddingVertical: nativeDefault.modules.mobile.CHAT_INPUT_FLOATING_CONTENT_PADDING_VERTICAL, gap: nativeDefault.modules.mobile.CHAT_INPUT_FLOATING_CONTENT_GAP };
obj12 = { flex: 1, paddingHorizontal: nativeDefault.space.PX_4 };
obj13 = { paddingHorizontal: nativeDefault.space.PX_4 };
obj14 = { alignItems: "center", justifyContent: "center", backgroundColor: nativeDefault.colors.BACKGROUND_SCRIM_LIGHTBOX };
let merged = Object.assign(StyleSheet.absoluteFillObject);
size = { width: nativeDefault.modules.mobile.CHAT_INPUT_SEND_BUTTON_WIDTH, height: nativeDefault.modules.mobile.CHAT_INPUT_SEND_BUTTON_HEIGHT };
obj15 = { borderRadius: nativeDefault.radii.round };
size1 = { width: nativeDefault.space.PX_32, height: nativeDefault.space.PX_32, backgroundColor: nativeDefault.colors.BACKGROUND_MOD_NORMAL };
obj16 = { backgroundColor: nativeDefault.colors.CHAT_INPUT_SEND_BUTTON_ACTIVE_BACKGROUND };
obj17 = { tintColor: nativeDefault.colors.CHAT_INPUT_SEND_BUTTON_ICON_ACTIVE_TINT };
size2 = { width: nativeDefault.space.PX_20, height: nativeDefault.space.PX_20, tintColor: nativeDefault.colors.ICON_OVERLAY_LIGHT };
obj18 = { alignItems: "center", justifyContent: "center", borderRadius: nativeDefault.radii.round, backgroundColor: nativeDefault.colors.CHAT_INPUT_SEND_BUTTON_ACTIVE_BACKGROUND };
let closure_16 = createStyles(obj3);
let c19 = 1;
size = size_mod;
let result = size.fileFinishedImporting("modules/conjure/chat/native/ConjureNativeComposer.tsx");

export default function ConjureNativeComposer(projectId) {
  let CircleXIcon;
  let _undefined;
  let _undefined2;
  let _undefined3;
  let aiPaused;
  let boxFocused;
  let c31;
  let c32;
  let callback14Result;
  let canSend;
  let children;
  let intl2;
  let intl5;
  let intl6;
  let intl7;
  let items35;
  let items38;
  let items40;
  let items41;
  let items42;
  let items44;
  let num2;
  let obj17;
  let obj19;
  let obj22;
  let obj4;
  let obj6;
  let obj7;
  let onJumpToReplying;
  let placeholder;
  let queued;
  let sending;
  let stackedAccessory;
  let stringResult;
  let tmp107;
  let tmp17;
  let tmp28;
  let tmp39Result3;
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
  closure_15 = undefined;
  closure_16 = undefined;
  let str;
  let closure_18;
  let closure_19;
  let callback;
  let pill;
  let callback1;
  let closure_24;
  let c25;
  let ref1;
  let conjureAttachmentDraftList;
  let first1;
  let closure_29;
  let memo;
  c31 = undefined;
  c32 = undefined;
  let callback2;
  let ref2;
  let first2;
  let closure_36;
  let conjureStoredAttachments;
  let memo1;
  let closure_39;
  let closure_40;
  let start;
  let closure_42;
  let callback6;
  let onRemove;
  let memo3;
  let onOpen;
  let callback7;
  let callback9;
  let callback10;
  let closure_50;
  let sendable;
  let callback11;
  let callback12;
  let stateFromStores1;
  let callback13;
  let token4;
  let callback14;
  let c58;
  let ref = projectId.ref;
  if (canSend) {
    canSend = !aiPaused;
  }
  if (canSend) {
    canSend = !sending;
  }
  let tmp2 = null != onSendFiles;
  closure_15 = tmp2;
  let tmp3 = undefined !== stackedAccessory;
  closure_16 = tmp3;
  let obj = confirmBeforeSend;
  let tmp4 = onCancelReply;
  let num = 1;
  const first = onCancelReply(confirmBeforeSend.useState(() => {
    const obj = conjureComposerPills;
    return obj.decodeConjurePills(ConjureComposerDraftStore.getDraft(projectId));
  }), 1)[0];
  const tmp6 = onCancelReply(confirmBeforeSend.useState(first.text), 2);
  str = tmp6[0];
  closure_18 = tmp6[1];
  let tmp7 = projectId;
  let tmp8 = onSend;
  let obj2 = projectId(onSend[17]);
  const conjureLinkPrefetch = obj2.useConjureLinkPrefetch(str);
  closure_19 = confirmBeforeSend.useRef(first.pills);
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
    setComposerDraft(projectId, obj.encodeConjurePills(current, closure_19.current));
    closure_18(current);
  }, items1);
  let tmp12 = closure_15();
  pill = tmp12;
  let items2 = [tmp12];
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
      const current2 = closure_19.current;
      conjureComposerPills;
      const obj2 = ChatInputParser;
      updateTextBlocks(current, conjurePillNodes(arr, current2, obj2.convertToNativeStyle(pill.pill)), arg1);
    }
  }, items2);
  const tmp14 = "" !== str.trim();
  closure_24 = tmp14;
  const items3 = [tmp14, onDraftHasTextChange];
  const effect1 = confirmBeforeSend.useEffect(() => {
    let tmpResult;
    if (onDraftHasTextChange != null) {
      tmpResult = tmp(closure_24);
    }
    return tmpResult;
  }, items3);
  const tmp16 = onCancelReply(confirmBeforeSend.useState(null), 2);
  [num2, tmp17] = tmp16;
  c25 = tmp17;
  ref1 = confirmBeforeSend.useRef(null);
  const tmp19 = onCancelReply(confirmBeforeSend.useState(projectId), 2);
  if (tmp19[0] !== projectId) {
    tmp19[1](projectId);
    tmp17(null);
  }
  const items4 = [projectId];
  const effect2 = obj.useEffect(() => {
    const obj = conjureComposerPills;
    const decodeConjurePillsResult = obj.decodeConjurePills(ConjureComposerDraftStore.getDraft(projectId));
    closure_19.current = decodeConjurePillsResult.pills;
    closure_18(decodeConjurePillsResult.text);
    const obj2 = ChatInputNativeCommandsDefault;
    obj2.setText(ref1.current, decodeConjurePillsResult.text);
    callback1(decodeConjurePillsResult.text);
  }, items4);
  const items5 = [flag];
  const effect3 = obj.useEffect(() => {
    const tmp = flag;
    if (tmp) {
      const obj = ChatInputNativeCommandsDefault;
      obj.blur(ref1.current);
    }
  }, items5);
  const tmp7Result = tmp7(tmp8[22]);
  conjureAttachmentDraftList = tmp7Result.useConjureAttachmentDraftList(projectId, "chat");
  const tmp4Result = tmp4(obj.useState([]), 2);
  first1 = tmp4Result[0];
  closure_29 = tmp4Result[1];
  const items6 = [tmp2, first1, conjureAttachmentDraftList];
  memo = obj.useMemo(() => {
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
  }, items6);
  [boxFocused, c31] = tmp4(obj.useState(false), 2);
  tmp4(obj.useState(false), 2);
  [tmp28, c32] = tmp4(obj.useState(null), 2);
  tmp4(obj.useState(null), 2);
  callback2 = obj.useCallback(() => {
    const obj = ChatInputNativeCommandsDefault;
    obj.focus(ref1.current);
    const obj2 = ChatInputNativeCommandsDefault;
    obj2.openSystemKeyboard(ref1.current);
  }, []);
  const items7 = [focusRequest, callback2];
  const effect4 = obj.useEffect(() => {
    if (null != focusRequest) {
      callback2();
    }
  }, items7);
  ref2 = obj.useRef(null);
  const effect5 = obj.useEffect(() => () => {
    const current = ref.current;
    let cancelResult;
    if (current != null) {
      cancelResult = current.cancel();
    }
    return cancelResult;
  }, []);
  const tmp7Result13 = tmp7(tmp8[23]);
  const conjureComposerPrefill = tmp7Result13.useConjureComposerPrefill(projectId, !flag, (arg0) => {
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
  const callback3 = obj.useCallback((nativeEvent) => {
    _undefined(nativeEvent.nativeEvent.height);
  }, []);
  const tmp4Result6 = tmp4(obj.useState(null), 2);
  first2 = tmp4Result6[0];
  closure_36 = tmp4Result6[1];
  const items8 = [callback, str, callback1];
  const callback4 = obj.useCallback((nativeEvent) => {
    nativeEvent = nativeEvent.nativeEvent;
    if (nativeEvent.text !== str) {
      callback(nativeEvent.text);
      callback1(nativeEvent.text, nativeEvent.editId);
    }
    let end = null;
    const tmp5 = closure_36;
    if (nativeEvent.start === nativeEvent.end) {
      end = nativeEvent.end;
    }
    tmp5(end);
  }, items8);
  const tmp7Result14 = tmp7(tmp8[25]);
  conjureStoredAttachments = tmp7Result14.useConjureStoredAttachments(projectId);
  const items9 = [str, first2, canSend, flag, tmp2];
  memo1 = obj.useMemo(() => {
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
  }, items9);
  let tmp39 = running;
  let text;
  let tmp40 = running(tmp8[27]);
  if (memo1 != null) {
    text = memo1.text;
  }
  if (text == null) {
    text = null;
  }
  const tmp40Result = tmp40(projectId, text);
  closure_39 = tmp40Result;
  let str2 = null;
  const tmp39Result = tmp39(tmp8[27]);
  if (str.includes("@")) {
    str2 = "";
  }
  const tmp39ResultResult = tmp39Result(projectId, str2, false);
  closure_40 = tmp39ResultResult;
  start = undefined;
  if (memo1 != null) {
    start = memo1.start;
  }
  if (start == null) {
    start = null;
  }
  const items10 = [start, projectId];
  const effect6 = obj.useEffect(() => {
    if (null != start) {
      const obj = conjureStoredAttachments2;
      conjureStoredAttachments = obj.fetchConjureStoredAttachments(projectId);
    }
  }, items10);
  const items11 = [memo1, tmp40Result, conjureStoredAttachments];
  const memo2 = obj.useMemo(() => {
    let items;
    if (null == memo1) {
      items = [];
    } else {
      const obj = conjureMentions;
      items = obj.filterConjureMentionCandidates(closure_39, conjureStoredAttachments, tmp.text);
    }
    return items;
  }, items11);
  const items12 = [memo1, callback, str, callback1, projectId];
  const callback5 = obj.useCallback((kind) => {
    let conjureFilePillIconResult;
    if (null != memo1) {
      let combined;
      let name;
      const current = closure_19.current;
      if ("user" === kind.kind) {
        const _HermesInternal2 = HermesInternal;
        combined = "<@" + kind.user.id + ">";
      } else {
        const _HermesInternal = HermesInternal;
        combined = "<file:" + kind.file.id + ">";
      }
      if ("user" === kind.kind) {
        const obj = projectId(onSend[16]);
        name = obj.conjureUserPillLabel(kind.user.id);
      } else {
        name = kind.file.name;
      }
      const obj2 = projectId(onSend[16]);
      const conjurePillTextResult = obj2.conjurePillText(current, name, combined);
      running = conjurePillTextResult;
      const obj3 = { raw: combined, icon: conjureFilePillIconResult };
      conjureFilePillIconResult = null;
      set = current.set;
      if ("user" !== kind.kind) {
        const obj4 = projectId(onSend[16]);
        conjureFilePillIconResult = obj4.conjureFilePillIcon();
      }
      const result = set(conjurePillTextResult, obj3);
      const _HermesInternal3 = HermesInternal;
      const combined1 = "" + conjurePillTextResult + " ";
      const sum = str.slice(0, tmp.start) + combined1;
      const sum1 = sum + str.slice(tmp.end);
      const sum2 = tmp.start + combined1.length;
      callback(sum1);
      closure_36(sum2);
      const obj5 = running(onSend[20]);
      obj5.setText(ref1.current, sum1);
      const obj6 = running(onSend[20]);
      obj6.setSelectedRange(ref1.current, sum2, 0);
      callback1(sum1);
      let hasItem = "file" === kind.kind;
      if (hasItem) {
        const CONJURE_VIEWABLE_IMAGE_TYPES = projectId(onSend[28]).CONJURE_VIEWABLE_IMAGE_TYPES;
        hasItem = CONJURE_VIEWABLE_IMAGE_TYPES.has(kind.file.content_type);
      }
      if (hasItem) {
        const obj7 = projectId(onSend[29]);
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
  }, items12);
  const tmp7Result15 = tmp7(tmp8[13]);
  const token = tmp7Result15.useToken(tmp39(tmp8[9]).modules.mobile.CHAT_INPUT_ACTION_BUTTON_SIZE);
  const tmp7Result16 = tmp7(tmp8[13]);
  const token1 = tmp7Result16.useToken(tmp39(tmp8[9]).modules.mobile.CHAT_INPUT_SEND_BUTTON_HEIGHT);
  const tmp7Result17 = tmp7(tmp8[13]);
  const token2 = tmp7Result17.useToken(tmp39(tmp8[9]).modules.mobile.CHAT_INPUT_SEND_BUTTON_WIDTH);
  const tmp7Result18 = tmp7(tmp8[13]);
  const token3 = tmp7Result18.useToken(tmp39(tmp8[9]).modules.mobile.CHAT_INPUT_ACTION_BUTTON_MARGIN);
  const items13 = [onSendToOtherProjects];
  const tmp7Result19 = tmp7(tmp8[30]);
  const stateFromStores = tmp7Result19.useStateFromStores(items13, () => onSendToOtherProjects.useReducedMotion);
  const bound = Math.max(0, (token1 - token) / 2);
  const bound1 = Math.min(canSend, Math.max(0, (token - 20) / 2));
  let _Math = Math;
  const _Math2 = Math;
  const minResult = min(120, max(token, num2));
  const _Math3 = Math;
  const min2 = Math.min;
  if (tmp3) {
    num = 2;
  }
  const bound2 = Math.max(min2(120, 20 * num + 2 * bound1), minResult);
  const tmp57 = closure_16();
  closure_42 = tmp57;
  const items14 = [projectId, tmp2, first1.length];
  callback6 = obj.useCallback((arr) => {
    let substr;
    if (0 !== arr.length) {
      let length;
      if (closure_15) {
        let tmp4 = first1;
        length = first1.length;
      } else {
        let tmp = projectId;
        let tmp2 = onSend;
        let obj = projectId(onSend[22]);
        let tmp3 = substr;
        length = obj.getConjureAttachmentDrafts(substr, "chat").length;
      }
      const diff = projectId(onSend[28]).CONJURE_MAX_ATTACHMENTS_PER_MESSAGE - length;
      substr = arr;
      if (arr.length > diff) {
        const intl = projectId(onSend[11]).intl;
        const formatToPlainString = intl.formatToPlainString;
        let obj2 = { count: projectId(onSend[28]).CONJURE_MAX_ATTACHMENTS_PER_MESSAGE };
        const Q0aCVZ = running(onSend[12]).Q0aCVZ;
        _undefined3(formatToPlainString(Q0aCVZ, obj2));
        const _Math = Math;
        substr = arr.slice(0, Math.max(0, diff));
        arr = substr;
      } else {
        _undefined3(null);
      }
      if (closure_15) {
        closure_29((arg0) => {
          const items = [
            ...arg0,
            ...substr.map((file) => {
              let result;
              const obj = { localId: +closure_19, file, errorText: result };
              closure_19 = tmp + 1;
              result = undefined;
              if (null != file.size) {
                const obj2 = substr(closure_1_2[28]);
                const tmp3 = substr;
                const tmp4 = closure_1_2;
                if (!obj2.isConjureAttachmentWithinLimit(file.size, file.contentType)) {
                  const tmp3Result = tmp3(tmp4[22]);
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
            const obj2 = substr(onSend[28]);
            const tmp = substr;
            const tmp2 = onSend;
            if (!obj2.isConjureAttachmentWithinLimit(name.size, name.contentType)) {
              obj3 = { draft: obj4 };
              obj4 = { status: "error", errorText: tmpResult.conjureAttachmentTooLargeText(name.contentType) };
              const merged = Object.assign(obj);
              tmpResult = tmp(tmp2[22]);
            }
            return obj3;
          }
          const obj5 = {
            draft: obj6,
            upload() {
              const obj = projectId(onSend[31]);
              return obj.uploadConjurePickedFile(substr, name);
            }
          };
          obj6 = { status: "uploading" };
          const merged1 = Object.assign(obj);
          obj3 = obj5;
        });
        let obj3 = projectId(onSend[22]);
        let result = obj3.addConjureAttachmentDrafts(substr, "chat", mapped);
      }
    }
  }, items14);
  const items15 = [projectId, tmp2];
  onRemove = obj.useCallback((arg0) => {
    let closure_0 = arg0;
    const tmp = closure_15;
    if (tmp) {
      closure_29((arr) => arr.filter((localId) => localId.localId !== closure_1_0));
    } else {
      const obj = conjureAttachmentDrafts;
      const result = obj.removeConjureAttachmentDraft(projectId, "chat", arg0);
    }
  }, items15);
  const items16 = [memo];
  memo3 = obj.useMemo(() => memo.filter((previewUrl) => {
    let startsWithResult = null != previewUrl.previewUrl && "" !== previewUrl.previewUrl;
    if (startsWithResult) {
      const contentType = previewUrl.contentType;
      startsWithResult = contentType.startsWith("image/");
    }
    return startsWithResult;
  }), items16);
  const items17 = [memo3];
  onOpen = obj.useCallback((arg0) => {
    let closure_0 = arg0;
    const findIndexResult = memo3.findIndex((localId) => localId.localId === closure_0);
    const arr = memo3;
    if (findIndexResult >= 0) {
      const obj = openConjureNativeImages;
      const result = obj.openConjureNativeImageUris(arr.map((previewUrl) => ({ uri: previewUrl.previewUrl, alt: previewUrl.name })), findIndexResult, { shareable: false, disableDownload: true });
    }
  }, items17);
  const items18 = [callback6];
  callback7 = obj.useCallback(replyingTo(function*(arg0, value) {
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
            const obj2 = projectId(onSend[31]);
            onSend = 1;
            const obj5 = { value: obj2.pickConjurePhotos("mixed", projectId(onSend[28]).CONJURE_MAX_ATTACHMENTS_PER_MESSAGE), done: false };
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
  }), items18);
  const items19 = [callback6, canSend];
  const callback8 = obj.useCallback((nativeEvent) => {
    let obj2;
    let type;
    let url;
    ({ url, type } = nativeEvent.nativeEvent);
    const tmp = canSend;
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
  }, items19);
  const useCallback = obj.useCallback;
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
              let obj2 = types(onSend[33]);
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
              closure_1_43(types.map((uri) => {
                let obj2;
                const obj = { uri: uri.uri, name: obj2.pickedName(uri.uri, uri.name), contentType: str, size };
                str = uri.type;
                obj2 = types(closure_1_2[31]);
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
  const items20 = [callback6];
  callback9 = useCallback(function() {
    return closure_0(...arguments);
  }, items20);
  const items21 = [onSendToOtherProjects, callback];
  callback10 = obj.useCallback(() => {
    const current = ref.current;
    if (onSendToOtherProjects != null) {
      const withConjureMentionNames = projectId(onSend[26]).withConjureMentionNames;
      const tmp4 = projectId(onSend[26]);
      let obj = projectId(onSend[16]);
      tmp(withConjureMentionNames(obj.encodeConjurePills(current, closure_19.current)), function() {
        if (ref.current === current) {
          const _Map = Map;
          const self = this;
          const self2 = this;
          closure_19.current = new Map();
          map = new Map();
          callback("");
          const obj = ChatInputNativeCommandsDefault;
          obj.setText(ref1.current, "");
        }
      });
    }
  }, items21);
  const items22 = [callback7, callback9, onSendToOtherProjects, callback10];
  const memo4 = obj.useMemo(() => {
    let intl;
    let intl2;
    let intl3;
    let intl4;
    let items2;
    const obj = { label: intl.string(_modDef4499["51+9lc"]), IconComponent: ImagesIcon.ImagesIcon, action: callback7 };
    intl = intl8.intl;
    let items = [obj, , ];
    const obj2 = {
      label: intl2.string(_modDef4499["10ljr2"]),
      IconComponent: MusicIcon.MusicIcon,
      action() {
        const items = [projectId(onSend[36]).types.audio];
        return callback9(items);
      }
    };
    intl2 = intl8.intl;
    items[1] = obj2;
    const obj3 = {
      label: intl3.string(_modDef4499.aotDee),
      IconComponent: FileUpIcon.FileUpIcon,
      action() {
        return callback9();
      }
    };
    intl3 = intl8.intl;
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
  }, items22);
  const everyResult = memo.every((status) => "ready" === status.status);
  let tmp66 = "" !== str.trim();
  if (!tmp66) {
    tmp66 = !tmp2 && memo.length > 0;
  }
  closure_50 = tmp66;
  sendable = tmp68;
  const items23 = [callback];
  callback11 = obj.useCallback(() => {
    closure_19.current = new Map();
    new Map();
    callback("");
    const obj = ChatInputNativeCommandsDefault;
    obj.setText(ref1.current, "");
    _undefined3(null);
    _undefined(null);
  }, items23);
  const items24 = [callback2, callback];
  const imperativeHandle = obj.useImperativeHandle(ref, () => {
    let obj = {
      focus: callback2,
      blur() {
        const obj = running(onSend[20]);
        return obj.blur(ref.current);
      },
      replaceText(arg0) {
        closure_1_19.current = new Map();
        new Map();
        callback(arg0);
        const obj = running(onSend[20]);
        obj.setText(ref.current, arg0);
        callback2();
      }
    };
    return obj;
  }, items24);
  const items25 = [onSend, replyingTo, onCancelReply, confirmBeforeSend, onSendFiles, first1, projectId, canSend && tmp66 && everyResult, str, tmp39ResultResult, callback11];
  callback12 = obj.useCallback(() => {
    function commitSend() {
      return obj(...arguments);
    }
    let obj = function _commitSend() {
      obj = _asyncToGenerator(async (arg0, value) => {
        if (c2 === 2) {
          c2 = 3;
          throw new TypeError("Generator functions may not be called on executing generators");
        } else if (tmp2 === 3) {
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
                const obj3 = { value, done: true };
                return obj3;
              } else {
                let closure_0 = tmp3;
                const resolveConjureTypedMentions = commitSend(onSend[26]).resolveConjureTypedMentions;
                const tmp24 = commitSend(onSend[26]);
                const obj6 = commitSend(onSend[16]);
                const conjureTypedMentions = resolveConjureTypedMentions(obj6.encodeConjurePills(closure_1_17, ref.current), closure_1_40);
                const tmp22 = commitSend;
                const tmp23 = onSend;
                if (null == closure_1_10) {
                  const tmp22Result = tmp22(tmp23[22]);
                  const result = tmp22Result.takeConjureAttachmentRefs(closure_0, "chat");
                  let id;
                  if (id != null) {
                    id = id.id;
                  }
                  if (c2 != null) {
                    let tmp13;
                    if (result.length > 0) {
                      tmp13 = result;
                    }
                    tmp12(conjureTypedMentions, tmp13, id);
                  }
                  if (null != id) {
                    if (closure_1_4 != null) {
                      closure_1_4();
                    }
                  }
                  closure_1_52();
                } else {
                  c1 = 1;
                  c2 = 1;
                  const obj4 = { value: tmp29(conjureTypedMentions, closure_1_28.map((file) => file.file)), done: false };
                  return obj4;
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
              closure_1_29([]);
              closure_1_52();
            }
            c2 = 3;
            return { value: "JSON", done: null };
          } catch (tmp18) {
            c2 = 3;
            throw tmp18;
          }
        }
      });
      return obj(...arguments);
    };
    const tmp = closure_51;
    if (tmp) {
      const tmp3 = null;
      if (null == confirmBeforeSend) {
        commitSend();
      } else {
        tmp2(() => {
          commitSend();
        });
      }
    }
  }, items25);
  const items26 = [onSendFiles];
  const items27 = [projectId];
  const tmp7Result20 = tmp7(tmp8[30]);
  stateFromStores1 = tmp7Result20.useStateFromStores(items26, () => null != ConjureModelSettingsStore.getModelSettings(projectId), items27);
  const items28 = [projectId];
  callback13 = obj.useCallback(() => {
    let obj2;
    const tmp = ActionSheetActionCreators;
    const showActionSheet = tmp.showActionSheet;
    const obj = { content: authStore2(ConjureModelSettingsSheetDefault, obj2), key: ConjureModelSettingsSheet.CONJURE_MODEL_SETTINGS_SHEET_KEY };
    obj2 = { projectId };
    showActionSheet(obj);
  }, items28);
  const tmp7Result21 = tmp7(tmp8[13]);
  token4 = tmp7Result21.useToken(tmp39(tmp8[9]).colors.ICON_MUTED);
  const items29 = [sending, tmp66, running, stateFromStores1, canSend && tmp66 && everyResult];
  const memo5 = obj.useMemo(() => {
    str = "sending";
    if (!sending) {
      let str2 = "send";
      let str3 = "send";
      if (!closure_50) {
        let str4 = "stop";
        if (!running) {
          const tmp3 = stateFromStores1;
          if (tmp3) {
            str2 = "models";
          }
          str4 = str2;
        }
        str3 = str4;
      }
      str = str3;
    }
    const items = [];
    const obj = { key: str, sendable };
    items[0] = obj;
    return items;
  }, items29);
  const items30 = [tmp57, tmp3, token4, canSend, onInterrupt, callback13, callback12];
  callback14 = obj.useCallback((key) => {
    let intl;
    let intl2;
    let intl3;
    let obj3;
    let tmp39;
    let tmp40;
    let tmp41Result;
    if ("sending" === key.key) {
      let tintColor;
      const items = [, , ];
      ({ trailingButton: arr[0], sendingButton: arr[1] } = closure_42);
      let promptSendButton2 = closure_16;
      const tmp35 = authStore2;
      const tmp36 = metroImportAll;
      if (closure_16) {
        promptSendButton2 = tmp37.promptSendButton;
      }
      items[2] = promptSendButton2;
      const obj2 = { style: items, accessibilityState: { busy: true }, children: tmp39(tmp40, obj3) };
      tmp39 = authStore2;
      tmp40 = metroRequire;
      if (closure_16) {
        tintColor = token4;
      } else {
        tintColor = tmp37.sendIconActive.tintColor;
      }
      obj3 = { size: "small", color: tintColor };
      tmp41Result = tmp35(tmp36, obj2);
    } else if ("stop" === key.key) {
      const obj4 = { style: closure_42.trailingButton, IconComponent: StopIcon.StopIcon, onPress: onInterrupt, disabled: null == onInterrupt, accessibilityLabel: intl3.string(_modDef4499.wiguT0) };
      const tmp25 = ChatInputActionButtonDefault;
      intl3 = intl8.intl;
      tmp41Result = authStore2(tmp25, obj4);
    } else if ("models" === key.key) {
      const obj5 = { style: closure_42.trailingButton, IconComponent: FiltersHorizontalIcon.FiltersHorizontalIcon, onPress: callback13, disabled: !canSend, accessibilityLabel: intl2.string(_modDef4499["3E7Yc0"]) };
      const tmp12 = ChatInputActionButtonDefault;
      intl2 = intl8.intl;
      tmp41Result = authStore2(tmp12, obj5);
    } else {
      const items1 = [, , ];
      ({ trailingButton: arr2[0], sendButton: arr2[1] } = closure_42);
      let promptSendButton = closure_16;
      const tmp41 = authStore2;
      const tmp44 = ChatInputActionButtonDefault;
      if (closure_16) {
        promptSendButton = tmp45.promptSendButton;
      }
      items1[2] = promptSendButton;
      const obj = { active: true, style: items1, activeStyle: closure_42.sendButtonActive, activeIconStyle: closure_16 ? closure_42.promptSendIcon : closure_42.sendIconActive, IconComponent: ArrowLargeUpIcon.ArrowLargeUpIcon, accessibilityLabel: intl.string(intl8.t.geKm7t), onPress: callback12, disabled: !key.sendable };
      intl = intl8.intl;
      tmp41Result = tmp41(tmp44, obj);
    }
    return tmp41Result;
  }, items30);
  const items31 = [callback14];
  const items32 = [onFocusChange];
  const callback15 = obj.useCallback((arg0, arg1, state, cleanup) => {
    const obj = { state, cleanup, withBounce: true, children: callback14(arg1) };
    const tmp = ChatInputActionButtonTransitionItemDefault;
    return authStore2(tmp, obj, arg0);
  }, items31);
  const items33 = [onFocusChange];
  const callback16 = obj.useCallback(() => {
    _undefined2(true);
    if (onFocusChange != null) {
      onFocusChange(true);
    }
  }, items32);
  let tmp80 = null != tmp28;
  const callback17 = obj.useCallback(() => {
    _undefined2(false);
    if (onFocusChange != null) {
      onFocusChange(false);
    }
  }, items33);
  if (!tmp80) {
    tmp80 = memo.length > 0;
  }
  if (!tmp80) {
    tmp80 = memo2.length > 0;
  }
  let num3 = 0;
  if (!tmp3) {
    num3 = bound;
  }
  let obj3 = { style: { paddingBottom: num3 }, children: focusRequest(tmp7(tmp8[46]).ContextMenu, obj4) };
  obj4 = {
    items: memo4,
    align: "above",
    children(arg0) {
      let accessibilityActions;
      let intl;
      let onAccessibilityAction;
      let onPress;
      ({ ref, onPress, accessibilityActions, onAccessibilityAction } = arg0);
      const obj = { ref, IconComponent: PlusLargeIcon.PlusLargeIcon, onPress, disabled: !canSend, accessibilityLabel: intl.string(_modDef4499.hFS71Z), accessibilityActions, onAccessibilityAction };
      const tmp = ChatInputActionButtonDefault;
      intl = intl8.intl;
      return authStore2(tmp, obj);
    }
  };
  const tmp81Result = focusRequest(flag, obj3);
  const items34 = [tmp3 ? tmp57.inputStacked : tmp57.input, ];
  let num4 = 0;
  if (!tmp3) {
    num4 = bound;
  }
  let obj5 = { style: items34, onPress: callback2, disabled: minResult >= bound2, accessible: false, children: focusRequest(flag, obj6) };
  items34[1] = { marginBottom: num4, height: bound2 };
  obj6 = { style: { height: minResult }, children: focusRequest(tmp39Result3, obj7) };
  obj7 = { ref: ref1, editable: canSend, shouldShowCursor: true, maxHeight: 120, verticalInset: bound1, placeholder, accessibilityLabel: intl2.string(tmp39(tmp8[12]).ldNl9x), onBeginFocus: callback16, onEndBlur: callback17, onChangeContentSize: callback3, onSelectionOrTextChange: callback4, onPasteImage: callback8 };
  tmp39Result3 = tmp39(tmp8[48]);
  if (placeholder == null) {
    let zZ9NgM;
    let intl = tmp7(tmp8[11]).intl;
    const string = intl.string;
    const tmp39Result4 = tmp39(tmp8[12]);
    if (aiPaused) {
      zZ9NgM = tmp39Result4.Z0hyNL;
    } else if (canSend) {
      zZ9NgM = running ? tmp39Result4["0BJa/0"] : tmp39Result4.TEeU7z;
    } else {
      zZ9NgM = tmp39Result4.zZ9NgM;
    }
    placeholder = string(zZ9NgM);
  }
  intl2 = tmp7(tmp8[11]).intl;
  const tmp81Result7 = focusRequest(onDraftHasTextChange, obj5);
  const obj8 = { style: items35, children: callback14Result };
  items35 = [tmp57.trailingSlot, { width: token2 + 2 * token3, height: token1 }];
  if (stateFromStores) {
    callback14Result = callback14(memo5[0]);
  } else {
    const obj9 = { items: memo5, renderItem: callback15, getItemKey: str };
    callback14Result = tmp81(tmp7(tmp8[49]).TransitionGroup, obj9);
  }
  const tmp81Result8 = focusRequest(flag, obj8);
  let role;
  const useMessageAuthorUser = tmp7(tmp8[50]).useMessageAuthorUser;
  tmp7(tmp8[50]);
  if (replyingTo != null) {
    role = replyingTo.role;
  }
  let userId;
  if ("user" === role) {
    userId = replyingTo.userId;
  }
  const messageAuthorUser = useMessageAuthorUser(userId);
  const tmp7Result23 = tmp7(tmp8[51]);
  let name = tmp7Result23.useName(messageAuthorUser);
  let role1;
  if (replyingTo != null) {
    role1 = replyingTo.role;
  }
  if ("assistant" === role1) {
    let intl4 = tmp7(tmp8[11]).intl;
    stringResult = intl4.string(tmp39(tmp8[12]).uk6jhJ);
  } else {
    stringResult = name;
    if (name == null) {
      let intl3 = tmp7(tmp8[11]).intl;
      stringResult = intl3.string(tmp7(tmp8[11]).t.KD6OJJ);
    }
  }
  c58 = stringResult;
  const items36 = [replyingTo];
  const memo6 = obj.useMemo(() => {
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
    let str4 = " ";
    const str5 = body.replace(/\s+/g, " ");
    str3 = str5.trim();
  }
  let str6 = "";
  if (null != replyingTo) {
    let str7;
    if ("" !== str3) {
      const tmp7Result24 = tmp7(tmp8[26]);
      str7 = tmp7Result24.withConjureMentionNames(str3);
    } else {
      str7 = replyingTo.previewFallback;
      if (str7 == null) {
        str7 = "";
      }
    }
    str6 = str7;
  }
  const items37 = [tmp57.container, ];
  const obj10 = { style: items37, children: items38 };
  const tmp101 = tmp3 && !tmp80 && tmp57.containerFlushTop;
  items37[1] = tmp101;
  items38 = [focusRequest(tmp39(tmp8[53]), { projectId, suggestions: memo2, onSelect: callback5 }), , , , ];
  let tmp81Result9 = null;
  if (null != tmp28) {
    const obj11 = { variant: "body-xs/normal", color: "text-feedback-critical", children: tmp28 };
    tmp81Result9 = tmp81(tmp7(tmp8[54]).Text, obj11);
  }
  items38[1] = tmp81Result9;
  items38[2] = memo.map((errorText) => {
    let intl;
    let obj3;
    let tmp = null;
    if (null != errorText.errorText) {
      const obj = { variant: "body-xs/normal", color: "text-feedback-critical", lineClamp: 2, children: intl.formatToPlainString(running(onSend[12]).U2WbGx, obj3) };
      const Text = projectId(onSend[54]).Text;
      intl = projectId(onSend[11]).intl;
      obj3 = { name: null, error: null };
      ({ name: obj2.name, errorText: obj2.error } = errorText);
      tmp = focusRequest(Text, obj, errorText.localId);
    }
    return tmp;
  });
  let tmp81Result10 = null;
  if (memo.length > 0) {
    const obj12 = {
      visible: true,
      style: tmp57.draftCarousel,
      children: memo.map((draft) => {
          const obj = { draft, onOpen, onRemove };
          return authStore2(ConjureNativeDraftTile, obj, draft.localId);
        })
    };
    const ImageCarouselRow = tmp7(tmp8[14]).ImageCarouselRow;
    tmp81Result10 = tmp81(ImageCarouselRow, obj12);
  }
  items38[3] = tmp81Result10;
  const items39 = [tmp57.box, ];
  if (boxFocused) {
    boxFocused = tmp57.boxFocused;
  }
  const obj13 = { style: items39, children: items40 };
  items39[1] = boxFocused;
  let tmp81Result11 = null;
  if (queued.length > 0) {
    const obj14 = { projectId, queued };
    tmp81Result11 = tmp81(tmp39(tmp8[55]), obj14);
  }
  items40 = [tmp81Result11, , ];
  let tmp100Result = null;
  if (null != replyingTo) {
    tmp100Result = null;
    if (null != onCancelReply) {
      const obj15 = { style: tmp57.replyBar, children: items42 };
      const obj16 = { style: tmp57.replyTarget, onPress: onJumpToReplying, accessibilityRole: "button", accessibilityLabel: intl5.formatToPlainString(tmp7(tmp8[11]).t.EpJL4E, obj17), children: items41 };
      intl5 = tmp7(tmp8[11]).intl;
      obj17 = { username: stringResult };
      const obj18 = { variant: "body-sm/normal", color: "text-default", lineClamp: 1, children: intl6.format(tmp7(tmp8[11]).t["8E4GxS"], obj19) };
      let Text = tmp7(tmp8[54]).Text;
      intl6 = tmp7(tmp8[11]).intl;
      obj19 = {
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
      items41 = [focusRequest(Text, obj18), ];
      let tmp81Result12 = null;
      if ("" !== str6) {
        let _HermesInternal = HermesInternal;
        const obj20 = { variant: "body-sm/normal", color: "text-muted", lineClamp: 1, style: tmp57.replyPreview, children: "\u00B7 " + str6 };
        const Text2 = tmp7(tmp8[54]).Text;
        tmp81Result12 = tmp81(Text2, obj20);
      }
      items41[1] = tmp81Result12;
      items42 = [onFocusChange(onDraftHasTextChange, obj16), ];
      const obj21 = { hitSlop: 8, onPress: onCancelReply, accessibilityRole: "button", accessibilityLabel: intl7.string(tmp7(tmp8[11]).t.jSnJGT), children: focusRequest(CircleXIcon, obj22) };
      intl7 = tmp7(tmp8[11]).intl;
      obj22 = { size: "xs", color: tmp39(tmp8[9]).colors.ICON_MUTED };
      CircleXIcon = tmp7(tmp8[56]).CircleXIcon;
      items42[1] = focusRequest(onDraftHasTextChange, obj21);
      tmp100Result = tmp100(tmp82, obj15);
    }
  }
  items40[1] = tmp100Result;
  const obj23 = { style: null, children: null };
  if (tmp3) {
    obj23.style = tmp57.boxContentsStacked;
    const items43 = [tmp81Result7, ];
    const obj24 = { style: tmp57.actionsRow, children: items44 };
    items44 = [tmp81Result, , ];
    const obj25 = { style: tmp57.actionsAccessory, children: stackedAccessory };
    items44[1] = focusRequest(flag, obj25);
    items44[2] = tmp81Result8;
    items43[1] = onFocusChange(flag, obj24);
    obj23.children = items43;
    tmp107 = obj23;
  } else {
    obj23.style = tmp57.boxContents;
    const items45 = [tmp81Result, tmp81Result7, tmp81Result8];
    obj23.children = items45;
    tmp107 = obj23;
  }
  items40[2] = onFocusChange(flag, tmp107);
  items38[4] = onFocusChange(flag, obj13);
  return onFocusChange(flag, obj10);
};
