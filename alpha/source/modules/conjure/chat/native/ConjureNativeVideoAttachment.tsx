// Module ID: 19789
// Function ID: 19790
// Name: ConjureNativeVideoAttachment
// Dependencies: [5, 32, 19, 17, 21, 5398, 575, 19790, 11215, 9144, 1114, 4499, 8141, 5926, 11171, 11313, 6137, 2]
// Exports: default

// Module 19789 (ConjureNativeVideoAttachment)
import nativeDefault from "native" /* 575 */;
import openConjureNativeImages from "openConjureNativeImages" /* 11215 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import _slicedToArray_mod from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5398 */;
import size_mod from "module_2" /* 2 */;

let c1, c2;

let c10;
let c9;
let metroImportAll;
let metroImportDefault;
let metroRequire;
let obj2;
let obj3;
let obj4;
let obj5;
let size;
let size1;
let size2;
let unpackModuleId;
let _slicedToArray = _slicedToArray_mod;
({ ActivityIndicator: metroRequire, Pressable: metroImportDefault, View: metroImportAll } = react_native);
({ jsx: c9, Fragment: c10, jsxs: unpackModuleId } = Fragment);
let createStyles = createStyles_mod;
let obj = { card: obj2, stage: obj3, video: { width: "100%", height: "100%" }, playTrigger: size, playBadge: size1, footer: obj4, name: { flex: 1 }, actions: obj5, actionButton: size2 };
obj2 = { width: "100%", maxWidth: 280, borderRadius: nativeDefault.radii.sm, borderWidth: 1, borderColor: nativeDefault.colors.BORDER_SUBTLE, backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE, overflow: "hidden" };
createStyles = createStyles.createStyles;
obj3 = { width: "100%", aspectRatio: 1.7777777777777777, backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH, alignItems: "center", justifyContent: "center" };
size = { width: "100%", height: "100%", alignItems: "center", justifyContent: "center", gap: nativeDefault.space.PX_6, paddingHorizontal: nativeDefault.space.PX_12 };
size1 = { width: nativeDefault.space.PX_40, height: nativeDefault.space.PX_40, borderRadius: nativeDefault.radii.round, backgroundColor: nativeDefault.colors.BACKGROUND_MOD_STRONG, alignItems: "center", justifyContent: "center" };
obj4 = { flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: nativeDefault.space.PX_8, paddingHorizontal: nativeDefault.space.PX_10, paddingVertical: nativeDefault.space.PX_6 };
obj5 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_4 };
size2 = { width: nativeDefault.space.PX_24, height: nativeDefault.space.PX_24, alignItems: "center", justifyContent: "center", borderRadius: nativeDefault.radii.xs };
let closure_12 = createStyles(obj);
size = size_mod;
let result = size.fileFinishedImporting("modules/conjure/chat/native/ConjureNativeVideoAttachment.tsx");

