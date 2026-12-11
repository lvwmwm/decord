// Module ID: 8954
// Function ID: 8955
// Name: TextTrackType
// Dependencies: [5, 41, 42, 93, 95, 98, 19, 17, 21, 81, 8955, 5282, 8957, 8958, 8959, 8977]

// Module 8954 (TextTrackType)
import react2 from "react" /* 19 */;
import resolveAssetSourceDefault from "resolveAssetSource" /* 81 */;
import _modDef8955 from "module_8955" /* 8955 */;
import _modDef8957 from "module_8957" /* 8957 */;
import _modDef8958 from "module_8958" /* 8958 */;
import get_ColorPropType from "get ColorPropType" /* 8959 */;
import _modDef8977 from "module_8977" /* 8977 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import _classCallCheck from "_classCallCheck" /* 41 */;
import _createClass from "_createClass" /* 42 */;
import _possibleConstructorReturn from "_possibleConstructorReturn" /* 93 */;
import _getPrototypeOf from "_getPrototypeOf" /* 95 */;
import _inherits from "_inherits" /* 98 */;
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;
import module_5282_mod from "module_5282" /* 5282 */;
import "module_5282";

let Platform;
let arrayOf;
let c10;
let c9;
let closure_12;
let items1;
let items2;
let items3;
let items4;
let items5;
let items6;
let items7;
let items8;
let map1;
let metroImportAll;
let metroImportDefault;
let module_5282;
let obj3;
let obj4;
let obj5;
let obj6;
let obj7;
let obj8;
let oneOf;
let oneOf2;
let oneOf3;
let oneOfType;
let oneOfType2;
let oneOfType3;
let oneOfType4;
let oneOfType5;
let requireNativeComponent;
let shape;
let shape2;
let shape3;
let shape4;
let shape5;
let unpackModuleId;
function _isNativeReflectConstruct() {
  try {
    const _Boolean = Boolean;
    const _Reflect = Reflect;
    const _Boolean2 = Boolean;
    let closure_0 = !valueOf.call(Reflect.construct(Boolean, [], () => {

    }));
    _isNativeReflectConstruct = function _isNativeReflectConstruct() {
      return closure_0;
    };
    return _isNativeReflectConstruct();
  } catch (err) {
  }
}
const Component = react2.Component;
const StyleSheet = react_native.StyleSheet;
({ NativeModules: metroImportDefault, View: metroImportAll, Image: c9, Platform, findNodeHandle: c10, UIManager: unpackModuleId, requireNativeComponent } = react_native);
({ jsx: closure_12, jsxs: map1 } = Fragment);
const base = StyleSheet.create({ base: { overflow: "hidden" } });
class Video {
  constructor(poster) {
    let constructResult;
    let getViewManagerConfig;
    let self = this;
    let tmp = _classCallCheck(this, Video);
    const items = [poster];
    const tmp2 = _getPrototypeOf;
    let obj = _getPrototypeOf(Video);
    const tmp3 = _possibleConstructorReturn;
    if (_isNativeReflectConstruct()) {
      const _Reflect = Reflect;
      constructResult = Reflect.construct(obj, items, tmp2(self).constructor);
    } else {
      constructResult = obj.apply(self, items);
    }
    const tmp3Result = tmp3(self, constructResult);
    tmp3Result.seek = function(seek) {
      if (isNaN(seek)) {
        const _Error = Error;
        const self = this;
        const self2 = this;
        const error = new Error("Specified time is not a number");
        throw error;
      } else {
        const obj = { seek };
        closure_0.setNativeProps(obj);
      }
    };
    tmp3Result.presentFullscreenPlayer = () => {
      closure_0.setNativeProps({ fullscreen: true });
    };
    tmp3Result.dismissFullscreenPlayer = () => {
      closure_0.setNativeProps({ fullscreen: false });
    };
    let closure_0 = _asyncToGenerator(async (arg0) => {
      const _root = arg0;
      let c2 = 0;
      let c1 = 0;
      return (async (arg0, value) => {
        VideoManager = VideoManager.VideoManager;
        await VideoManager.save(_root, closure_2_10(_root._root));
        return value;
      })();
    });
    tmp3Result.save = function(arg0) {
      return closure_0(...arguments);
    };
    tmp3Result.restoreUserInterfaceForPictureInPictureStopCompleted = (restoreUserInterfaceForPIPStopCompletionHandler) => {
      const obj = { restoreUserInterfaceForPIPStopCompletionHandler };
      closure_0.setNativeProps(obj);
    };
    tmp3Result._assignRoot = (_root) => {
      closure_0._root = _root;
    };
    tmp3Result._hidePoster = () => {
      const obj = closure_0;
      if (closure_0.state.showPoster) {
        obj.setState({ showPoster: false });
      }
    };
    tmp3Result._onLoadStart = (nativeEvent) => {
      if (closure_0.props.onLoadStart) {
        const props = tmp.props;
        props.onLoadStart(nativeEvent.nativeEvent);
      }
    };
    tmp3Result._onLoad = (nativeEvent) => {
      if (closure_0.props.onLoad) {
        const props = tmp.props;
        props.onLoad(nativeEvent.nativeEvent);
      }
    };
    tmp3Result._onError = (nativeEvent) => {
      if (closure_0.props.onError) {
        const props = tmp.props;
        props.onError(nativeEvent.nativeEvent);
      }
    };
    tmp3Result._onProgress = (nativeEvent) => {
      if (closure_0.props.onProgress) {
        const props = tmp.props;
        props.onProgress(nativeEvent.nativeEvent);
      }
    };
    tmp3Result._onBandwidthUpdate = (nativeEvent) => {
      if (closure_0.props.onBandwidthUpdate) {
        const props = tmp.props;
        props.onBandwidthUpdate(nativeEvent.nativeEvent);
      }
    };
    tmp3Result._onSeek = (nativeEvent) => {
      if (closure_0.props.onSeek) {
        const props = tmp.props;
        props.onSeek(nativeEvent.nativeEvent);
      }
    };
    tmp3Result._onEnd = (nativeEvent) => {
      if (closure_0.props.onEnd) {
        const props = tmp.props;
        props.onEnd(nativeEvent.nativeEvent);
      }
    };
    tmp3Result._onTimedMetadata = (nativeEvent) => {
      if (closure_0.props.onTimedMetadata) {
        const props = tmp.props;
        props.onTimedMetadata(nativeEvent.nativeEvent);
      }
    };
    tmp3Result._onFullscreenPlayerWillPresent = (nativeEvent) => {
      if (closure_0.props.onFullscreenPlayerWillPresent) {
        const props = tmp.props;
        const result = props.onFullscreenPlayerWillPresent(nativeEvent.nativeEvent);
      }
    };
    tmp3Result._onFullscreenPlayerDidPresent = (nativeEvent) => {
      if (closure_0.props.onFullscreenPlayerDidPresent) {
        const props = tmp.props;
        const result = props.onFullscreenPlayerDidPresent(nativeEvent.nativeEvent);
      }
    };
    tmp3Result._onFullscreenPlayerWillDismiss = (nativeEvent) => {
      if (closure_0.props.onFullscreenPlayerWillDismiss) {
        const props = tmp.props;
        const result = props.onFullscreenPlayerWillDismiss(nativeEvent.nativeEvent);
      }
    };
    tmp3Result._onFullscreenPlayerDidDismiss = (nativeEvent) => {
      if (closure_0.props.onFullscreenPlayerDidDismiss) {
        const props = tmp.props;
        const result = props.onFullscreenPlayerDidDismiss(nativeEvent.nativeEvent);
      }
    };
    tmp3Result._onReadyForDisplay = (nativeEvent) => {
      if (!closure_0.props.audioOnly) {
        closure_0._hidePoster();
      }
      if (closure_0.props.onReadyForDisplay) {
        const props = obj.props;
        props.onReadyForDisplay(nativeEvent.nativeEvent);
      }
    };
    tmp3Result._onPlaybackStalled = (nativeEvent) => {
      if (closure_0.props.onPlaybackStalled) {
        const props = tmp.props;
        props.onPlaybackStalled(nativeEvent.nativeEvent);
      }
    };
    tmp3Result._onPlaybackResume = (nativeEvent) => {
      if (closure_0.props.onPlaybackResume) {
        const props = tmp.props;
        props.onPlaybackResume(nativeEvent.nativeEvent);
      }
    };
    tmp3Result._onPlaybackRateChange = (nativeEvent) => {
      if (closure_0.props.onPlaybackRateChange) {
        const props = tmp.props;
        props.onPlaybackRateChange(nativeEvent.nativeEvent);
      }
    };
    tmp3Result._onExternalPlaybackChange = (nativeEvent) => {
      if (closure_0.props.onExternalPlaybackChange) {
        const props = tmp.props;
        const result = props.onExternalPlaybackChange(nativeEvent.nativeEvent);
      }
    };
    tmp3Result._onAudioBecomingNoisy = () => {
      if (closure_0.props.onAudioBecomingNoisy) {
        const props = closure_0.props;
        props.onAudioBecomingNoisy();
      }
    };
    tmp3Result._onPictureInPictureStatusChanged = (nativeEvent) => {
      if (closure_0.props.onPictureInPictureStatusChanged) {
        const props = tmp.props;
        const result = props.onPictureInPictureStatusChanged(nativeEvent.nativeEvent);
      }
    };
    tmp3Result._onRestoreUserInterfaceForPictureInPictureStop = (arg0) => {
      if (closure_0.props.onRestoreUserInterfaceForPictureInPictureStop) {
        const props = closure_0.props;
        const result = props.onRestoreUserInterfaceForPictureInPictureStop();
      }
    };
    tmp3Result._onAudioFocusChanged = (nativeEvent) => {
      if (closure_0.props.onAudioFocusChanged) {
        const props = tmp.props;
        props.onAudioFocusChanged(nativeEvent.nativeEvent);
      }
    };
    tmp3Result._onBuffer = (nativeEvent) => {
      if (closure_0.props.onBuffer) {
        const props = tmp.props;
        props.onBuffer(nativeEvent.nativeEvent);
      }
    };
    tmp3Result._onGetLicense = (nativeEvent) => {
      const tmp = closure_0;
      if (closure_0.props.drm) {
        const _Function = Function;
        if (tmp.props.drm.getLicense instanceof Function) {
          nativeEvent = nativeEvent.nativeEvent;
          if (nativeEvent) {
            if (nativeEvent.spcBase64) {
              const drm = tmp.props.drm;
              const resolved = Promise.resolve(drm.getLicense(nativeEvent.spcBase64, nativeEvent.contentId, nativeEvent.licenseUrl));
              const nextPromise = resolved.then((result) => {
                if (undefined !== result) {
                  const VideoManager2 = closure_2_7.VideoManager;
                  VideoManager2.setLicenseResult(result, closure_2_10(closure_1_0._root));
                } else if (closure_2_7.VideoManager.setLicenseError) {
                  const VideoManager = closure_2_7.VideoManager;
                  VideoManager.setLicenseError("Empty license result", closure_2_10(closure_1_0._root));
                }
              });
              nextPromise.catch((error) => {
                if (closure_2_7.VideoManager.setLicenseError) {
                  const VideoManager = tmp.VideoManager;
                  VideoManager.setLicenseError(error, closure_2_10(closure_1_0._root));
                }
              });
            }
          }
          if (closure_2_7.VideoManager.setLicenseError) {
            let VideoManager = closure_2_7.VideoManager;
            VideoManager.setLicenseError("No spc received", closure_2_10(tmp._root));
          }
        }
      }
    };
    tmp3Result.getViewManagerConfig = (arg0) => {
      let viewManagerConfig;
      if (getViewManagerConfig.getViewManagerConfig) {
        viewManagerConfig = obj.getViewManagerConfig(arg0);
      } else {
        viewManagerConfig = obj[arg0];
      }
      return viewManagerConfig;
    };
    tmp3Result.state = { showPoster: poster.poster };
    return tmp3Result;
  }
}
_inherits(Video, Component);
const entry = {
  key: "setNativeProps",
  value: function setNativeProps(arg0) {
    const self = this;
    if (this._root) {
      if (self._root.setNativeProps) {
        const _root = self._root;
        _root.setNativeProps(arg0);
      }
    }
    console.warn("Video component not ready for setNativeProps call");
  }
};
let items = [
  entry,
  {
    key: "toTypeString",
    value: function toTypeString(toISOString) {
      if ("object" === typeof toISOString) {
        let toISOStringResult;
        const _Date = Date;
        if (toISOString instanceof Date) {
          toISOStringResult = toISOString.toISOString();
        } else {
          const _JSON = JSON;
          toISOStringResult = JSON.stringify(toISOString);
        }
        return toISOStringResult;
      } else if ("undefined" === typeof toISOString) {
        return "";
      } else {
        return toISOString.toString();
      }
    }
  },
  {
    key: "stringsOnlyObject",
    value: function stringsOnlyObject(headers) {
      const self = this;
      const obj = {};
      const keys = Object.keys(headers);
      const item = keys.forEach((item) => {
        obj[item] = self.toTypeString(headers[item]);
      });
      return obj;
    }
  },
  {
    key: "render",
    value: function render() {
      let ScaleNone;
      let items;
      let items1;
      let obj2;
      let obj8;
      let str5;
      let stringsOnlyObjectResult;
      const self = this;
      const resizeMode = this.props.resizeMode;
      const tmp3 = resolveAssetSourceDefault(this.props.source) || {};
      let str = tmp3.uri;
      const tmp4 = !tmp3.__packager_asset;
      if (!str) {
        str = "";
      }
      let str2 = str;
      const tmp5 = str && str.match(/^\//);
      if (tmp5) {
        const _HermesInternal = HermesInternal;
        str2 = "file://" + str;
      }
      if (!str2) {
        const _console = console;
        console.warn("Trying to load empty source.");
      }
      let tmp9 = !str2;
      if (str2) {
        tmp9 = !str2.match(/^https?:/);
      }
      let tmp10 = !str2;
      if (str2) {
        tmp10 = !str2.match(/^(assets-library|ipod-library|file|content|ms-appx|ms-appdata):/);
      }
      const viewManagerConfig = self.getViewManagerConfig("RNVVideo");
      if (resizeMode === _modDef8955.stretch) {
        ScaleNone = viewManagerConfig.Constants.ScaleToFill;
      } else if (resizeMode === _modDef8955.contain) {
        ScaleNone = viewManagerConfig.Constants.ScaleAspectFit;
      } else if (resizeMode === _modDef8955.cover) {
        ScaleNone = viewManagerConfig.Constants.ScaleAspectFill;
      } else {
        ScaleNone = viewManagerConfig.Constants.ScaleNone;
      }
      const tmp12 = !tmp9;
      const tmp13 = !tmp10;
      const merged = Object.assign({}, self.props);
      const obj = { style: items, resizeMode: ScaleNone, src: obj2, onVideoLoadStart: null, onVideoLoad: null, onVideoError: null, onVideoProgress: null, onVideoSeek: null, onVideoEnd: null, onVideoBuffer: null, onVideoBandwidthUpdate: null, onTimedMetadata: null, onVideoAudioBecomingNoisy: null, onVideoExternalPlaybackChange: null, onVideoFullscreenPlayerWillPresent: null, onVideoFullscreenPlayerDidPresent: null, onVideoFullscreenPlayerWillDismiss: null, onVideoFullscreenPlayerDidDismiss: null, onReadyForDisplay: null, onPlaybackStalled: null, onPlaybackResume: null, onPlaybackRateChange: null, onAudioFocusChanged: null, onAudioBecomingNoisy: null, onGetLicense: merged.drm && merged.drm.getLicense && self._onGetLicense, onPictureInPictureStatusChanged: null, onRestoreUserInterfaceForPictureInPictureStop: null };
      items = [base.base, merged.style];
      obj2 = { uri: str2, isNetwork: tmp12, isAsset: tmp13, shouldCache: tmp4, type: str5, mainVer: tmp3.mainVer || 0, patchVer: tmp3.patchVer || 0, requestHeaders: stringsOnlyObjectResult };
      str5 = tmp3.type;
      const _Object = Object;
      if (!str5) {
        str5 = "";
      }
      if (tmp3.headers) {
        stringsOnlyObjectResult = self.stringsOnlyObject(tmp3.headers);
      } else {
        stringsOnlyObjectResult = {};
      }
      ({ _onLoadStart: obj.onVideoLoadStart, _onLoad: obj.onVideoLoad, _onError: obj.onVideoError, _onProgress: obj.onVideoProgress, _onSeek: obj.onVideoSeek, _onEnd: obj.onVideoEnd, _onBuffer: obj.onVideoBuffer, _onBandwidthUpdate: obj.onVideoBandwidthUpdate, _onTimedMetadata: obj.onTimedMetadata, _onAudioBecomingNoisy: obj.onVideoAudioBecomingNoisy, _onExternalPlaybackChange: obj.onVideoExternalPlaybackChange, _onFullscreenPlayerWillPresent: obj.onVideoFullscreenPlayerWillPresent, _onFullscreenPlayerDidPresent: obj.onVideoFullscreenPlayerDidPresent, _onFullscreenPlayerWillDismiss: obj.onVideoFullscreenPlayerWillDismiss, _onFullscreenPlayerDidDismiss: obj.onVideoFullscreenPlayerDidDismiss, _onReadyForDisplay: obj.onReadyForDisplay, _onPlaybackStalled: obj.onPlaybackStalled, _onPlaybackResume: obj.onPlaybackResume, _onPlaybackRateChange: obj.onPlaybackRateChange, _onAudioFocusChanged: obj.onAudioFocusChanged, _onAudioBecomingNoisy: obj.onAudioBecomingNoisy } = self);
      ({ _onPictureInPictureStatusChanged: obj.onPictureInPictureStatusChanged, _onRestoreUserInterfaceForPictureInPictureStop: obj.onRestoreUserInterfaceForPictureInPictureStop } = self);
      assign(merged, obj);
      const obj4 = { resizeMode: self.props.posterResizeMode || "contain" };
      const merged1 = Object.assign(StyleSheet.absoluteFillObject);
      const obj5 = { style: merged.style, children: items1 };
      const obj6 = { ref: self._assignRoot, style: StyleSheet.absoluteFill };
      const merged2 = Object.assign(merged);
      items1 = [authStore2(closure_16, obj6), ];
      let showPoster = self.state.showPoster;
      const tmp18 = map1;
      const tmp19 = metroImportAll;
      const tmp20 = authStore2;
      if (showPoster) {
        const obj7 = { style: obj4, source: obj8 };
        obj8 = { uri: self.props.poster };
        showPoster = tmp20(React4, obj7);
      }
      items1[1] = showPoster;
      return tmp18(tmp19, obj5);
    }
  }
];
const importDefaultResultResult = _createClass(Video, items);
let obj = { filter: oneOf(items1), filterEnabled: module_5282.bool, src: module_5282.object, seek: oneOfType(items2), fullscreen: module_5282.bool, onVideoLoadStart: module_5282.func, onVideoLoad: module_5282.func, onVideoBuffer: module_5282.func, onVideoError: module_5282.func, onVideoProgress: module_5282.func, onVideoBandwidthUpdate: module_5282.func, onVideoSeek: module_5282.func, onVideoEnd: module_5282.func, onTimedMetadata: module_5282.func, onVideoAudioBecomingNoisy: module_5282.func, onVideoExternalPlaybackChange: module_5282.func, onVideoFullscreenPlayerWillPresent: module_5282.func, onVideoFullscreenPlayerDidPresent: module_5282.func, onVideoFullscreenPlayerWillDismiss: module_5282.func, onVideoFullscreenPlayerDidDismiss: module_5282.func, source: oneOfType2(items3), drm: shape(obj3), minLoadRetryCount: module_5282.number, maxBitRate: module_5282.number, resizeMode: module_5282.string, poster: module_5282.string, posterResizeMode: get_ColorPropType.ImagePropTypes.resizeMode, repeat: module_5282.bool, automaticallyWaitsToMinimizeStalling: module_5282.bool, allowsExternalPlayback: module_5282.bool, selectedAudioTrack: shape2(obj4), selectedVideoTrack: shape3(obj5), selectedTextTrack: shape4(obj6), textTracks: arrayOf(shape5(obj7)), paused: module_5282.bool, muted: module_5282.bool, volume: module_5282.number, bufferConfig: module_5282.shape(obj8), stereoPan: module_5282.number, rate: module_5282.number, pictureInPicture: module_5282.bool, playInBackground: module_5282.bool, preferredForwardBufferDuration: module_5282.number, playWhenInactive: module_5282.bool, ignoreSilentSwitch: module_5282.oneOf(["ignore", "obey"]), reportBandwidth: module_5282.bool, disableFocus: module_5282.bool, controls: module_5282.bool, audioOnly: module_5282.bool, currentTime: module_5282.number, fullscreenAutorotate: module_5282.bool, fullscreenOrientation: module_5282.oneOf(["all", "landscape", "portrait"]), progressUpdateInterval: module_5282.number, useTextureView: module_5282.bool, hideShutterView: module_5282.bool, onLoadStart: module_5282.func, onLoad: module_5282.func, onBuffer: module_5282.func, onError: module_5282.func, onProgress: module_5282.func, onBandwidthUpdate: module_5282.func, onSeek: module_5282.func, onEnd: module_5282.func, onFullscreenPlayerWillPresent: module_5282.func, onFullscreenPlayerDidPresent: module_5282.func, onFullscreenPlayerWillDismiss: module_5282.func, onFullscreenPlayerDidDismiss: module_5282.func, onReadyForDisplay: module_5282.func, onPlaybackStalled: module_5282.func, onPlaybackResume: module_5282.func, onPlaybackRateChange: module_5282.func, onAudioFocusChanged: module_5282.func, onAudioBecomingNoisy: module_5282.func, onPictureInPictureStatusChanged: module_5282.func, needsToRestoreUserInterfaceForPictureInPictureStop: module_5282.func, onExternalPlaybackChange: module_5282.func, scaleX: module_5282.number, scaleY: module_5282.number, translateX: module_5282.number, translateY: module_5282.number, rotation: module_5282.number };
module_5282 = module_5282_mod;
oneOf = module_5282.oneOf;
items1 = [_modDef8957.NONE, _modDef8957.INVERT, _modDef8957.MONOCHROME, _modDef8957.POSTERIZE, _modDef8957.FALSE, _modDef8957.MAXIMUMCOMPONENT, _modDef8957.MINIMUMCOMPONENT, _modDef8957.CHROME, _modDef8957.FADE, _modDef8957.INSTANT, _modDef8957.MONO, _modDef8957.NOIR, _modDef8957.PROCESS, _modDef8957.TONAL, _modDef8957.TRANSFER, _modDef8957.SEPIA];
module_5282 = module_5282_mod;
oneOfType = module_5282.oneOfType;
items2 = [module_5282.number, module_5282.object];
module_5282 = module_5282_mod;
oneOfType2 = module_5282.oneOfType;
module_5282 = module_5282_mod;
let obj2 = { uri: module_5282.string };
items3 = [module_5282.shape(obj2), module_5282.number];
module_5282 = module_5282_mod;
obj3 = { type: oneOf2(items4), licenseServer: module_5282.string, headers: module_5282.shape({}), base64Certificate: module_5282.bool, certificateUrl: module_5282.string, getLicense: module_5282.func };
shape = module_5282.shape;
module_5282 = module_5282_mod;
oneOf2 = module_5282.oneOf;
items4 = [_modDef8958.CLEARKEY, _modDef8958.FAIRPLAY, _modDef8958.WIDEVINE, _modDef8958.PLAYREADY];
module_5282 = module_5282_mod;
obj4 = { type: module_5282.string.isRequired, value: oneOfType3(items5) };
shape2 = module_5282.shape;
module_5282 = module_5282_mod;
oneOfType3 = module_5282.oneOfType;
items5 = [module_5282.string, module_5282.number];
module_5282 = module_5282_mod;
obj5 = { type: module_5282.string.isRequired, value: oneOfType4(items6) };
shape3 = module_5282.shape;
module_5282 = module_5282_mod;
oneOfType4 = module_5282.oneOfType;
items6 = [module_5282.string, module_5282.number];
module_5282 = module_5282_mod;
obj6 = { type: module_5282.string.isRequired, value: oneOfType5(items7) };
shape4 = module_5282.shape;
module_5282 = module_5282_mod;
oneOfType5 = module_5282.oneOfType;
items7 = [module_5282.string, module_5282.number];
module_5282 = module_5282_mod;
arrayOf = module_5282.arrayOf;
module_5282 = module_5282_mod;
obj7 = { title: module_5282.string, uri: module_5282.string.isRequired, type: oneOf3(items8), language: module_5282.string.isRequired };
shape5 = module_5282.shape;
module_5282 = module_5282_mod;
oneOf3 = module_5282.oneOf;
items8 = [_modDef8977.SRT, _modDef8977.TTML, _modDef8977.VTT];
module_5282 = module_5282_mod;
obj8 = { minBufferMs: module_5282.number, maxBufferMs: module_5282.number, bufferForPlaybackMs: module_5282.number, bufferForPlaybackAfterRebufferMs: module_5282.number };
module_5282 = module_5282_mod;
let merged = Object.assign(get_ColorPropType.ViewPropTypes);
importDefaultResultResult.propTypes = obj;
let closure_16 = requireNativeComponent("RNVVideo", importDefaultResultResult, { nativeOnly: { src: true, seek: true, fullscreen: true } });

export default importDefaultResultResult;
export const TextTrackType = _modDef8977;
export const FilterType = _modDef8957;
export const DRMType = _modDef8958;
