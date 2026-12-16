// Module ID: 19619
// Function ID: 19620
// Name: ConjureNativeComposer
// Dependencies: [5, 32, 19, 17, 5311, 7944, 19424, 11566, 21, 575, 5310, 1114, 4451, 5822, 11565, 8176, 19620, 15303, 19621, 1382, 13145, 12593, 19422, 19320, 7478, 19240, 19384, 19622, 19244, 19242, 504, 19582, 11103, 13644, 10722, 11104, 12586, 11707, 5740, 19329, 13364, 19402, 17193, 11906, 13371, 10131, 10153, 13378, 5370, 19623, 5831, 2]
// Exports: default

// Module 19619 (ConjureNativeComposer)
import nativeDefault from "native" /* 575 */;
import intl5 from "intl" /* 1114 */;
import PlatformUtils from "PlatformUtils" /* 1382 */;
import _modDef4451 from "module_4451" /* 4451 */;
import ActionSheetActionCreators from "ActionSheetActionCreators" /* 5740 */;
import useToken from "useToken" /* 5822 */;
import PlusLargeIcon from "PlusLargeIcon" /* 10153 */;
import MusicIcon from "MusicIcon" /* 10722 */;
import ImageCarousel from "ImageCarousel" /* 11565 */;
import ImageCarouselConstants from "ImageCarouselConstants" /* 11566 */;
import ChatArrowRightIcon from "ChatArrowRightIcon" /* 11707 */;
import ArrowLargeUpIcon from "ArrowLargeUpIcon" /* 11906 */;
import FileUpIcon from "FileUpIcon" /* 12586 */;
import ChatInputParser from "ChatInputParser" /* 12593 */;
import ChatInputNativeCommandsDefault from "ChatInputNativeCommands" /* 13145 */;
import ChatInputActionButtonDefault from "ChatInputActionButton" /* 13364 */;
import ChatInputActionButtonTransitionItemDefault from "ChatInputActionButtonTransitionItem" /* 13371 */;
import ImagesIcon from "ImagesIcon" /* 13644 */;
import FiltersHorizontalIcon from "FiltersHorizontalIcon" /* 17193 */;
import conjureStoredAttachments2 from "conjureStoredAttachments" /* 19240 */;
import conjureComposerPrefill2 from "conjureComposerPrefill" /* 19320 */;
import ConjureModelSettingsSheet from "ConjureModelSettingsSheet" /* 19329 */;
import conjureMentions from "conjureMentions" /* 19384 */;
import StopIcon from "StopIcon" /* 19402 */;
import conjureAttachmentDrafts from "conjureAttachmentDrafts" /* 19422 */;
import conjurePickedFiles from "conjurePickedFiles" /* 19582 */;
import conjureComposerPills from "conjureComposerPills" /* 19620 */;
import ConjureChatActionCreators from "ConjureChatActionCreators" /* 19621 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import AccessibilityStore from "AccessibilityStore" /* 5311 */;
import ConjureModelSettingsStore from "ConjureModelSettingsStore" /* 7944 */;
import ConjureComposerDraftStore from "ConjureComposerDraftStore" /* 19424 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5310 */;
import size_mod from "module_2" /* 2 */;