export default function ConjureNativeVideoAttachment(projectId) {
  let DownloadIcon;
  let MaximizeIcon;
  let PlayIcon;
  let closure_4;
  let first;
  let formatToPlainString;
  let intl2;
  let intl3;
  let items6;
  let items7;
  let items8;
  let mintAndPlay;
  let minting;
  let obj11;
  let obj12;
  let obj14;
  let obj15;
  let obj19;
  let obj5;
  let obj8;
  let onFallback;
  let onGone;
  let src;
  let tbvgaB;
  let tmp16Result2;
  let tmp21;
  let tmp5Result;
  projectId = projectId.projectId;
  const attachment = projectId.attachment;
  _slicedToArray = undefined;
  mintAndPlay = undefined;
  ({ onGone, onFallback } = projectId);
  let tmp = closure_12();
  const id = attachment.id;
  const name = attachment.name;
  size = attachment.size;
  const ref = mintAndPlay.useRef(null);
  [first, _slicedToArray] = mintAndPlay.useState(false);
  let obj = projectId(id[7]);
  const conjureNativeMediaUrl = obj.useConjureNativeMediaUrl({ projectId, attachmentId: id, onGone, onFallback });
  ({ src, minting, mintAndPlay } = conjureNativeMediaUrl);
  const handlePlaybackError = conjureNativeMediaUrl.handlePlaybackError;
  const recordProgress = conjureNativeMediaUrl.recordProgress;
  const consumeResumeTime = conjureNativeMediaUrl.consumeResumeTime;
  const cancel = conjureNativeMediaUrl.cancel;
  const resetPosition = conjureNativeMediaUrl.resetPosition;
  const items = [mintAndPlay];
  const items1 = [cancel, projectId, attachment];
  const callback = mintAndPlay.useCallback(ref(function*(arg0, value) {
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
            c1 = 1;
            c2 = 1;
            const obj4 = { value: mintAndPlay(), done: false };
            return obj4;
          }
        } else if (arg0 === 1) {
          c2 = 3;
          throw value;
        } else if (arg0 === 2) {
          c2 = 3;
          const obj = { value, done: true };
          return obj;
        } else {
          if (null != value) {
            closure_128_4(true);
          }
          c2 = 3;
          return { value: "JSON", done: null };
        }
      } catch (tmp9) {
        c2 = 3;
        throw tmp9;
      }
    }
  }), items);
  const items2 = [projectId, id];
  const callback1 = mintAndPlay.useCallback(() => {
    cancel();
    closure_4(false);
    const obj = openConjureNativeImages;
    const result = obj.openConjureNativeVideo(projectId, attachment);
  }, items1);
  const items3 = [consumeResumeTime];
  const callback2 = mintAndPlay.useCallback(() => {
    const obj = openConjureNativeImages;
    const result = obj.openConjureNativeAttachment(projectId, id, { download: true });
  }, items2);
  const items4 = [recordProgress];
  const callback3 = mintAndPlay.useCallback((duration) => {
    const tmp = consumeResumeTime(duration.duration);
    if (null != tmp) {
      const current = ref.current;
      if (current != null) {
        current.seek(tmp);
      }
    }
  }, items3);
  const callback4 = mintAndPlay.useCallback((currentTime) => {
    recordProgress(currentTime.currentTime);
  }, items4);
  [][0] = handlePlaybackError;
  let obj2 = { style: tmp.card, children: null };
  let obj3 = { style: tmp.stage, children: null };
  if (first) {
    let tmp16Result;
    let tmp26;
    if (null != src) {
      let obj4 = { ref, source: obj5, controls: true, paused: false, resizeMode: "contain", onLoad: callback3, onProgress: callback4, onEnd: resetPosition, onError: tmp13, style: tmp.video };
      obj5 = { uri: src };
      tmp16Result = tmp16(attachment(tmp6[9]), obj4);
      tmp26 = attachment;
    }
    obj3.children = tmp16Result;
    const items5 = [cancel(consumeResumeTime, obj3), ];
    const obj6 = { style: tmp.footer, children: items6 };
    const obj7 = { style: tmp.name, children: cancel(projectId(id[13]).Text, obj8) };
    obj8 = { variant: "body-xs/medium", color: "text-default", lineClamp: 1, children: name };
    items6 = [cancel(consumeResumeTime, obj7), ];
    const obj9 = { style: tmp.actions, children: items7 };
    const obj10 = { style: tmp.actionButton, onPress: callback1, accessibilityRole: "button", accessibilityLabel: intl2.formatToPlainString(tmp26(id[11])["1wFFRD"], obj11), children: cancel(MaximizeIcon, obj12) };
    intl2 = tmp5(tmp6[10]).intl;
    obj11 = { name };
    obj12 = { size: "xs", color: tmp26(id[6]).colors.ICON_MUTED };
    MaximizeIcon = tmp5(tmp6[15]).MaximizeIcon;
    items7 = [cancel(recordProgress, obj10), ];
    const obj13 = { style: tmp.actionButton, onPress: callback2, accessibilityRole: "button", accessibilityLabel: intl3.formatToPlainString(tmp26(id[11])["g5+7Vs"], obj14), children: cancel(DownloadIcon, obj15) };
    intl3 = tmp5(tmp6[10]).intl;
    obj14 = { name };
    obj15 = { size: "xs", color: tmp26(id[6]).colors.ICON_MUTED };
    DownloadIcon = tmp5(tmp6[16]).DownloadIcon;
    items7[1] = cancel(recordProgress, obj13);
    items6[1] = closure_11(consumeResumeTime, obj9);
    items5[1] = closure_11(consumeResumeTime, obj6);
    obj2.children = items5;
    return closure_11(consumeResumeTime, obj2);
  }
  const obj16 = { style: tmp.playTrigger, onPress: callback, disabled: minting, accessibilityRole: "button", accessibilityLabel: formatToPlainString(tbvgaB, { name }), accessibilityState: { disabled: minting, busy: minting }, children: tmp16Result2 };
  const intl = tmp5(tmp6[10]).intl;
  formatToPlainString = intl.formatToPlainString;
  const tmp19 = attachment(id[11]);
  const tmp17 = recordProgress;
  if (minting) {
    tbvgaB = tmp19.tbvgaB;
    tmp21 = tmp18;
  } else {
    tbvgaB = tmp19["b+Wa7A"];
    tmp21 = tmp18;
  }
  if (minting) {
    tmp16Result2 = tmp16(handlePlaybackError, { size: "small" });
  } else {
    const obj17 = { children: items8 };
    const obj18 = { style: tmp.playBadge, children: cancel(PlayIcon, obj19) };
    obj19 = { size: "sm", color: tmp21(id[6]).colors.ICON_STRONG };
    PlayIcon = tmp5(tmp6[12]).PlayIcon;
    items8 = [cancel(consumeResumeTime, obj18), ];
    const obj20 = { variant: "body-xs/normal", color: "text-muted", tabularNumbers: true, children: tmp5Result.formatConjureAttachmentSize(size) };
    const Text = tmp5(tmp6[13]).Text;
    tmp5Result = projectId(id[14]);
    items8[1] = cancel(Text, obj20);
    tmp16Result2 = tmp14(closure_10, obj17);
  }
  tmp16Result = tmp16(tmp17, obj16);
  tmp26 = tmp21;
};
