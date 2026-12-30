// Module ID: 19761
// Function ID: 19762
// Name: ConjureNativeAudioAttachment
// Dependencies: [5, 32, 19, 17, 21, 5398, 575, 19762, 19760, 11211, 1114, 4499, 5926, 11167, 6137, 8273, 9119, 8140, 19763, 9143, 2]
// Exports: default

// Module 19761 (ConjureNativeAudioAttachment)
import nativeDefault from "native" /* 575 */;
import openConjureNativeImages from "openConjureNativeImages" /* 11211 */;
import conjureAudioWaveformUtils from "conjureAudioWaveformUtils" /* 19762 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react_mod from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5398 */;
import size_mod from "module_2" /* 2 */;

let c2, c3;

let c9;
let metroImportAll;
let metroImportDefault;
let metroRequire;
let obj2;
let obj3;
let obj4;
let obj5;
let size;
function notifyNativeAudioPlayback(arg0) {
  for (const item10006 of set) {
    let item10006Result = item10006(arg0);
    continue;
  }
}
let react = react_mod;
({ Pressable: metroRequire, View: metroImportDefault } = react_native);
({ jsx: metroImportAll, jsxs: c9 } = Fragment);
const set = new Set();
let createStyles = createStyles_mod;
let obj = { card: obj2, header: obj3, name: { flex: 1 }, headerMeta: obj4, downloadButton: size, controls: obj5, waveformWrap: { flex: 1, justifyContent: "center" }, hiddenPlayer: { width: 0, height: 0 } };
obj2 = { width: "100%", maxWidth: 320, borderRadius: nativeDefault.radii.md, borderWidth: 1, borderColor: nativeDefault.colors.BORDER_SUBTLE, backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE, paddingHorizontal: nativeDefault.space.PX_12, paddingVertical: nativeDefault.space.PX_10, gap: nativeDefault.space.PX_8 };
createStyles = createStyles.createStyles;
obj3 = { flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: nativeDefault.space.PX_8 };
obj4 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_4 };
size = { width: nativeDefault.space.PX_24, height: nativeDefault.space.PX_24, alignItems: "center", justifyContent: "center", borderRadius: nativeDefault.radii.xs };
obj5 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_10 };
let closure_12 = createStyles(obj);
size = size_mod;
let result = size.fileFinishedImporting("modules/conjure/chat/native/ConjureNativeAudioAttachment.tsx");

