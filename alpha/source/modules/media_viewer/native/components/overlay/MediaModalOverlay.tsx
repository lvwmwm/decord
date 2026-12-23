// Module ID: 15174
// Function ID: 15175
// Name: MediaModalOverlay
// Dependencies: [32, 19, 17, 21, 5398, 575, 7790, 13039, 1114, 15175, 14917, 15176, 15177, 15178, 9107, 10089, 9134, 1383, 5911, 15179, 9137, 15181, 1662, 15185, 9106, 15186, 15187, 15180, 9104, 9109, 2]
// Exports: default

// Module 15174 (MediaModalOverlay)
import nativeDefault from "native" /* 575 */;
import intl2 from "intl" /* 1114 */;
import PlatformUtils from "PlatformUtils" /* 1383 */;
import _modDef1662 from "module_1662" /* 1662 */;
import VisualEffectViewDefault from "VisualEffectView" /* 5911 */;
import common_SafeAreaView from "common/SafeAreaView" /* 7790 */;
import useMediaViewerSources from "useMediaViewerSources" /* 9104 */;
import useVideoControls from "useVideoControls" /* 9106 */;
import MediaPlayerMuteManager from "MediaPlayerMuteManager" /* 9107 */;
import MediaSourceUtil from "MediaSourceUtil" /* 9109 */;
import useMediaViewerSyncer from "useMediaViewerSyncer" /* 9134 */;
import MediaViewerDimensionsContext from "MediaViewerDimensionsContext" /* 9137 */;
import useMediaModalFooterAction from "useMediaModalFooterAction" /* 10089 */;
import TouchableHitBoxDefault from "TouchableHitBox" /* 13039 */;
import useOverlayLayoutDriver from "useOverlayLayoutDriver" /* 15178 */;
import MediaViewerThumbnailsDefault from "MediaViewerThumbnails" /* 15179 */;
import MediaModalOverlayHeader from "MediaModalOverlayHeader" /* 15181 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5398 */;
import size from "module_2" /* 2 */;

