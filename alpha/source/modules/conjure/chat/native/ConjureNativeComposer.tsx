// Module ID: 19492
// Function ID: 19493
// Name: ConjureNativeComposer
// Dependencies: [5, 32, 19, 17, 5245, 7873, 19296, 11488, 21, 575, 5244, 1113, 4381, 5753, 11487, 8104, 19493, 15212, 19494, 1381, 13011, 12460, 19294, 19183, 7408, 19163, 19335, 19495, 19127, 19165, 504, 19456, 11024, 13563, 10643, 11025, 12453, 11629, 5671, 19211, 13233, 19362, 17101, 11828, 13240, 10052, 10074, 13247, 5304, 19496, 5762, 2]
// Exports: default

// Module 19492 (ConjureNativeComposer)
import nativeDefault from "native" /* 575 */;
import intl5 from "intl" /* 1113 */;
import PlatformUtils from "PlatformUtils" /* 1381 */;
import _modDef4381 from "module_4381" /* 4381 */;
import ActionSheetActionCreators from "ActionSheetActionCreators" /* 5671 */;
import useToken from "useToken" /* 5753 */;
import PlusLargeIcon from "PlusLargeIcon" /* 10074 */;
import MusicIcon from "MusicIcon" /* 10643 */;
import ImageCarousel from "ImageCarousel" /* 11487 */;
import ImageCarouselConstants from "ImageCarouselConstants" /* 11488 */;
import ChatArrowRightIcon from "ChatArrowRightIcon" /* 11629 */;
import ArrowLargeUpIcon from "ArrowLargeUpIcon" /* 11828 */;
import FileUpIcon from "FileUpIcon" /* 12453 */;
import ChatInputParser from "ChatInputParser" /* 12460 */;
import ChatInputNativeCommandsDefault from "ChatInputNativeCommands" /* 13011 */;
import ChatInputActionButtonDefault from "ChatInputActionButton" /* 13233 */;
import ChatInputActionButtonTransitionItemDefault from "ChatInputActionButtonTransitionItem" /* 13240 */;
import ImagesIcon from "ImagesIcon" /* 13563 */;
import FiltersHorizontalIcon from "FiltersHorizontalIcon" /* 17101 */;
import conjureStoredAttachments2 from "conjureStoredAttachments" /* 19163 */;
import conjureComposerPrefill2 from "conjureComposerPrefill" /* 19183 */;
import ConjureModelSettingsSheet from "ConjureModelSettingsSheet" /* 19211 */;
import conjureAttachmentDrafts from "conjureAttachmentDrafts" /* 19294 */;
import conjureMentions from "conjureMentions" /* 19335 */;
import StopIcon from "StopIcon" /* 19362 */;
import conjurePickedFiles from "conjurePickedFiles" /* 19456 */;
import conjureComposerPills from "conjureComposerPills" /* 19493 */;
import ConjureChatActionCreators from "ConjureChatActionCreators" /* 19494 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import AccessibilityStore from "AccessibilityStore" /* 5245 */;
import ConjureModelSettingsStore from "ConjureModelSettingsStore" /* 7873 */;
import ConjureComposerDraftStore from "ConjureComposerDraftStore" /* 19296 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5244 */;
import size_mod from "module_2" /* 2 */;