export default function ConjureNativeAudioAttachment(projectId) {
  let DownloadIcon;
  let PlayIcon;
  let _undefined;
  let _undefined2;
  let _undefined3;
  let c6;
  let c7;
  let c8;
  let closure_5;
  let formatToPlainStringResult;
  let intl2;
  let items10;
  let items11;
  let items8;
  let items9;
  let mintAndPlay;
  let minting;
  let num3;
  let obj11;
  let obj15;
  let obj18;
  let onFallback;
  let onGone;
  let tmp10;
  let tmp12;
  let tmp13Result;
  let tmp13Result2;
  let tmp28;
  let tmp28Result;
  let tmp8;
  projectId = projectId.projectId;
  const attachment = projectId.attachment;
  let first;
  react = undefined;
  c6 = undefined;
  c7 = undefined;
  c8 = undefined;
  mintAndPlay = undefined;
  let handlePlaybackError;
  ({ onGone, onFallback } = projectId);
  const tmp = handlePlaybackError();
  const id = attachment.id;
  const name = attachment.name;
  size = attachment.size;
  const ref = react.useRef(null);
  const items = [id];
  const memo = react.useMemo(() => {
    const obj = conjureAudioWaveformUtils;
    return obj.buildPlaceholderWaveform(id);
  }, items);
  const combined = "" + projectId + ":" + id;
  const tmp5 = first(react.useState(false), 2);
  first = tmp5[0];
  react = tmp5[1];
  [tmp8, c6] = first(react.useState(false), 2);
  const tmp7 = first(react.useState(false), 2);
  [tmp10, c7] = first(react.useState(undefined), 2);
  const tmp9 = first(react.useState(undefined), 2);
  [tmp12, c8] = first(react.useState(0), 2);
  const tmp11 = first(react.useState(0), 2);
  let closure_9 = react.useRef(0);
  let obj = projectId(ref[8]);
  const conjureNativeMediaUrl = obj.useConjureNativeMediaUrl({ projectId, attachmentId: id, onGone, onFallback });
  const src = conjureNativeMediaUrl.src;
  ({ minting, mintAndPlay } = conjureNativeMediaUrl);
  handlePlaybackError = conjureNativeMediaUrl.handlePlaybackError;
  const recordProgress = conjureNativeMediaUrl.recordProgress;
  const consumeResumeTime = conjureNativeMediaUrl.consumeResumeTime;
  const resetPosition = conjureNativeMediaUrl.resetPosition;
  const cancel = conjureNativeMediaUrl.cancel;
  const items1 = [combined, cancel];
  const effect = react.useEffect(() => {
    function stopOther(arg0) {
      if (arg0 !== combined) {
        ref.current = ref.current + 1;
        cancel();
        closure_1_5(false);
      }
    }
    src.add(stopOther);
    return () => {
      ref.current = ref.current + 1;
      set.delete(stopOther);
    };
  }, items1);
  const items2 = [first, src, mintAndPlay, combined];
  const items3 = [projectId, id];
  const callback = react.useCallback(combined(function*(arg0, value) {
    if (c3 === 2) {
      c3 = 3;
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
        c3 = 2;
        if (0 === c2) {
          if (arg0 === 1) {
            c3 = 3;
            throw value;
          } else if (arg0 === 2) {
            c3 = 3;
            const obj3 = { value, done: true };
            return obj3;
          } else {
            let closure_1 = tmp4;
            let closure_0 = tmp;
            let c0;
            const current = ref.current;
            if (first) {
              ref.current = current + 1;
              closure_5(false);
              c3 = 3;
              const obj4 = { value: undefined, done: true };
              return obj4;
            } else {
              const sum = current + 1;
              ref.current = sum;
              c0 = sum;
              mintAndPlay(combined);
              if (null == src) {
                c2 = 1;
                c3 = 1;
                const obj5 = { value: mintAndPlay(), done: false };
                return obj5;
              }
            }
          }
        } else if (arg0 === 1) {
          c3 = 3;
          throw value;
        } else if (arg0 === 2) {
          c3 = 3;
          const obj = { value, done: true };
          return obj;
        } else {
          c3 = 3;
          return { value: "JSON", done: null };
        }
        closure_129_6(true);
        closure_129_5(true);
        c3 = 3;
        return { value: "JSON", done: null };
      } catch (tmp24) {
        c3 = 3;
        throw tmp24;
      }
    }
  }), items2);
  const items4 = [resetPosition];
  const callback1 = react.useCallback(() => {
    const obj = openConjureNativeImages;
    const result = obj.openConjureNativeAttachment(projectId, id, { download: true });
  }, items3);
  const callback2 = react.useCallback(() => {
    const current = ref.current;
    if (current != null) {
      current.seek(0);
    }
    resetPosition();
    _undefined3(0);
    closure_5(false);
    _undefined(false);
  }, items4);
  const items5 = [handlePlaybackError, combined];
  const items6 = [consumeResumeTime];
  const callback3 = react.useCallback(combined(function*(arg0, value) {
    if (c3 === 2) {
      c3 = 3;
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
      try {
        let c0;
        c3 = 2;
        if (0 === c2) {
          if (arg0 === 1) {
            c3 = 3;
            throw value;
          } else if (arg0 === 2) {
            c3 = 3;
            const obj3 = { value, done: true };
            return obj3;
          } else {
            let closure_1 = tmp;
            let closure_0 = tmp2;
            const sum = ref.current + 1;
            ref.current = sum;
            c0 = sum;
            closure_5(false);
            c2 = 1;
            c3 = 1;
            const obj4 = { value: handlePlaybackError(), done: false };
            return obj4;
          }
        } else if (arg0 === 1) {
          c3 = 3;
          throw value;
        } else if (arg0 === 2) {
          c3 = 3;
          const obj = { value, done: true };
          return obj;
        } else {
          const tmp6 = value && c0 === closure_129_9.current;
          if (tmp6) {
            mintAndPlay(closure_129_3);
            closure_129_6(true);
            closure_129_5(true);
          }
          c3 = 3;
          return { value: "JSON", done: null };
        }
      } catch (tmp24) {
        c3 = 3;
        throw tmp24;
      }
    }
  }), items5);
  const items7 = [recordProgress];
  const callback4 = react.useCallback((duration) => {
    const isFiniteResult = Number.isFinite(duration.duration) && duration.duration > 0;
    if (isFiniteResult) {
      _undefined2(duration.duration);
    }
    const tmp4 = consumeResumeTime(duration.duration);
    if (null != tmp4) {
      const current = ref.current;
      if (current != null) {
        current.seek(tmp4);
      }
      _undefined3(tmp4);
    }
  }, items6);
  let num = 0;
  const callback5 = react.useCallback((currentTime) => {
    if (Number.isFinite(currentTime.currentTime)) {
      recordProgress(currentTime.currentTime);
      _undefined3(currentTime.currentTime);
    }
  }, items7);
  if (null != tmp10) {
    num = 0;
    if (tmp10 > 0) {
      const _Math = Math;
      const _Math2 = Math;
      num = Math.min(1, Math.max(0, tmp12 / tmp10));
    }
  }
  let tmp23;
  if (null != tmp10) {
    let bound = tmp10;
    if (tmp8) {
      const _Math3 = Math;
      bound = Math.max(0, tmp10 - tmp12);
    }
    tmp23 = bound;
  }
  const intl = tmp13(tmp14[10]).intl;
  const formatToPlainString = intl.formatToPlainString;
  const tmp26 = id(ref[11]);
  if (minting) {
    let obj2 = { name };
    formatToPlainStringResult = formatToPlainString(tmp26.g53mTE, obj2);
    tmp28 = tmp25;
  } else if (first) {
    let obj3 = { name };
    formatToPlainStringResult = formatToPlainString(tmp26.pTdlPp, obj3);
    tmp28 = tmp25;
  } else {
    let obj4 = { name };
    formatToPlainStringResult = formatToPlainString(tmp26["tar/j3"], obj4);
    tmp28 = tmp25;
  }
  let obj5 = { style: tmp.card, children: items10 };
  const obj6 = { style: tmp.header, children: items8 };
  items8 = [, ];
  const obj7 = { style: tmp.name, children: c8(projectId(ref[12]).Text, { variant: "body-xs/medium", color: "text-default", lineClamp: 1, children: name }) };
  items8[0] = c8(c7, obj7);
  const obj8 = { style: tmp.headerMeta, children: items9 };
  const obj9 = { variant: "body-xs/normal", color: "text-muted", tabularNumbers: true, children: tmp13Result.formatConjureAttachmentSize(size) };
  const Text = tmp13(tmp14[12]).Text;
  tmp13Result = projectId(ref[13]);
  items9 = [c8(Text, obj9), ];
  const obj10 = { style: tmp.downloadButton, onPress: callback1, accessibilityRole: "button", accessibilityLabel: intl2.formatToPlainString(tmp28(ref[11])["g5+7Vs"], { name }), children: c8(DownloadIcon, obj11) };
  intl2 = tmp13(tmp14[10]).intl;
  obj11 = { size: "xs", color: tmp28(ref[6]).colors.ICON_MUTED };
  DownloadIcon = tmp13(tmp14[14]).DownloadIcon;
  items9[1] = c8(c6, obj10);
  items8[1] = closure_9(c7, obj8);
  items10 = [closure_9(c7, obj6), , ];
  const obj12 = { style: tmp.controls, children: items11 };
  const IconButton = tmp13(tmp14[15]).IconButton;
  if (first) {
    PlayIcon = tmp13(tmp14[16]).PauseIcon;
  } else {
    PlayIcon = tmp13(tmp14[17]).PlayIcon;
  }
  items11 = [, , ];
  const obj13 = { variant: "primary", size: "sm", icon: c8(PlayIcon, { size: "xs" }), loading: minting, disabled: minting, onPress: callback, accessibilityLabel: formatToPlainStringResult };
  items11[0] = c8(IconButton, obj13);
  const obj14 = { style: tmp.waveformWrap, children: c8(tmp28Result, obj15) };
  obj15 = { waveform: memo, height: tmp28(ref[6]).space.PX_24, trimStartRatio: 0, trimEndRatio: num3 };
  num3 = 1;
  tmp28Result = tmp28(ref[18]);
  if (tmp8) {
    num3 = num;
  }
  items11[1] = c8(c7, obj14);
  const obj16 = { variant: "body-xs/normal", color: "text-muted", tabularNumbers: true, children: tmp13Result2.formatAudioClock(tmp23) };
  const Text2 = tmp13(tmp14[12]).Text;
  tmp13Result2 = projectId(ref[7]);
  items11[2] = c8(Text2, obj16);
  items10[1] = closure_9(c7, obj12);
  let tmp31Result = null;
  if (null != src) {
    const obj17 = { ref, source: obj18, paused: !first, onLoad: callback4, onProgress: callback5, onEnd: callback2, onError: callback3, style: tmp.hiddenPlayer };
    obj18 = { uri: src };
    tmp31Result = tmp31(tmp28(tmp14[19]), obj17);
  }
  items10[2] = tmp31Result;
  return closure_9(c7, obj5);
};