let c9;
let metroImportAll;
let metroImportDefault;
let obj2;
let obj3;
let rect;
let tmp24;
const MediaModalOverlayAltTextDefault = tmp24(15185);
function OverlayMuteButton(isMuted) {
  let stringResult;
  isMuted = isMuted.isMuted;
  const onToggleMute = isMuted.onToggleMute;
  const tmp = closure_10();
  const SafeAreaPaddingView = common_SafeAreaView.SafeAreaPaddingView;
  const tmp5 = TouchableHitBoxDefault;
  const intl = intl2.intl;
  const string = intl.string;
  const t = intl2.t;
  if (isMuted) {
    stringResult = string(t.YqAjXy);
  } else {
    stringResult = string(t.w4m945);
  }
  const obj = { accessibilityRole: "button", accessibilityLabel: stringResult, source: importDefault(isMuted ? 15175 : 14917), color: nativeDefault.unsafe_rawColors.WHITE, onPress: onToggleMute, style: tmp.overlayButton, iconStyle: tmp.overlayButtonIcon };
  const rect = { left: true, right: true, children: tmp2(tmp5, obj) };
  return metroImportDefault(SafeAreaPaddingView, rect);
}
function OverlayObscureToggleButton(arg0) {
  let intl;
  let onToggleObscure;
  let spoilerActive;
  ({ spoilerActive, onToggleObscure } = arg0);
  const tmp = closure_10();
  const SafeAreaPaddingView = common_SafeAreaView.SafeAreaPaddingView;
  const obj = { accessibilityRole: "button", accessibilityLabel: intl.string(intl2.t.UIsxUw), source: importDefault(spoilerActive ? 15176 : 15177), color: nativeDefault.unsafe_rawColors.WHITE, onPress: onToggleObscure, style: null, iconStyle: null };
  const tmp5 = TouchableHitBoxDefault;
  intl = intl2.intl;
  const rect = { left: true, right: true, children: metroImportDefault(tmp5, obj) };
  ({ overlayButton: obj.style, overlayButtonIcon: obj.iconStyle } = tmp);
  return metroImportDefault(SafeAreaPaddingView, rect);
}
function MediaModalOverlay(getVideoControls) {
  let flag;
  let index;
  let source;
  ({ source, index } = getVideoControls);
  const videoControls = getVideoControls.getVideoControls(index, source);
  const tmp2 = videoControls(9106)(index, source, videoControls);
  let obj = index(15180);
  const items = [index];
  const first = _slicedToArray(obj.useMediaItemSpoilerState(index), 1)[0];
  const items1 = [videoControls];
  const callback = react.useCallback(() => {
    const obj = useMediaViewerSources;
    return obj.toggleSpoiler(index);
  }, items);
  const effect = react.useEffect(() => {
    const obj = useVideoControls;
    const result = obj.setVideoStateControls(videoControls);
  }, items1);
  const obj2 = { slider: tmp2, source, obscure: flag, spoilerActive: first, toggleObscure: callback };
  const merged = Object.assign(getVideoControls);
  flag = source.obscure;
  const tmp6 = closure_7;
  const tmp7 = closure_13;
  if (flag == null) {
    flag = false;
  }
  return tmp6(tmp7, obj2);
}
const StyleSheet = react_native.StyleSheet;
let View = react_native.View;
({ jsx: metroImportDefault, jsxs: metroImportAll, Fragment: c9 } = Fragment);
let createStyles = createStyles_mod;
let obj = { portraitFooterButtons: obj2, invisibleFooter: obj3, overlayIcons: rect, overlayButtonIcon: { width: 20, height: 20 }, overlayButton: { width: 32, height: 32, backgroundColor: "rgba(0, 0, 0, 0.7)", borderRadius: 16 } };
obj2 = { top: undefined, backgroundColor: "transparent" };
createStyles = createStyles.createStyles;
let merged = Object.assign(StyleSheet.absoluteFillObject);
obj3 = { paddingBottom: nativeDefault.space.PX_8 };
rect = { position: "absolute", top: -40, right: 8, display: "flex", flexDirection: "row", gap: nativeDefault.space.PX_4 };
let closure_10 = createStyles(obj);
let closure_13 = react.memo(function MediaModalOverlayMemo(arg0) {
  let contextIcon;
  let contextName;
  let disableDownload;
  let disableMediaOverlayButton;
  let disableMediaOverlayFooter;
  let entranceAnimationDriver;
  let items;
  let items2;
  let items3;
  let items4;
  let obscure;
  let onClose;
  let overlayEnabled;
  let shareable;
  let slider;
  let source;
  let spoilerActive;
  let syncer;
  let tmp21Result;
  let tmp23Result5;
  let tmp7;
  let tmp8;
  let toggleObscure;
  ({ slider, onClose, syncer, source, obscure } = arg0);
  ({ overlayEnabled, entranceAnimationDriver, disableDownload, disableMediaOverlayButton, disableMediaOverlayFooter, shareable, contextName, contextIcon, spoilerActive, toggleObscure } = arg0);
  const tmp = closure_10();
  const obj = useOverlayLayoutDriver;
  const overlayLayoutDriver = obj.useOverlayLayoutDriver();
  const obj2 = useOverlayLayoutDriver;
  const footerLayoutAnimation = obj2.useFooterLayoutAnimation(overlayLayoutDriver);
  [tmp7, tmp8] = react.useState(false);
  _slicedToArray(react.useState(false), 2);
  const obj3 = MediaPlayerMuteManager;
  const mediaPlayerMutedStore = obj3.useMediaPlayerMutedStore((isMuted) => isMuted.isMuted);
  const obj4 = useMediaModalFooterAction;
  const mediaModalFooterActionStore = obj4.useMediaModalFooterActionStore((footerAction) => footerAction.footerAction);
  const obj5 = useMediaViewerSyncer;
  const hasThumbnails = obj5.useHasThumbnails(syncer);
  if (null != slider) {
    const rect = { bottom: true, left: true, right: true, style: { paddingTop: 8 }, children: items };
    const SafeAreaPaddingView = tmp2(7790).SafeAreaPaddingView;
    const tmp2Result = PlatformUtils;
    let isIOSResult = tmp2Result.isIOS();
    const tmp13 = metroImportAll;
    if (isIOSResult) {
      const obj6 = { blurTheme: "dark", style: StyleSheet.absoluteFill };
      isIOSResult = metroImportDefault(VisualEffectViewDefault, obj6);
    }
    items = [isIOSResult, slider, ];
    let tmp18 = null;
    if (hasThumbnails) {
      const obj7 = { syncer };
      tmp18 = metroImportDefault(MediaViewerThumbnailsDefault, obj7);
    }
    items[2] = tmp18;
    tmp23Result5 = tmp13(SafeAreaPaddingView, rect);
  } else {
    tmp23Result5 = null;
  }
  const tmp2Result2 = MediaViewerDimensionsContext;
  const height = tmp2Result2.useMediaViewerDimensions().height;
  const items1 = [, ];
  const obj8 = { animationDriver: overlayLayoutDriver, disableDownload, disableMediaOverlayButton, source, shareable, contextName, contextIcon, onClose, channelId: source.channelId };
  items1[0] = metroImportDefault(MediaModalOverlayHeader.MediaModalOverlayHeader, obj8);
  const obj9 = { style: items2, children: items3 };
  items2 = [tmp.portraitFooterButtons, footerLayoutAnimation];
  let tmp23Result = !tmp7;
  View = _modDef1662.View;
  const tmp22 = React4;
  if (!tmp7) {
    const obj10 = { description: source.description };
    tmp23Result = tmp23(MediaModalOverlayAltTextDefault, obj10);
  }
  items3 = [tmp23Result, , ];
  if (null != slider) {
    let tmp23Result3 = null != slider;
    const obj11 = { style: tmp.overlayIcons, children: items4 };
    const tmp27 = View;
    if (tmp23Result3) {
      const obj12 = { isMuted: mediaPlayerMutedStore, onToggleMute: useVideoControls.toggleMuted };
      tmp23Result3 = tmp23(OverlayMuteButton, obj12);
    }
    items4 = [tmp23Result3, ];
    let tmp23Result4 = null;
    if (obscure) {
      const obj13 = { spoilerActive, onToggleObscure: toggleObscure };
      tmp23Result4 = tmp23(OverlayObscureToggleButton, obj13);
    }
    items4[1] = tmp23Result4;
    tmp21Result = tmp21(tmp27, obj11);
  } else {
    tmp21Result = null;
  }
  items3[1] = tmp21Result;
  if (null != mediaModalFooterActionStore) {
    const obj14 = { footerAction: mediaModalFooterActionStore, sliderElement: slider, syncer };
    tmp23Result5 = tmp23(tmp2(15186).MediaModalOverlayFooterAction, obj14);
  } else if (disableMediaOverlayFooter) {
    const obj15 = { bottom: true, style: tmp.invisibleFooter };
    tmp23Result5 = tmp23(tmp2(7790).SafeAreaPaddingView, obj15);
  } else if (height >= 600) {
    const obj16 = { sliderElement: slider, syncer, guildId: null, channelId: null, messageId: null, onClose, onFullViewToggled: tmp8, overlayEnabled, entranceAnimationDriver };
    ({ guildId: obj17.guildId, channelId: obj17.channelId, messageId: obj17.messageId } = source);
    tmp23Result5 = tmp23(tmp2(15187).MediaModalOverlayFooter, obj16);
  }
  const obj18 = { children: items1 };
  items3[2] = tmp23Result5;
  items1[1] = metroImportAll(View, obj9);
  return metroImportAll(tmp22, obj18);
});
let result = size.fileFinishedImporting("modules/media_viewer/native/components/overlay/MediaModalOverlay.tsx");

export default function MediaModalOverlayGuard(onIndexChange) {
  onIndexChange = onIndexChange.onIndexChange;
  let tmp = null;
  const merged = Object.assign(onIndexChange, Object.assign({ onIndexChange: 0 }));
  const syncer = merged.syncer;
  const obj = MediaSourceUtil;
  const tmp3 = _slicedToArray(obj.useSelectedMediaSource(syncer), 2);
  const first = tmp3[0];
  const items = [first, onIndexChange];
  const effect = react.useEffect(() => {
    if (onIndexChange != null) {
      tmp(first);
    }
  }, items);
  if (null != tmp3[1]) {
    const obj2 = { source: tmp3[1], index: first };
    const merged1 = Object.assign(merged);
    tmp = metroImportDefault(MediaModalOverlay, obj2);
  }
  return tmp;
};