const ConjureModelSettingsSheetDefault = ConjureModelSettingsSheet;
let arr, c1, closure_1, closure_19, closure_2, getItemKey, map, nativeEvent, set, types;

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
const RunAfterInteractionsUtils = tmp(7478);
function trailingItemKey(key) {
  return key.key;
}
function ConjureNativeDraftTile(draft) {
  let WarningIcon;
  let contentType;
  let contentType2;
  let formatToPlainStringResult;
  let intl4;
  let obj10;
  let obj20;
  let obj8;
  let str;
  let tmp7Result;
  draft = draft.draft;
  const onRemove = draft.onRemove;
  const tmp = closure_16();
  const items = [onRemove, draft.localId];
  const obj = useToken;
  const token = obj.useToken(nativeDefault.colors.TEXT_OVERLAY_LIGHT);
  const callback = react.useCallback(() => onRemove(draft.localId), items);
  const obj3 = { itemKey: String(draft.localId), uri: str, fileName: null, isImage: contentType.startsWith("image/"), isVideo: contentType2.startsWith("video/"), accessibilityLabel: formatToPlainStringResult, removeAccessibilityLabel: intl4.formatToPlainString(intl5.t.FxKgb3, obj8), onRemove: callback, children: tmp7Result };
  const ImageCarouselTile = ImageCarousel.ImageCarouselTile;
  str = draft.previewUrl;
  if (str == null) {
    str = "";
  }
  ({ name: obj2.fileName, contentType } = draft);
  contentType2 = draft.contentType;
  if ("uploading" === draft.status) {
    const intl3 = tmp2(1114).intl;
    const obj5 = { name: draft.name };
    formatToPlainStringResult = intl3.formatToPlainString(tmp4(4451).MWTYwv, obj5);
  } else if (null != draft.errorText) {
    const intl2 = tmp2(1114).intl;
    const obj6 = { name: null, error: null };
    ({ name: obj4.name, errorText: obj4.error } = draft);
    formatToPlainStringResult = intl2.formatToPlainString(tmp4(4451).U2WbGx, obj6);
  } else {
    const intl = tmp2(1114).intl;
    const obj7 = { name: draft.name };
    formatToPlainStringResult = intl.formatToPlainString(tmp2(1114).t.MJHFt9, obj7);
  }
  intl4 = tmp2(1114).intl;
  obj8 = { name: draft.name };
  if ("uploading" === draft.status) {
    const obj9 = { style: tmp.draftOverlay, children: authStore2(metroRequire, obj10) };
    obj10 = { size: "small", color: token };
    tmp7Result = tmp7(metroImportAll, obj9);
  } else {
    tmp7Result = null;
    if ("error" === draft.status) {
      const obj19 = { style: tmp.draftOverlay, children: authStore2(WarningIcon, obj20) };
      obj20 = { size: "sm", color: nativeDefault.colors.ICON_FEEDBACK_CRITICAL };
      WarningIcon = tmp2(8176).WarningIcon;
      tmp7Result = tmp7(metroImportAll, obj19);
    }
  }
  return authStore2(ImageCarouselTile, obj3);
}
({ ActivityIndicator: metroRequire, Pressable: metroImportDefault, View: metroImportAll, StyleSheet } = react_native);
const IMAGE_CAROUSEL_TILE_CLOSE_BUTTON_PADDING = ImageCarouselConstants.IMAGE_CAROUSEL_TILE_CLOSE_BUTTON_PADDING;
({ jsx: closure_12, jsxs: map1 } = Fragment);
const PX_8 = nativeDefault.space.PX_8;
let createStyles = createStyles_mod;
let obj = { pill: obj2 };
obj2 = { backgroundColor: nativeDefault.colors.MENTION_BACKGROUND, color: nativeDefault.colors.MENTION_FOREGROUND, borderRadius: nativeDefault.radii.xs };
let closure_15 = createStyles.createStyles(obj);
createStyles = createStyles_mod;
let obj3 = { container: obj4, containerFlushTop: { paddingTop: 0 }, box: obj5, boxFocused: obj6, boxContentsStacked: obj7, actionsRow: obj8, actionsAccessory: { flex: 1, flexDirection: "row" }, boxContents: obj9, input: obj10, inputStacked: obj11, draftCarousel: { marginTop: -IMAGE_CAROUSEL_TILE_CLOSE_BUTTON_PADDING, marginBottom: 0 }, draftOverlay: obj12, trailingButton: size, trailingSlot: { alignItems: "center", justifyContent: "center" }, sendButton: obj13, promptSendButton: size1, sendButtonActive: obj14, sendIconActive: obj15, promptSendIcon: size2, sendingButton: obj16 };
obj4 = { paddingHorizontal: nativeDefault.modules.mobile.CHAT_INPUT_CONTAINER_HORIZONTAL_PADDING, paddingTop: nativeDefault.space.PX_4, paddingBottom: nativeDefault.space.PX_8, gap: nativeDefault.space.PX_8 };
createStyles = createStyles.createStyles;
obj5 = { backgroundColor: nativeDefault.colors.MOBILE_CHATINPUT_BACKGROUND_DEFAULT, borderWidth: nativeDefault.modules.mobile.CHAT_INPUT_FLOATING_ACCESSORY_BORDER_WIDTH, borderColor: nativeDefault.colors.MOBILE_CHATINPUT_BORDER_DEFAULT, borderRadius: nativeDefault.modules.mobile.CHAT_INPUT_FLOATING_BORDER_RADIUS, overflow: "hidden" };
obj6 = { backgroundColor: nativeDefault.colors.MOBILE_CHATINPUT_BACKGROUND_ACTIVE, borderColor: nativeDefault.colors.MOBILE_CHATINPUT_BORDER_ACTIVE };
obj7 = { paddingHorizontal: nativeDefault.modules.mobile.CHAT_INPUT_FLOATING_CONTENT_PADDING_HORIZONTAL, paddingVertical: nativeDefault.modules.mobile.CHAT_INPUT_FLOATING_CONTENT_PADDING_VERTICAL, gap: nativeDefault.space.PX_4 };
obj8 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.modules.mobile.CHAT_INPUT_FLOATING_CONTENT_GAP };
obj9 = { flexDirection: "row", alignItems: "flex-end", paddingHorizontal: nativeDefault.modules.mobile.CHAT_INPUT_FLOATING_CONTENT_PADDING_HORIZONTAL, paddingVertical: nativeDefault.modules.mobile.CHAT_INPUT_FLOATING_CONTENT_PADDING_VERTICAL, gap: nativeDefault.modules.mobile.CHAT_INPUT_FLOATING_CONTENT_GAP };
obj10 = { flex: 1, paddingHorizontal: nativeDefault.space.PX_4 };
obj11 = { paddingHorizontal: nativeDefault.space.PX_4 };
obj12 = { alignItems: "center", justifyContent: "center", backgroundColor: nativeDefault.colors.BACKGROUND_SCRIM_LIGHTBOX };
let merged = Object.assign(StyleSheet.absoluteFillObject);
size = { width: nativeDefault.modules.mobile.CHAT_INPUT_SEND_BUTTON_WIDTH, height: nativeDefault.modules.mobile.CHAT_INPUT_SEND_BUTTON_HEIGHT };
obj13 = { borderRadius: nativeDefault.radii.round };
size1 = { width: nativeDefault.space.PX_32, height: nativeDefault.space.PX_32, backgroundColor: nativeDefault.colors.BACKGROUND_MOD_NORMAL };
obj14 = { backgroundColor: nativeDefault.colors.CHAT_INPUT_SEND_BUTTON_ACTIVE_BACKGROUND };
obj15 = { tintColor: nativeDefault.colors.CHAT_INPUT_SEND_BUTTON_ICON_ACTIVE_TINT };
size2 = { width: nativeDefault.space.PX_20, height: nativeDefault.space.PX_20, tintColor: nativeDefault.colors.ICON_OVERLAY_LIGHT };
obj16 = { alignItems: "center", justifyContent: "center", borderRadius: nativeDefault.radii.round, backgroundColor: nativeDefault.colors.CHAT_INPUT_SEND_BUTTON_ACTIVE_BACKGROUND };
let closure_16 = createStyles(obj3);
let c19 = 1;
size = size_mod;
let result = size.fileFinishedImporting("modules/conjure/chat/native/ConjureNativeComposer.tsx");

