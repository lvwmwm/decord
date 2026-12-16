// Module ID: 9019
// Function ID: 9020
// Name: MediaModal
// Dependencies: [19, 17, 9020, 2125, 1071, 21, 8991, 9021, 8993, 504, 1382, 8996, 8999, 9026, 9028, 9029, 2025, 9059, 5742, 5743, 5740, 9061, 2126, 14868, 8994, 14887, 14889, 14894, 14898, 14899, 2]
// Exports: default

// Module 9019 (MediaModal)
import Fragment from "Fragment" /* 21 */;
import Constants from "Constants" /* 1071 */;
import PlatformUtils from "PlatformUtils" /* 1382 */;
import asyncRequire from "asyncRequire" /* 2126 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5740 */;
import HapticUtils from "HapticUtils" /* 5742 */;
import haptics_HapticFeedbackTypesDefault from "haptics/HapticFeedbackTypes" /* 5743 */;
import useVideoControls from "useVideoControls" /* 8993 */;
import MediaSourceUtil from "MediaSourceUtil" /* 8996 */;
import MediaModalPortal from "MediaModalPortal" /* 8999 */;
import MediaModalTiktok from "MediaModalTiktok" /* 9026 */;
import MediaModalWebVideoFile from "MediaModalWebVideoFile" /* 9028 */;
import common_Video from "common/Video" /* 9029 */;
import MediaModalOverlayDefault from "MediaModalOverlay" /* 14868 */;
import MediaModalYoutubeDefault from "MediaModalYoutube" /* 14887 */;
import MediaModalWebEmbedDefault from "MediaModalWebEmbed" /* 14889 */;
import MediaModalVideoDefault from "MediaModalVideo" /* 14894 */;
import MediaModalImageDefault from "MediaModalImage" /* 14898 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import AppFreezeStore from "AppFreezeStore" /* 9020 */;
import AppStateStore from "AppStateStore" /* 2125 */;
import size_mod from "module_2" /* 2 */;

const MediaModalPortalDefault = MediaModalPortal;
const MediaModalTiktokDefault = MediaModalTiktok;
const MediaModalWebVideoFileDefault = MediaModalWebVideoFile;
let closure_1, fadeDuration;

let hasOwnProperty;
let metroImportDefault;
let metroRequire;
({ Modal: hasOwnProperty, StyleSheet: metroRequire, View: metroImportDefault } = react_native);
const AppStates = Constants.AppStates;
const jsx = Fragment.jsx;
let size = size_mod;
let result = size.fileFinishedImporting("modules/media_viewer/native/components/MediaModal.tsx");