const ConjureModelSettingsSheetDefault = ConjureModelSettingsSheet;
let arr, c1, closure_1, closure_19, closure_2, map, nativeEvent, set, types;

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
let tmp;
const RunAfterInteractionsUtils = tmp(7408);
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
    const intl3 = tmp2(1113).intl;
    const obj5 = { name: draft.name };
    formatToPlainStringResult = intl3.formatToPlainString(tmp4(4381).MWTYwv, obj5);
  } else if (null != draft.errorText) {
    const intl2 = tmp2(1113).intl;
    const obj6 = { name: null, error: null };
    ({ name: obj4.name, errorText: obj4.error } = draft);
    formatToPlainStringResult = intl2.formatToPlainString(tmp4(4381).U2WbGx, obj6);
  } else {
    const intl = tmp2(1113).intl;
    const obj7 = { name: draft.name };
    formatToPlainStringResult = intl.formatToPlainString(tmp2(1113).t.MJHFt9, obj7);
  }
  intl4 = tmp2(1113).intl;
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
      WarningIcon = tmp2(8104).WarningIcon;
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
let obj3 = { container: obj4, containerFlushTop: { paddingTop: 0 }, box: obj5, boxFocused: obj6, boxContentsStacked: obj7, actionsRow: obj8, actionsAccessory: { flex: 1, flexDirection: "row" }, boxContents: obj9, input: obj10, inputStacked: obj11, draftCarousel: { marginTop: -IMAGE_CAROUSEL_TILE_CLOSE_BUTTON_PADDING, marginBottom: 0 }, draftOverlay: obj12, trailingButton: size, trailingSlot: { alignItems: "center", justifyContent: "center" }, sendButton: obj13, sendButtonActive: obj14, sendIconActive: obj15, sendingButton: obj16 };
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
obj14 = { backgroundColor: nativeDefault.colors.CHAT_INPUT_SEND_BUTTON_ACTIVE_BACKGROUND };
obj15 = { tintColor: nativeDefault.colors.CHAT_INPUT_SEND_BUTTON_ICON_ACTIVE_TINT };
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
  let c26;
  let c27;
  let callback14Result;
  let canSend;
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
  let tmp15;
  let tmp26;
  let tmp37Result3;
  let tmp94;
  projectId = projectId.projectId;
  ({ canSend, aiPaused } = projectId);
  if (aiPaused === undefined) {
    aiPaused = false;
  }
  let running = projectId.running;
  let onSend = projectId.onSend;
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
  let closure_12;
  let str;
  let closure_14;
  closure_15 = undefined;
  let getItemKey;
  let pill;
  let callback1;
  let closure_20;
  let c21;
  let ref1;
  let conjureAttachmentDraftList;
  let first1;
  let closure_25;
  c26 = undefined;
  c27 = undefined;
  let callback2;
  let ref2;
  let first2;
  let closure_31;
  let conjureStoredAttachments;
  let memo1;
  let closure_34;
  let closure_35;
  let start;
  let closure_37;
  let callback6;
  let onRemove;
  let callback7;
  let callback9;
  let callback10;
  let closure_43;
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
  closure_12 = tmp;
  let obj = flag;
  let tmp2 = onDraftHasTextChange;
  let num = 1;
  const first = onDraftHasTextChange(flag.useState(() => {
    const obj = conjureComposerPills;
    return obj.decodeConjurePills(ConjureComposerDraftStore.getDraft(projectId));
  }), 1)[0];
  let tmp4 = onDraftHasTextChange(flag.useState(first.text), 2);
  str = tmp4[0];
  closure_14 = tmp4[1];
  let tmp5 = projectId;
  let obj2 = projectId(onSend[17]);
  const conjureLinkPrefetch = obj2.useConjureLinkPrefetch(str);
  closure_15 = flag.useRef(first.pills);
  ref = flag.useRef(str);
  let items = [str];
  const effect = flag.useEffect(() => {
    ref.current = str;
  }, items);
  let items1 = [projectId];
  getItemKey = flag.useCallback((current) => {
    const setComposerDraft = ConjureChatActionCreators.setComposerDraft;
    ConjureChatActionCreators;
    const obj = conjureComposerPills;
    setComposerDraft(projectId, obj.encodeConjurePills(current, closure_15.current));
    closure_14(current);
  }, items1);
  let tmp10 = closure_15();
  pill = tmp10;
  let items2 = [tmp10];
  callback1 = flag.useCallback((arr, arg1) => {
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
      const current2 = closure_15.current;
      conjureComposerPills;
      const obj2 = ChatInputParser;
      updateTextBlocks(current, conjurePillNodes(arr, current2, obj2.convertToNativeStyle(pill.pill)), arg1);
    }
  }, items2);
  const tmp12 = "" !== str.trim();
  closure_20 = tmp12;
  const items3 = [tmp12, onDraftHasTextChange];
  const effect1 = flag.useEffect(() => {
    let tmpResult;
    if (onDraftHasTextChange != null) {
      tmpResult = tmp(closure_20);
    }
    return tmpResult;
  }, items3);
  let tmp14 = onDraftHasTextChange(flag.useState(null), 2);
  [num2, tmp15] = tmp14;
  c21 = tmp15;
  ref1 = flag.useRef(null);
  const tmp17 = onDraftHasTextChange(flag.useState(projectId), 2);
  if (tmp17[0] !== projectId) {
    let tmp18 = tmp17[1](projectId);
    tmp15(null);
  }
  const items4 = [projectId];
  const effect2 = obj.useEffect(() => {
    const obj = conjureComposerPills;
    const decodeConjurePillsResult = obj.decodeConjurePills(ConjureComposerDraftStore.getDraft(projectId));
    closure_15.current = decodeConjurePillsResult.pills;
    closure_14(decodeConjurePillsResult.text);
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
  const tmp5Result = tmp5(onSend[22]);
  conjureAttachmentDraftList = tmp5Result.useConjureAttachmentDraftList(projectId, "chat");
  const tmp2Result = tmp2(obj.useState([]), 2);
  first1 = tmp2Result[0];
  closure_25 = tmp2Result[1];
  const items6 = [tmp, first1, conjureAttachmentDraftList];
  const memo = obj.useMemo(() => {
    let mapped;
    const tmp = closure_12;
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
  [boxFocused, c26] = tmp2(obj.useState(false), 2);
  tmp2(obj.useState(false), 2);
  [tmp26, c27] = tmp2(obj.useState(null), 2);
  tmp2(obj.useState(null), 2);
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
  const tmp5Result10 = tmp5(onSend[23]);
  const conjureComposerPrefill = tmp5Result10.useConjureComposerPrefill(projectId, !flag, (arg0) => {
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
  const tmp2Result6 = tmp2(obj.useState(null), 2);
  first2 = tmp2Result6[0];
  closure_31 = tmp2Result6[1];
  const items8 = [getItemKey, str, callback1];
  const callback4 = obj.useCallback((nativeEvent) => {
    nativeEvent = nativeEvent.nativeEvent;
    if (nativeEvent.text !== str) {
      callback(nativeEvent.text);
      callback1(nativeEvent.text, nativeEvent.editId);
    }
    let end = null;
    const tmp5 = closure_31;
    if (nativeEvent.start === nativeEvent.end) {
      end = nativeEvent.end;
    }
    tmp5(end);
  }, items8);
  const tmp5Result11 = tmp5(onSend[25]);
  conjureStoredAttachments = tmp5Result11.useConjureStoredAttachments(projectId);
  const items9 = [str, first2, canSend, flag, tmp];
  memo1 = obj.useMemo(() => {
    let result = null;
    if (null != first2) {
      result = null;
      if (canSend) {
        result = null;
        if (!flag) {
          result = null;
          if (!closure_12) {
            const obj = conjureMentions;
            result = obj.findConjureMentionQuery(str, tmp);
          }
        }
      }
    }
    return result;
  }, items9);
  let tmp37 = running;
  let text;
  const tmp38 = running(onSend[27]);
  if (memo1 != null) {
    text = memo1.text;
  }
  if (text == null) {
    text = null;
  }
  const tmp38Result = tmp38(projectId, text);
  closure_34 = tmp38Result;
  let str2 = null;
  const tmp37Result = tmp37(onSend[27]);
  if (str.includes("@")) {
    str2 = "";
  }
  const tmp37ResultResult = tmp37Result(projectId, str2, false);
  closure_35 = tmp37ResultResult;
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
  const items11 = [memo1, tmp38Result, conjureStoredAttachments];
  const memo2 = obj.useMemo(() => {
    let items;
    if (null == memo1) {
      items = [];
    } else {
      const obj = conjureMentions;
      items = obj.filterConjureMentionCandidates(closure_34, conjureStoredAttachments, tmp.text);
    }
    return items;
  }, items11);
  const items12 = [memo1, getItemKey, str, callback1, projectId];
  const callback5 = obj.useCallback((kind) => {
    let conjureFilePillIconResult;
    if (null != memo1) {
      let combined;
      let name;
      const current = closure_15.current;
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
      closure_31(sum2);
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
  const tmp5Result12 = tmp5(onSend[13]);
  const token = tmp5Result12.useToken(tmp37(tmp6[9]).modules.mobile.CHAT_INPUT_ACTION_BUTTON_SIZE);
  const tmp5Result13 = tmp5(onSend[13]);
  const token1 = tmp5Result13.useToken(tmp37(tmp6[9]).modules.mobile.CHAT_INPUT_SEND_BUTTON_HEIGHT);
  const tmp5Result14 = tmp5(onSend[13]);
  const token2 = tmp5Result14.useToken(tmp37(tmp6[9]).modules.mobile.CHAT_INPUT_SEND_BUTTON_WIDTH);
  const tmp5Result15 = tmp5(onSend[13]);
  const token3 = tmp5Result15.useToken(tmp37(tmp6[9]).modules.mobile.CHAT_INPUT_ACTION_BUTTON_MARGIN);
  const items13 = [focusRequest];
  const tmp5Result16 = tmp5(onSend[30]);
  const stateFromStores = tmp5Result16.useStateFromStores(items13, () => focusRequest.useReducedMotion);
  const bound = Math.max(0, (token1 - token) / 2);
  const bound1 = Math.min(closure_14, Math.max(0, (token - 20) / 2));
  let _Math = Math;
  const _Math2 = Math;
  const minResult = min(120, max(token, num2));
  const _Math3 = Math;
  const min2 = Math.min;
  if (undefined !== stackedAccessory) {
    num = 2;
  }
  const bound2 = Math.max(min2(120, 20 * num + 2 * bound1), minResult);
  const tmp56 = ref();
  closure_37 = tmp56;
  const items14 = [projectId, tmp, first1.length];
  callback6 = obj.useCallback((arr) => {
    let substr;
    if (0 !== arr.length) {
      let length;
      if (closure_12) {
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
      if (closure_12) {
        closure_25((arg0) => {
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
    const tmp = closure_12;
    if (tmp) {
      closure_25((arr) => arr.filter((localId) => localId.localId !== closure_1_0));
    } else {
      const obj = conjureAttachmentDrafts;
      const result = obj.removeConjureAttachmentDraft(projectId, "chat", arg0);
    }
  }, items15);
  const items16 = [callback6];
  callback7 = obj.useCallback(onInterrupt(function*(arg0, value) {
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
        return { value: "JSON", done: "JSON" };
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
          return { value: "JSON", done: "JSON" };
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
  projectId = onInterrupt((types) => {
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
          return { value: "JSON", done: "JSON" };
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
              closure_1_38(types.map((uri) => {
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
            return { value: "JSON", done: "JSON" };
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
  const items19 = [onSendToOtherProjects, getItemKey];
  callback10 = obj.useCallback(() => {
    const current = ref.current;
    if (onSendToOtherProjects != null) {
      const withConjureMentionNames = projectId(onSend[26]).withConjureMentionNames;
      const tmp4 = projectId(onSend[26]);
      let obj = projectId(onSend[16]);
      tmp(withConjureMentionNames(obj.encodeConjurePills(current, closure_15.current)), function() {
        if (ref.current === current) {
          const _Map = Map;
          const self = this;
          const self2 = this;
          closure_15.current = new Map();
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
    const obj = { label: intl.string(_modDef4381["51+9lc"]), IconComponent: ImagesIcon.ImagesIcon, action: callback7 };
    intl = intl5.intl;
    let items = [obj, , ];
    const obj2 = {
      label: intl2.string(_modDef4381["10ljr2"]),
      IconComponent: MusicIcon.MusicIcon,
      action() {
        const items = [projectId(onSend[35]).types.audio];
        return callback9(items);
      }
    };
    intl2 = intl5.intl;
    items[1] = obj2;
    const obj3 = {
      label: intl3.string(_modDef4381.aotDee),
      IconComponent: FileUpIcon.FileUpIcon,
      action() {
        return callback9();
      }
    };
    intl3 = intl5.intl;
    items[2] = obj3;
    if (null != onSendToOtherProjects) {
      const obj4 = { label: intl4.string(_modDef4381["5HmLrK"]), IconComponent: ChatArrowRightIcon.ChatArrowRightIcon, action: callback10 };
      intl4 = tmp2(1113).intl;
      const items1 = [obj4];
      items2 = items1;
    } else {
      items2 = [];
    }
    HermesBuiltin.arraySpread(items, items2, 3);
    return items;
  }, items20);
  const everyResult = memo.every((status) => "ready" === status.status);
  let tmp65 = "" !== str.trim();
  const tmp58 = onInterrupt;
  if (!tmp65) {
    tmp65 = !tmp && memo.length > 0;
  }
  closure_43 = tmp65;
  sendable = tmp67;
  const items21 = [getItemKey];
  callback11 = obj.useCallback(() => {
    closure_15.current = new Map();
    new Map();
    callback("");
    const obj = ChatInputNativeCommandsDefault;
    obj.setText(ref1.current, "");
    _undefined3(null);
    _undefined(null);
  }, items21);
  const items22 = [callback2, getItemKey];
  const imperativeHandle = obj.useImperativeHandle(ref, () => {
    let obj = {
      blur() {
        const obj = running(onSend[20]);
        return obj.blur(ref.current);
      },
      replaceText(arg0) {
        closure_1_15.current = new Map();
        new Map();
        getItemKey(arg0);
        const obj = running(onSend[20]);
        obj.setText(ref.current, arg0);
        callback2();
      }
    };
    return obj;
  }, items22);
  const items23 = [onSend, onSendFiles, first1, projectId, canSend && tmp65 && everyResult, str, tmp37ResultResult, callback11];
  callback12 = obj.useCallback(tmp58(function*(arg0, value) {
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
        return { value: "JSON", done: "JSON" };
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
            const tmp29 = sendable;
            if (tmp29) {
              const resolveConjureTypedMentions = tmp3(onSend[26]).resolveConjureTypedMentions;
              const tmp11 = tmp3(onSend[26]);
              const obj2 = tmp3(onSend[16]);
              const conjureTypedMentions = resolveConjureTypedMentions(obj2.encodeConjurePills(str, ref.current), closure_35);
              const tmp10 = onSend;
              const tmp9 = tmp3;
              if (null == onSendFiles) {
                const tmp9Result = tmp9(tmp10[22]);
                const result = tmp9Result.takeConjureAttachmentRefs(projectId, "chat");
                if (onSend != null) {
                  let tmp21;
                  if (result.length > 0) {
                    tmp21 = result;
                  }
                  tmp20(conjureTypedMentions, tmp21);
                }
                callback11();
              } else {
                c1 = 1;
                onSend = 1;
                const obj5 = { value: tmp16(conjureTypedMentions, first1.map((file) => file.file)), done: false };
                return obj5;
              }
            }
          }
        } else if (arg0 === 1) {
          onSend = 3;
          throw value;
        } else if (arg0 === 2) {
          onSend = 3;
          const obj = { value, done: true };
          return obj;
        } else if (value) {
          closure_128_25([]);
          closure_128_45();
        }
        onSend = 3;
        return { value: "JSON", done: "JSON" };
      } catch (tmp25) {
        onSend = 3;
        throw tmp25;
      }
    }
  }), items23);
  const items24 = [onFocusChange];
  const items25 = [projectId];
  const tmp5Result17 = tmp5(onSend[30]);
  stateFromStores1 = tmp5Result17.useStateFromStores(items24, () => null != ConjureModelSettingsStore.getModelSettings(projectId), items25);
  const items26 = [projectId];
  callback13 = obj.useCallback(() => {
    let obj2;
    const tmp = ActionSheetActionCreators;
    const showActionSheet = tmp.showActionSheet;
    const obj = { content: authStore2(ConjureModelSettingsSheetDefault, obj2), key: ConjureModelSettingsSheet.CONJURE_MODEL_SETTINGS_SHEET_KEY };
    obj2 = { projectId };
    showActionSheet(obj);
  }, items26);
  const tmp5Result18 = tmp5(onSend[13]);
  token4 = tmp5Result18.useToken(tmp37(tmp6[9]).colors.CHAT_INPUT_SEND_BUTTON_ICON_ACTIVE_TINT);
  const items27 = [sending, tmp65, running, stateFromStores1, canSend && tmp65 && everyResult];
  const memo4 = obj.useMemo(() => {
    str = "sending";
    if (!sending) {
      let str2 = "send";
      let str3 = "send";
      if (!closure_43) {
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
  const items28 = [tmp56, token4, canSend, onInterrupt, callback13, callback12];
  callback14 = obj.useCallback((key) => {
    let intl;
    let intl2;
    let intl3;
    let items;
    let items1;
    let obj3;
    let tmp14;
    if ("sending" === key.key) {
      const obj2 = { style: items, accessibilityState: { busy: true }, children: authStore2(metroRequire, obj3) };
      items = [, ];
      ({ trailingButton: arr[0], sendingButton: arr[1] } = closure_37);
      obj3 = { size: "small", color: token4 };
      tmp14 = authStore2(metroImportAll, obj2);
    } else if ("stop" === key.key) {
      const obj4 = { style: closure_37.trailingButton, IconComponent: StopIcon.StopIcon, onPress: onInterrupt, disabled: null == onInterrupt, accessibilityLabel: intl2.string(_modDef4381.wiguT0) };
      const tmp18 = ChatInputActionButtonDefault;
      intl2 = intl5.intl;
      tmp14 = authStore2(tmp18, obj4);
    } else if ("models" === key.key) {
      const obj = { style: closure_37.trailingButton, IconComponent: FiltersHorizontalIcon.FiltersHorizontalIcon, onPress: callback13, disabled: !canSend, accessibilityLabel: intl.string(_modDef4381["3E7Yc0"]) };
      const tmp4 = ChatInputActionButtonDefault;
      intl = intl5.intl;
      tmp14 = authStore2(tmp4, obj);
    } else {
      const obj9 = { active: true, style: items1, activeStyle: null, activeIconStyle: null, IconComponent: ArrowLargeUpIcon.ArrowLargeUpIcon, accessibilityLabel: intl3.string(intl5.t.geKm7t), onPress: callback12, disabled: !key.sendable };
      items1 = [, ];
      ({ trailingButton: arr2[0], sendButton: arr2[1] } = closure_37);
      ({ sendButtonActive: obj5.activeStyle, sendIconActive: obj5.activeIconStyle } = closure_37);
      const tmp37 = ChatInputActionButtonDefault;
      intl3 = intl5.intl;
      tmp14 = authStore2(tmp37, obj9);
    }
    return tmp14;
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
  let tmp79 = null != tmp26;
  const callback17 = obj.useCallback(() => {
    _undefined2(false);
    if (onFocusChange != null) {
      onFocusChange(false);
    }
  }, items31);
  if (!tmp79) {
    tmp79 = memo.length > 0;
  }
  if (!tmp79) {
    tmp79 = memo2.length > 0;
  }
  let num3 = 0;
  if (undefined === stackedAccessory) {
    num3 = bound;
  }
  let obj3 = { style: { paddingBottom: num3 }, children: closure_12(tmp5(tmp6[45]).ContextMenu, obj4) };
  obj4 = {
    items: memo3,
    align: "above",
    children(arg0) {
      let accessibilityActions;
      let intl;
      let onAccessibilityAction;
      let onPress;
      ({ ref, onPress, accessibilityActions, onAccessibilityAction } = arg0);
      const obj = { ref, IconComponent: PlusLargeIcon.PlusLargeIcon, onPress, disabled: !canSend, accessibilityLabel: intl.string(_modDef4381.hFS71Z), accessibilityActions, onAccessibilityAction };
      const tmp = ChatInputActionButtonDefault;
      intl = intl5.intl;
      return authStore2(tmp, obj);
    }
  };
  const tmp80Result = closure_12(sending, obj3);
  const items32 = [undefined !== stackedAccessory ? tmp56.inputStacked : tmp56.input, ];
  let num4 = 0;
  const tmp83 = onSendFiles;
  if (undefined === stackedAccessory) {
    num4 = bound;
  }
  let obj5 = { style: items32, onPress: callback2, disabled: minResult >= bound2, accessible: false, children: closure_12(sending, obj6) };
  items32[1] = { marginBottom: num4, height: bound2 };
  obj6 = { style: { height: minResult }, children: closure_12(tmp37Result3, obj7) };
  obj7 = { ref: ref1, editable: canSend, shouldShowCursor: true, maxHeight: 120, verticalInset: bound1, placeholder, accessibilityLabel: intl2.string(tmp37(tmp6[12]).ldNl9x), onBeginFocus: callback16, onEndBlur: callback17, onChangeContentSize: callback3, onSelectionOrTextChange: callback4, onPasteImage: callback8 };
  tmp37Result3 = tmp37(onSend[47]);
  if (placeholder == null) {
    let zZ9NgM;
    let intl = tmp5(tmp6[11]).intl;
    const string = intl.string;
    const tmp37Result4 = tmp37(onSend[12]);
    if (aiPaused) {
      zZ9NgM = tmp37Result4.Z0hyNL;
    } else if (canSend) {
      zZ9NgM = running ? tmp37Result4["0BJa/0"] : tmp37Result4.TEeU7z;
    } else {
      zZ9NgM = tmp37Result4.zZ9NgM;
    }
    placeholder = string(zZ9NgM);
  }
  intl2 = tmp5(tmp6[11]).intl;
  const tmp80Result5 = closure_12(tmp83, obj5);
  const obj8 = { style: items33, children: callback14Result };
  items33 = [tmp56.trailingSlot, { width: token2 + 2 * token3, height: token1 }];
  if (stateFromStores) {
    callback14Result = callback14(memo4[0]);
  } else {
    let obj9 = { items: memo4, renderItem: callback15, getItemKey };
    callback14Result = tmp80(tmp5(tmp6[48]).TransitionGroup, obj9);
  }
  const tmp80Result6 = closure_12(sending, obj8);
  const items34 = [tmp56.container, ];
  const obj10 = { style: items34, children: items35 };
  const tmp91 = undefined !== stackedAccessory && !tmp79 && tmp56.containerFlushTop;
  items34[1] = tmp91;
  items35 = [closure_12(tmp37(tmp6[49]), { projectId, suggestions: memo2, onSelect: callback5 }), , , , ];
  let tmp80Result7 = null;
  if (null != tmp26) {
    const obj11 = { variant: "body-xs/normal", color: "text-feedback-critical", children: tmp26 };
    tmp80Result7 = tmp80(tmp5(tmp6[50]).Text, obj11);
  }
  items35[1] = tmp80Result7;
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
      tmp = closure_12(Text, obj, errorText.localId);
    }
    return tmp;
  });
  let tmp80Result8 = null;
  if (memo.length > 0) {
    const obj12 = {
      visible: true,
      style: tmp56.draftCarousel,
      children: memo.map((draft) => {
          const obj = { draft, onRemove };
          return authStore2(ConjureNativeDraftTile, obj, draft.localId);
        })
    };
    const ImageCarouselRow = tmp5(tmp6[14]).ImageCarouselRow;
    tmp80Result8 = tmp80(ImageCarouselRow, obj12);
  }
  items35[3] = tmp80Result8;
  const items36 = [tmp56.box, ];
  if (boxFocused) {
    boxFocused = tmp56.boxFocused;
  }
  items36[1] = boxFocused;
  const obj14 = { style: null, children: null };
  const obj13 = { style: items36, children: str(sending, tmp94) };
  if (undefined !== stackedAccessory) {
    obj14.style = tmp56.boxContentsStacked;
    const items37 = [tmp80Result5, ];
    const obj15 = { style: tmp56.actionsRow, children: items38 };
    items38 = [tmp80Result, , ];
    const obj16 = { style: tmp56.actionsAccessory, children: stackedAccessory };
    items38[1] = closure_12(sending, obj16);
    items38[2] = tmp80Result6;
    items37[1] = str(sending, obj15);
    obj14.children = items37;
    tmp94 = obj14;
  } else {
    obj14.style = tmp56.boxContents;
    const items39 = [tmp80Result, tmp80Result5, tmp80Result6];
    obj14.children = items39;
    tmp94 = obj14;
  }
  items35[4] = closure_12(sending, obj13);
  return str(sending, obj10);
};