export default function ConjureNativeComposer(projectId) {
  let _undefined;
  let _undefined2;
  let _undefined3;
  let aiPaused;
  let boxFocused;
  let c28;
  let c29;
  let callback14Result;
  let canSend;
  let closure_17;
  let intl2;
  let items33;
  let items35;
  let items38;
  let num2;
  let obj4;
  let obj6;
  let obj7;
  let placeholder;
  let sending;
  let stackedAccessory;
  let tmp16;
  let tmp27;
  let tmp38Result3;
  let tmp93;
  projectId = projectId.projectId;
  ({ canSend, aiPaused } = projectId);
  if (aiPaused === undefined) {
    aiPaused = false;
  }
  let running = projectId.running;
  let onSend = projectId.onSend;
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
  let closure_13;
  let closure_14;
  let str;
  closure_16 = undefined;
  getItemKey = undefined;
  let callback;
  let pill;
  let callback1;
  let closure_22;
  let c23;
  let ref1;
  let conjureAttachmentDraftList;
  let first1;
  let closure_27;
  c28 = undefined;
  c29 = undefined;
  let callback2;
  let ref2;
  let first2;
  let closure_33;
  let conjureStoredAttachments;
  let memo1;
  let closure_36;
  let closure_37;
  let start;
  let closure_39;
  let callback6;
  let onRemove;
  let callback7;
  let callback9;
  let callback10;
  let closure_45;
  let sendable;
  let callback11;
  let callback12;
  let stateFromStores1;
  let callback13;
  let token4;
  let callback14;
  let ref = projectId.ref;
  if (canSend) {
    canSend = !aiPaused;
  }
  if (canSend) {
    canSend = !sending;
  }
  let tmp = null != onSendFiles;
  closure_13 = tmp;
  let tmp2 = undefined !== stackedAccessory;
  closure_14 = tmp2;
  let obj = onDraftHasTextChange;
  let tmp3 = onInterrupt;
  let num = 1;
  const first = onInterrupt(onDraftHasTextChange.useState(() => {
    const obj = conjureComposerPills;
    return obj.decodeConjurePills(ConjureComposerDraftStore.getDraft(projectId));
  }), 1)[0];
  let tmp5 = onInterrupt(onDraftHasTextChange.useState(first.text), 2);
  str = tmp5[0];
  closure_16 = tmp5[1];
  let tmp7 = onSend;
  let obj2 = projectId(onSend[17]);
  const conjureLinkPrefetch = obj2.useConjureLinkPrefetch(str);
  getItemKey = onDraftHasTextChange.useRef(first.pills);
  ref = onDraftHasTextChange.useRef(str);
  let items = [str];
  const effect = onDraftHasTextChange.useEffect(() => {
    ref.current = str;
  }, items);
  let items1 = [projectId];
  callback = onDraftHasTextChange.useCallback((current) => {
    const setComposerDraft = ConjureChatActionCreators.setComposerDraft;
    ConjureChatActionCreators;
    const obj = conjureComposerPills;
    setComposerDraft(projectId, obj.encodeConjurePills(current, closure_17.current));
    closure_16(current);
  }, items1);
  const tmp11 = str();
  pill = tmp11;
  let items2 = [tmp11];
  callback1 = onDraftHasTextChange.useCallback((arr, arg1) => {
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
      const current2 = closure_17.current;
      conjureComposerPills;
      const obj2 = ChatInputParser;
      updateTextBlocks(current, conjurePillNodes(arr, current2, obj2.convertToNativeStyle(pill.pill)), arg1);
    }
  }, items2);
  const tmp13 = "" !== str.trim();
  closure_22 = tmp13;
  const items3 = [tmp13, onDraftHasTextChange];
  const effect1 = onDraftHasTextChange.useEffect(() => {
    let tmpResult;
    if (onDraftHasTextChange != null) {
      tmpResult = tmp(closure_22);
    }
    return tmpResult;
  }, items3);
  [num2, tmp16] = onInterrupt(onDraftHasTextChange.useState(null), 2);
  c23 = tmp16;
  const tmp15 = onInterrupt(onDraftHasTextChange.useState(null), 2);
  ref1 = onDraftHasTextChange.useRef(null);
  const tmp18 = onInterrupt(onDraftHasTextChange.useState(projectId), 2);
  if (tmp18[0] !== projectId) {
    tmp18[1](projectId);
    tmp16(null);
  }
  const items4 = [projectId];
  const effect2 = obj.useEffect(() => {
    const obj = conjureComposerPills;
    const decodeConjurePillsResult = obj.decodeConjurePills(ConjureComposerDraftStore.getDraft(projectId));
    closure_17.current = decodeConjurePillsResult.pills;
    closure_16(decodeConjurePillsResult.text);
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
  const tmp6Result = projectId(tmp7[22]);
  conjureAttachmentDraftList = tmp6Result.useConjureAttachmentDraftList(projectId, "chat");
  let tmp3Result = tmp3(obj.useState([]), 2);
  first1 = tmp3Result[0];
  closure_27 = tmp3Result[1];
  const items6 = [tmp, first1, conjureAttachmentDraftList];
  const memo = obj.useMemo(() => {
    let mapped;
    const tmp = closure_13;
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
  [boxFocused, c28] = tmp3(obj.useState(false), 2);
  tmp3(obj.useState(false), 2);
  [tmp27, c29] = tmp3(obj.useState(null), 2);
  tmp3(obj.useState(null), 2);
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
  const tmp6Result10 = projectId(tmp7[23]);
  const conjureComposerPrefill = tmp6Result10.useConjureComposerPrefill(projectId, !flag, (arg0) => {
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
  const tmp3Result6 = tmp3(obj.useState(null), 2);
  first2 = tmp3Result6[0];
  closure_33 = tmp3Result6[1];
  const items8 = [callback, str, callback1];
  const callback4 = obj.useCallback((nativeEvent) => {
    nativeEvent = nativeEvent.nativeEvent;
    if (nativeEvent.text !== str) {
      callback(nativeEvent.text);
      callback1(nativeEvent.text, nativeEvent.editId);
    }
    let end = null;
    const tmp5 = closure_33;
    if (nativeEvent.start === nativeEvent.end) {
      end = nativeEvent.end;
    }
    tmp5(end);
  }, items8);
  const tmp6Result11 = projectId(tmp7[25]);
  conjureStoredAttachments = tmp6Result11.useConjureStoredAttachments(projectId);
  const items9 = [str, first2, canSend, flag, tmp];
  memo1 = obj.useMemo(() => {
    let result = null;
    if (null != first2) {
      result = null;
      if (canSend) {
        result = null;
        if (!flag) {
          result = null;
          if (!closure_13) {
            const obj = conjureMentions;
            result = obj.findConjureMentionQuery(str, tmp);
          }
        }
      }
    }
    return result;
  }, items9);
  let text;
  let tmp39 = running(tmp7[27]);
  if (memo1 != null) {
    text = memo1.text;
  }
  if (text == null) {
    text = null;
  }
  const tmp39Result = tmp39(projectId, text);
  closure_36 = tmp39Result;
  let str2 = null;
  const tmp38Result = running(tmp7[27]);
  if (str.includes("@")) {
    str2 = "";
  }
  const tmp38ResultResult = tmp38Result(projectId, str2, false);
  closure_37 = tmp38ResultResult;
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
  const items11 = [memo1, tmp39Result, conjureStoredAttachments];
  const memo2 = obj.useMemo(() => {
    let items;
    if (null == memo1) {
      items = [];
    } else {
      const obj = conjureMentions;
      items = obj.filterConjureMentionCandidates(closure_36, conjureStoredAttachments, tmp.text);
    }
    return items;
  }, items11);
  const items12 = [memo1, callback, str, callback1, projectId];
  const callback5 = obj.useCallback((kind) => {
    let conjureFilePillIconResult;
    if (null != memo1) {
      let combined;
      let name;
      const current = closure_17.current;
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
      closure_33(sum2);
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
  const tmp6Result12 = projectId(tmp7[13]);
  const token = tmp6Result12.useToken(tmp38(tmp7[9]).modules.mobile.CHAT_INPUT_ACTION_BUTTON_SIZE);
  const tmp6Result13 = projectId(tmp7[13]);
  const token1 = tmp6Result13.useToken(tmp38(tmp7[9]).modules.mobile.CHAT_INPUT_SEND_BUTTON_HEIGHT);
  const tmp6Result14 = projectId(tmp7[13]);
  const token2 = tmp6Result14.useToken(tmp38(tmp7[9]).modules.mobile.CHAT_INPUT_SEND_BUTTON_WIDTH);
  const tmp6Result15 = projectId(tmp7[13]);
  const token3 = tmp6Result15.useToken(tmp38(tmp7[9]).modules.mobile.CHAT_INPUT_ACTION_BUTTON_MARGIN);
  const items13 = [sending];
  const tmp6Result16 = projectId(tmp7[30]);
  const stateFromStores = tmp6Result16.useStateFromStores(items13, () => sending.useReducedMotion);
  const bound = Math.max(0, (token1 - token) / 2);
  const bound1 = Math.min(closure_14, Math.max(0, (token - 20) / 2));
  let _Math = Math;
  const _Math2 = Math;
  const minResult = min(120, max(token, num2));
  const _Math3 = Math;
  const min2 = Math.min;
  if (tmp2) {
    num = 2;
  }
  const bound2 = Math.max(min2(120, 20 * num + 2 * bound1), minResult);
  const tmp56 = closure_16();
  closure_39 = tmp56;
  const items14 = [projectId, tmp, first1.length];
  callback6 = obj.useCallback((arr) => {
    let substr;
    if (0 !== arr.length) {
      let length;
      if (closure_13) {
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
      if (closure_13) {
        closure_27((arg0) => {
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
  const items15 = [projectId, tmp];
  onRemove = obj.useCallback((arg0) => {
    let closure_0 = arg0;
    const tmp = closure_13;
    if (tmp) {
      closure_27((arr) => arr.filter((localId) => localId.localId !== closure_1_0));
    } else {
      const obj = conjureAttachmentDrafts;
      const result = obj.removeConjureAttachmentDraft(projectId, "chat", arg0);
    }
  }, items15);
  const items16 = [callback6];
  callback7 = obj.useCallback(confirmBeforeSend(function*(arg0, value) {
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
        return { value: "IconComponent", done: "IconComponent" };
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
          return { value: "IconComponent", done: "IconComponent" };
        }
      } catch (tmp9) {
        onSend = 3;
        throw tmp9;
      }
    }
  }), items16);
  const items17 = [callback6, canSend];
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
  }, items17);
  const useCallback = obj.useCallback;
  projectId = confirmBeforeSend((types) => {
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
          return { value: "IconComponent", done: "IconComponent" };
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
              let obj2 = types(onSend[32]);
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
              closure_1_40(types.map((uri) => {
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
            return { value: "IconComponent", done: "IconComponent" };
          }
        } catch (tmp16) {
          c4 = 3;
          throw tmp16;
        }
      }
    })();
  });
  const items18 = [callback6];
  callback9 = useCallback(function() {
    return closure_0(...arguments);
  }, items18);
  const items19 = [onSendToOtherProjects, callback];
  callback10 = obj.useCallback(() => {
    const current = ref.current;
    if (onSendToOtherProjects != null) {
      const withConjureMentionNames = projectId(onSend[26]).withConjureMentionNames;
      const tmp4 = projectId(onSend[26]);
      let obj = projectId(onSend[16]);
      tmp(withConjureMentionNames(obj.encodeConjurePills(current, closure_17.current)), function() {
        if (ref.current === current) {
          const _Map = Map;
          const self = this;
          const self2 = this;
          closure_17.current = new Map();
          map = new Map();
          callback("");
          const obj = ChatInputNativeCommandsDefault;
          obj.setText(ref1.current, "");
        }
      });
    }
  }, items19);
  const items20 = [callback7, callback9, onSendToOtherProjects, callback10];
  const memo3 = obj.useMemo(() => {
    let intl;
    let intl2;
    let intl3;
    let intl4;
    let items2;
    const obj = { label: intl.string(_modDef4451["51+9lc"]), IconComponent: ImagesIcon.ImagesIcon, action: callback7 };
    intl = intl5.intl;
    let items = [obj, , ];
    const obj2 = {
      label: intl2.string(_modDef4451["10ljr2"]),
      IconComponent: MusicIcon.MusicIcon,
      action() {
        const items = [projectId(onSend[35]).types.audio];
        return callback9(items);
      }
    };
    intl2 = intl5.intl;
    items[1] = obj2;
    const obj3 = {
      label: intl3.string(_modDef4451.aotDee),
      IconComponent: FileUpIcon.FileUpIcon,
      action() {
        return callback9();
      }
    };
    intl3 = intl5.intl;
    items[2] = obj3;
    if (null != onSendToOtherProjects) {
      const obj4 = { label: intl4.string(_modDef4451["5HmLrK"]), IconComponent: ChatArrowRightIcon.ChatArrowRightIcon, action: callback10 };
      intl4 = tmp2(1114).intl;
      const items1 = [obj4];
      items2 = items1;
    } else {
      items2 = [];
    }
    HermesBuiltin.arraySpread(items, items2, 3);
    return items;
  }, items20);
  const everyResult = memo.every((status) => "ready" === status.status);
  let tmp64 = "" !== str.trim();
  if (!tmp64) {
    tmp64 = !tmp && memo.length > 0;
  }
  closure_45 = tmp64;
  sendable = tmp66;
  const items21 = [callback];
  callback11 = obj.useCallback(() => {
    closure_17.current = new Map();
    new Map();
    callback("");
    const obj = ChatInputNativeCommandsDefault;
    obj.setText(ref1.current, "");
    _undefined3(null);
    _undefined(null);
  }, items21);
  const items22 = [callback2, callback];
  const imperativeHandle = obj.useImperativeHandle(ref, () => {
    let obj = {
      focus: callback2,
      blur() {
        const obj = running(onSend[20]);
        return obj.blur(ref.current);
      },
      replaceText(arg0) {
        closure_1_17.current = new Map();
        new Map();
        callback(arg0);
        const obj = running(onSend[20]);
        obj.setText(ref.current, arg0);
        callback2();
      }
    };
    return obj;
  }, items22);
  const items23 = [onSend, confirmBeforeSend, onSendFiles, first1, projectId, canSend && tmp64 && everyResult, str, tmp38ResultResult, callback11];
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
            return { value: "IconComponent", done: "IconComponent" };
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
                const tmp22 = commitSend(onSend[26]);
                const obj6 = commitSend(onSend[16]);
                const conjureTypedMentions = resolveConjureTypedMentions(obj6.encodeConjurePills(closure_1_15, ref.current), closure_1_37);
                const tmp20 = commitSend;
                const tmp21 = onSend;
                if (null == closure_1_8) {
                  const tmp20Result = tmp20(tmp21[22]);
                  const result = tmp20Result.takeConjureAttachmentRefs(closure_0, "chat");
                  if (c2 != null) {
                    let tmp12;
                    if (result.length > 0) {
                      tmp12 = result;
                    }
                    tmp11(conjureTypedMentions, tmp12);
                  }
                  closure_1_47();
                } else {
                  c1 = 1;
                  c2 = 1;
                  const obj4 = { value: tmp27(conjureTypedMentions, closure_1_26.map((file) => file.file)), done: false };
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
              closure_1_27([]);
              closure_1_47();
            }
            c2 = 3;
            return { value: "IconComponent", done: "IconComponent" };
          } catch (tmp16) {
            c2 = 3;
            throw tmp16;
          }
        }
      });
      return obj(...arguments);
    };
    const tmp = closure_46;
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
  }, items23);
  const items24 = [focusRequest];
  const items25 = [projectId];
  const tmp6Result17 = projectId(tmp7[30]);
  stateFromStores1 = tmp6Result17.useStateFromStores(items24, () => null != ConjureModelSettingsStore.getModelSettings(projectId), items25);
  const items26 = [projectId];
  callback13 = obj.useCallback(() => {
    let obj2;
    const tmp = ActionSheetActionCreators;
    const showActionSheet = tmp.showActionSheet;
    const obj = { content: authStore2(ConjureModelSettingsSheetDefault, obj2), key: ConjureModelSettingsSheet.CONJURE_MODEL_SETTINGS_SHEET_KEY };
    obj2 = { projectId };
    showActionSheet(obj);
  }, items26);
  const tmp6Result18 = projectId(tmp7[13]);
  token4 = tmp6Result18.useToken(tmp38(tmp7[9]).colors.ICON_MUTED);
  const items27 = [sending, tmp64, running, stateFromStores1, canSend && tmp64 && everyResult];
  const memo4 = obj.useMemo(() => {
    str = "sending";
    if (!sending) {
      let str2 = "send";
      let str3 = "send";
      if (!closure_45) {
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
  }, items27);
  const items28 = [tmp56, tmp2, token4, canSend, onInterrupt, callback13, callback12];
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
      ({ trailingButton: arr[0], sendingButton: arr[1] } = closure_39);
      let promptSendButton2 = closure_14;
      const tmp35 = authStore2;
      const tmp36 = metroImportAll;
      if (closure_14) {
        promptSendButton2 = tmp37.promptSendButton;
      }
      items[2] = promptSendButton2;
      const obj2 = { style: items, accessibilityState: { busy: true }, children: tmp39(tmp40, obj3) };
      tmp39 = authStore2;
      tmp40 = metroRequire;
      if (closure_14) {
        tintColor = token4;
      } else {
        tintColor = tmp37.sendIconActive.tintColor;
      }
      obj3 = { size: "small", color: tintColor };
      tmp41Result = tmp35(tmp36, obj2);
    } else if ("stop" === key.key) {
      const obj4 = { style: closure_39.trailingButton, IconComponent: StopIcon.StopIcon, onPress: onInterrupt, disabled: null == onInterrupt, accessibilityLabel: intl3.string(_modDef4451.wiguT0) };
      const tmp25 = ChatInputActionButtonDefault;
      intl3 = intl5.intl;
      tmp41Result = authStore2(tmp25, obj4);
    } else if ("models" === key.key) {
      const obj5 = { style: closure_39.trailingButton, IconComponent: FiltersHorizontalIcon.FiltersHorizontalIcon, onPress: callback13, disabled: !canSend, accessibilityLabel: intl2.string(_modDef4451["3E7Yc0"]) };
      const tmp12 = ChatInputActionButtonDefault;
      intl2 = intl5.intl;
      tmp41Result = authStore2(tmp12, obj5);
    } else {
      const items1 = [, , ];
      ({ trailingButton: arr2[0], sendButton: arr2[1] } = closure_39);
      let promptSendButton = closure_14;
      const tmp41 = authStore2;
      const tmp44 = ChatInputActionButtonDefault;
      if (closure_14) {
        promptSendButton = tmp45.promptSendButton;
      }
      items1[2] = promptSendButton;
      const obj = { active: true, style: items1, activeStyle: closure_39.sendButtonActive, activeIconStyle: closure_14 ? closure_39.promptSendIcon : closure_39.sendIconActive, IconComponent: ArrowLargeUpIcon.ArrowLargeUpIcon, accessibilityLabel: intl.string(intl5.t.geKm7t), onPress: callback12, disabled: !key.sendable };
      intl = intl5.intl;
      tmp41Result = tmp41(tmp44, obj);
    }
    return tmp41Result;
  }, items28);
  const items29 = [callback14];
  const items30 = [onFocusChange];
  const callback15 = obj.useCallback((arg0, arg1, state, cleanup) => {
    const obj = { state, cleanup, withBounce: true, children: callback14(arg1) };
    const tmp = ChatInputActionButtonTransitionItemDefault;
    return authStore2(tmp, obj, arg0);
  }, items29);
  const items31 = [onFocusChange];
  const callback16 = obj.useCallback(() => {
    _undefined2(true);
    if (onFocusChange != null) {
      onFocusChange(true);
    }
  }, items30);
  let tmp78 = null != tmp27;
  const callback17 = obj.useCallback(() => {
    _undefined2(false);
    if (onFocusChange != null) {
      onFocusChange(false);
    }
  }, items31);
  if (!tmp78) {
    tmp78 = memo.length > 0;
  }
  if (!tmp78) {
    tmp78 = memo2.length > 0;
  }
  let num3 = 0;
  if (!tmp2) {
    num3 = bound;
  }
  let obj3 = { style: { paddingBottom: num3 }, children: canSend(tmp6(tmp7[45]).ContextMenu, obj4) };
  obj4 = {
    items: memo3,
    align: "above",
    children(arg0) {
      let accessibilityActions;
      let intl;
      let onAccessibilityAction;
      let onPress;
      ({ ref, onPress, accessibilityActions, onAccessibilityAction } = arg0);
      const obj = { ref, IconComponent: PlusLargeIcon.PlusLargeIcon, onPress, disabled: !canSend, accessibilityLabel: intl.string(_modDef4451.hFS71Z), accessibilityActions, onAccessibilityAction };
      const tmp = ChatInputActionButtonDefault;
      intl = intl5.intl;
      return authStore2(tmp, obj);
    }
  };
  const tmp79Result = canSend(onSendFiles, obj3);
  const items32 = [tmp2 ? tmp56.inputStacked : tmp56.input, ];
  let num4 = 0;
  const tmp82 = onSendToOtherProjects;
  if (!tmp2) {
    num4 = bound;
  }
  let obj5 = { style: items32, onPress: callback2, disabled: minResult >= bound2, accessible: false, children: canSend(onSendFiles, obj6) };
  items32[1] = { marginBottom: num4, height: bound2 };
  obj6 = { style: { height: minResult }, children: canSend(tmp38Result3, obj7) };
  obj7 = { ref: ref1, editable: canSend, shouldShowCursor: true, maxHeight: 120, verticalInset: bound1, placeholder, accessibilityLabel: intl2.string(tmp38(tmp7[12]).ldNl9x), onBeginFocus: callback16, onEndBlur: callback17, onChangeContentSize: callback3, onSelectionOrTextChange: callback4, onPasteImage: callback8 };
  tmp38Result3 = running(tmp7[47]);
  if (placeholder == null) {
    let zZ9NgM;
    let intl = tmp6(tmp7[11]).intl;
    const string = intl.string;
    const tmp38Result4 = running(tmp7[12]);
    if (aiPaused) {
      zZ9NgM = tmp38Result4.Z0hyNL;
    } else if (canSend) {
      zZ9NgM = running ? tmp38Result4["0BJa/0"] : tmp38Result4.TEeU7z;
    } else {
      zZ9NgM = tmp38Result4.zZ9NgM;
    }
    placeholder = string(zZ9NgM);
  }
  intl2 = tmp6(tmp7[11]).intl;
  const tmp79Result5 = canSend(tmp82, obj5);
  const obj8 = { style: items33, children: callback14Result };
  items33 = [tmp56.trailingSlot, { width: token2 + 2 * token3, height: token1 }];
  if (stateFromStores) {
    callback14Result = callback14(memo4[0]);
  } else {
    const obj9 = { items: memo4, renderItem: callback15, getItemKey };
    callback14Result = tmp79(tmp6(tmp7[48]).TransitionGroup, obj9);
  }
  const tmp79Result6 = canSend(onSendFiles, obj8);
  const items34 = [tmp56.container, ];
  const obj10 = { style: items34, children: items35 };
  const tmp90 = tmp2 && !tmp78 && tmp56.containerFlushTop;
  items34[1] = tmp90;
  items35 = [canSend(tmp38(tmp7[49]), { projectId, suggestions: memo2, onSelect: callback5 }), , , , ];
  let tmp79Result7 = null;
  if (null != tmp27) {
    const obj11 = { variant: "body-xs/normal", color: "text-feedback-critical", children: tmp27 };
    tmp79Result7 = tmp79(tmp6(tmp7[50]).Text, obj11);
  }
  items35[1] = tmp79Result7;
  items35[2] = memo.map((errorText) => {
    let intl;
    let obj3;
    let tmp = null;
    if (null != errorText.errorText) {
      const obj = { variant: "body-xs/normal", color: "text-feedback-critical", lineClamp: 2, children: intl.formatToPlainString(running(onSend[12]).U2WbGx, obj3) };
      const Text = projectId(onSend[50]).Text;
      intl = projectId(onSend[11]).intl;
      obj3 = { name: null, error: null };
      ({ name: obj2.name, errorText: obj2.error } = errorText);
      tmp = canSend(Text, obj, errorText.localId);
    }
    return tmp;
  });
  let tmp79Result8 = null;
  if (memo.length > 0) {
    const obj12 = {
      visible: true,
      style: tmp56.draftCarousel,
      children: memo.map((draft) => {
          const obj = { draft, onRemove };
          return authStore2(ConjureNativeDraftTile, obj, draft.localId);
        })
    };
    const ImageCarouselRow = tmp6(tmp7[14]).ImageCarouselRow;
    tmp79Result8 = tmp79(ImageCarouselRow, obj12);
  }
  items35[3] = tmp79Result8;
  const items36 = [tmp56.box, ];
  if (boxFocused) {
    boxFocused = tmp56.boxFocused;
  }
  items36[1] = boxFocused;
  const obj14 = { style: null, children: null };
  const obj13 = { style: items36, children: closure_13(onSendFiles, tmp93) };
  if (tmp2) {
    obj14.style = tmp56.boxContentsStacked;
    const items37 = [tmp79Result5, ];
    const obj15 = { style: tmp56.actionsRow, children: items38 };
    items38 = [tmp79Result, , ];
    const obj16 = { style: tmp56.actionsAccessory, children: stackedAccessory };
    items38[1] = canSend(onSendFiles, obj16);
    items38[2] = tmp79Result6;
    items37[1] = closure_13(onSendFiles, obj15);
    obj14.children = items37;
    tmp93 = obj14;
  } else {
    obj14.style = tmp56.boxContents;
    const items39 = [tmp79Result, tmp79Result5, tmp79Result6];
    obj14.children = items39;
    tmp93 = obj14;
  }
  items35[4] = canSend(onSendFiles, obj13);
  return closure_13(onSendFiles, obj10);
};