export default function MediaModal(initialIndex) {
  let obj6;
  let onEndReached;
  let onEndReachedThreshold;
  let onStartReached;
  let thumbnailsPerMessage;
  let num = initialIndex.initialIndex;
  const originLayout = initialIndex.originLayout;
  if (num === undefined) {
    num = 0;
  }
  const initialIndexVideoStartTime = initialIndex.initialIndexVideoStartTime;
  let flag = initialIndex.isRNModal;
  if (flag === undefined) {
    flag = false;
  }
  let num2 = initialIndex.swipeVelocityThreshold;
  if (num2 === undefined) {
    num2 = 1000;
  }
  const onClose = initialIndex.onClose;
  const onCloseCallback = initialIndex.onCloseCallback;
  let flag2 = initialIndex.shareable;
  if (flag2 === undefined) {
    flag2 = true;
  }
  const disableDownload = initialIndex.disableDownload;
  const disableMediaOverlayButton = initialIndex.disableMediaOverlayButton;
  const disableMediaOverlayFooter = initialIndex.disableMediaOverlayFooter;
  const contextName = initialIndex.contextName;
  const contextIcon = initialIndex.contextIcon;
  const onIndexChange = initialIndex.onIndexChange;
  ({ onStartReached, onEndReached, onEndReachedThreshold, thumbnailsPerMessage } = initialIndex);
  let MediaViewerSourcesStore = num(onCloseCallback[6]).MediaViewerSourcesStore;
  const field = MediaViewerSourcesStore.useField("sources");
  const MediaViewerSourcesStore2 = num(onCloseCallback[6]).MediaViewerSourcesStore;
  const field1 = MediaViewerSourcesStore2.useField("firstIndex");
  let obj = num(onCloseCallback[7]);
  const mediaViewerSyncer = obj.useMediaViewerSyncer({ sources: field, firstIndex: field1, initialIndex: num, onStartReached, onEndReached, onEndReachedThreshold, thumbnailsPerMessage });
  let obj2 = num(onCloseCallback[8]);
  const videoStateStore = obj2.useVideoStateStore((paused) => paused.paused);
  const items = [onCloseCallback, onClose];
  let callback = flag2.useCallback(() => {
    if (onClose != null) {
      tmp();
    }
    if (onCloseCallback != null) {
      tmp3();
    }
  }, items);
  const effect = flag2.useEffect(() => () => {
    const MediaViewerSourcesStore = num(onCloseCallback[6]).MediaViewerSourcesStore;
    MediaViewerSourcesStore.resetState();
  }, []);
  let obj3 = num(onCloseCallback[9]);
  const items1 = [contextIcon];
  const stateFromStores = obj3.useStateFromStores(items1, () => contextIcon.getState());
  const ref = flag2.useRef(stateFromStores);
  const ref2 = flag2.useRef(videoStateStore);
  const id = flag2.useId();
  const items2 = [id];
  const effect1 = flag2.useEffect(() => {
    let key;
    let state = AppFreezeStore.getState();
    let obj = { lockEnabled: true, key: id };
    let freezeLock = state.requestFreezeLock(obj);
    return () => {
      const state = contextName.getState();
      const obj = { lockEnabled: false, key };
      const freezeLock = state.requestFreezeLock(obj);
    };
  }, items2);
  const items3 = [stateFromStores, videoStateStore];
  const effect2 = flag2.useEffect(() => {
    const obj = PlatformUtils;
    if (obj.isIOS()) {
      if (ref.current !== stateFromStores) {
        if (AppStates.BACKGROUND === stateFromStores) {
          ref2.current = videoStateStore;
          const tmpResult = useVideoControls;
          tmpResult.setPausedState(true);
        } else if (AppStates.ACTIVE === stateFromStores) {
          const tmp6 = ref2.current || ref.current !== AppStates.BACKGROUND;
          if (!tmp6) {
            const tmpResult2 = useVideoControls;
            tmpResult2.setPausedState(false);
          }
        }
        ref2.current = videoStateStore;
        ref.current = stateFromStores;
      }
    }
  }, items3);
  const ref3 = flag2.useRef({});
  const callback1 = flag2.useCallback((arg0, portal) => {
    const obj = MediaSourceUtil;
    const videoSourceType = obj.getVideoSourceType(portal);
    const combined = "" + portal + "_" + arg0;
    if (null != ref3.current[combined]) {
      return ref3.current[combined];
    } else {
      let portalControls;
      if (MediaSourceUtil.VideoSourceType.PORTAL === videoSourceType) {
        const tmpResult = MediaModalPortal;
        portalControls = tmpResult.createPortalControls(portal.portal);
      } else if (MediaSourceUtil.VideoSourceType.TIKTOK_IFRAME === videoSourceType) {
        const tmpResult4 = MediaModalTiktok;
        portalControls = tmpResult4.createTiktokVideoControls();
      } else if (MediaSourceUtil.VideoSourceType.WEB_FILE_IFRAME === videoSourceType) {
        const tmpResult5 = MediaModalWebVideoFile;
        portalControls = tmpResult5.createWebFileVideoControls();
      } else {
        const tmpResult6 = common_Video;
        portalControls = tmpResult6.createVideoControls(tmp(8993).setPausedState);
      }
      tmp5.current[combined] = portalControls;
      return portalControls;
    }
  }, []);
  const ref4 = flag2.useRef({});
  const items4 = [callback1, num, initialIndexVideoStartTime];
  const callback2 = flag2.useCallback((arg0, arg1, oldOnLoad) => {
    let closure_0 = oldOnLoad;
    if (arg0 === closure_0) {
      const tmp = closure_1;
      if (null != closure_1) {
        const tmp4 = ref4.current[arg0];
        const tmp3 = ref4;
        if (null != tmp4) {
          if (tmp4.oldOnLoad === oldOnLoad) {
            return tmp4.callback;
          }
        }
        function callback() {
          if (null != initialIndexVideoStartTime) {
            closure_1.seek(tmp);
            if (oldOnLoad != null) {
              tmp4();
            }
          }
        }
        closure_1 = callback1(arg0, arg1);
        const obj = { callback, oldOnLoad };
        tmp3.current[arg0] = obj;
        return callback;
      }
    }
    return oldOnLoad;
  }, items4);
  const effect3 = flag2.useEffect(() => {
    let obj = onClose(onCloseCallback[16]);
    const result = obj.clearCurrentFocusAndDismissKeyboard();
    const obj2 = num(onCloseCallback[17]);
    obj2.unlockOrientation({ unlockAfterRotatingToPreviousLock: false });
    return () => {
      const obj = num(onCloseCallback[17]);
      return obj.lockOrientationForiOS();
    };
  }, []);
  const items5 = [disableDownload, flag2, mediaViewerSyncer];
  const items6 = [mediaViewerSyncer, callback1, flag2, disableDownload, disableMediaOverlayButton, disableMediaOverlayFooter, contextName, contextIcon, onIndexChange];
  const callback3 = flag2.useCallback(() => {
    if (flag2) {
      const obj = MediaSourceUtil;
      const selectedMediaSource = obj.getSelectedMediaSource(mediaViewerSyncer);
      const tmp3 = dependencyMap;
      if (null != selectedMediaSource) {
        const tmp2Result = HapticUtils;
        const result = tmp2Result.triggerHapticFeedback(haptics_HapticFeedbackTypesDefault.IMPACT_LIGHT);
        const obj2 = { source: selectedMediaSource, disableDownload, shareable: tmp };
        const obj3 = ActionSheetActionCreatorsDefault;
        obj3.openLazy(asyncRequire(9061, tmp3.paths), "MediaShareActionSheet", obj2);
      }
    }
  }, items5);
  const callback4 = flag2.useCallback((onClose, overlayEnabled, entranceAnimationDriver) => jsx(MediaModalOverlayDefault, { entranceAnimationDriver, syncer: mediaViewerSyncer, getVideoControls: callback1, onClose, shareable: flag2, disableDownload, disableMediaOverlayButton, disableMediaOverlayFooter, contextName, contextIcon, overlayEnabled, onIndexChange }), items6);
  const obj4 = num(onCloseCallback[24]);
  const mediaPlayerMutedStore = obj4.useMediaPlayerMutedStore((isMuted) => isMuted.isMuted);
  const items7 = [callback1, callback2, mediaPlayerMutedStore, videoStateStore];
  let tmp18 = mediaViewerSyncer;
  const callback5 = flag2.useCallback((fadeDuration) => {
    let index;
    let key;
    let onError;
    let onLoad;
    let onLoadStart;
    let onToggleOverlay;
    let pointerEvents;
    let source;
    let style;
    let tmp18;
    let visible;
    ({ index, key, onError, onLoad, onLoadStart, onToggleOverlay, pointerEvents, source, style, visible } = fadeDuration);
    let hasSpoiler = !visible;
    fadeDuration = fadeDuration.fadeDuration;
    if (visible) {
      hasSpoiler = fadeDuration.hasSpoiler;
    }
    if (!hasSpoiler) {
      hasSpoiler = videoStateStore;
    }
    const obj = MediaSourceUtil;
    const videoSourceType = obj.getVideoSourceType(source);
    if (videoSourceType === MediaSourceUtil.VideoSourceType.WEB_FILE_IFRAME) {
      if (null != source.videoURI) {
        size = { uri: null, width: null, height: null };
        ({ videoURI: obj11.uri, width: obj11.width, height: obj11.height } = source);
        MediaModalWebVideoFileDefault;
        return <tmp27 key={key} onError={onError} onLoad={onLoad} onLoadStart={onLoadStart} onToggleOverlay={onToggleOverlay} visible={visible} style={style} source={size} controls={callback1(index, source)} />;
      }
    }
    if (null != source.portal) {
      const tmp2Result = MediaModalPortal;
      if (!tmp2Result.isPortalExpired(source.portal)) {
        return jsx(MediaModalPortalDefault, { onLoad, pointerEvents, portal: source.portal, paused: hasSpoiler, muted: mediaPlayerMutedStore || true === source.isGIFV, style }, key);
      }
    }
    if (null != source.embedURI) {
      if (!source.isGIFV) {
        const embedProviderName = source.embedProviderName;
        if ("TikTok" === embedProviderName) {
          const size1 = { uri: null, width: null, height: null };
          ({ embedURI: obj7.uri, width: obj7.width, height: obj7.height } = source);
          MediaModalTiktokDefault;
          return <tmp12 key={key} onError={onError} onLoad={onLoad} onLoadStart={onLoadStart} onToggleOverlay={onToggleOverlay} visible={visible} style={style} source={size1} controls={callback1(index, source)} />;
        } else if ("YouTube" === embedProviderName) {
          const size2 = { uri: null, width: null, height: null };
          ({ embedURI: obj5.uri, width: obj5.width, height: obj5.height } = source);
          return jsx(MediaModalYoutubeDefault, { onError, onLoad, onLoadStart, onToggleOverlay, visible, style, source: size2 }, key);
        } else if (null == source.videoURI) {
          const size3 = { uri: null, width: null, height: null };
          ({ embedURI: obj13.uri, width: obj13.width, height: obj13.height } = source);
          return jsx(MediaModalWebEmbedDefault, { provider: source.embedProviderName, onError, onLoad, onLoadStart, onToggleOverlay, visible, style, source: size3 }, key);
        }
      }
    }
    if (null != source.videoURI) {
      MediaModalVideoDefault;
      const _HermesInternal2 = HermesInternal;
      tmp18 = <tmp21 key={"" + key + ":" + source.videoURI} controls={callback1(index, source)} index={index} muted={tmp} onError={onError} onLoad={callback2(index, source, onLoad)} onLoadingVisible={onLoadStart} paused={hasSpoiler} source={source} style={style} />;
    } else {
      const _HermesInternal = HermesInternal;
      MediaModalImageDefault;
      tmp18 = <tmp16 key={"" + key + ":" + source.uri} fadeDuration={fadeDuration} index={index} onError={onError} onLoad={onLoad} onLoadingVisible={onLoadStart} pointerEvents={pointerEvents} source={source} style={style} />;
    }
    return tmp18;
  }, items7);
  const tmp19 = mediaViewerSyncer(initialIndexVideoStartTime(onCloseCallback[29]), { originLayout, swipeVelocityThreshold: num2, onClose: callback, onLongPress: callback3, syncer: mediaViewerSyncer, renderMedia: callback5, renderOverlay: callback4 });
  let tmp18Result = tmp19;
  if (flag) {
    const obj5 = { transparent: true, animationType: "none", visible: true, onRequestClose: callback, statusBarTranslucent: true, children: tmp18(disableMediaOverlayFooter, obj6) };
    obj6 = { style: disableMediaOverlayButton.absoluteFill, children: tmp19 };
    tmp18Result = tmp18(disableDownload, obj5);
  }
  return tmp18Result;
};
