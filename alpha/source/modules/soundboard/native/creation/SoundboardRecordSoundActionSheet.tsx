// Module ID: 20641
// Function ID: 20642
// Name: SoundboardRecordSoundActionSheet
// Dependencies: [32, 5, 19, 17, 2137, 6581, 12968, 21, 5474, 6588, 13233, 5242, 575, 1500, 1659, 20642, 20650, 5788, 5952, 7023, 1712, 1113, 9237, 7708, 7651, 13668, 13670, 8100, 5979, 5762, 12648, 2]
// Exports: default

// Module 20641 (SoundboardRecordSoundActionSheet)
import nativeDefault from "native" /* 575 */;
import _mod1712 from "module_1712" /* 1712 */;
import ToastUtils from "ToastUtils" /* 5952 */;
import NativePermissionConstants from "NativePermissionConstants" /* 6581 */;
import LegacyBaseButton from "LegacyBaseButton" /* 7023 */;
import VoiceMessageUtils from "VoiceMessageUtils" /* 13233 */;
import SoundboardRecordingSessionDefault from "SoundboardRecordingSession" /* 20650 */;
import _slicedToArray_mod from "_slicedToArray" /* 32 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import react_mod from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import MediaEngineStore from "MediaEngineStore" /* 2137 */;
import VoiceMessageConstants from "VoiceMessageConstants" /* 12968 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5242 */;
import size from "module_2" /* 2 */;

let c4, c5, closure_2, dependencyMap, flag, set;

let c10;
let closure_12;
let map1;
let metroImportDefault;
let metroRequire;
let obj2;
let obj3;
let obj4;
let obj5;
let unpackModuleId;
let _slicedToArray = _slicedToArray_mod;
let react = react_mod;
({ AppState: metroRequire, View: metroImportDefault } = react_native);
const NativePermissionTypes = NativePermissionConstants.NativePermissionTypes;
({ VOICE_RECORDING_MAX_DB: c10, WAVEFORM_WAVE_MAX_VALUE: unpackModuleId } = VoiceMessageConstants);
({ jsx: closure_12, jsxs: map1 } = Fragment);
let createStyles = createStyles_mod;
let obj = { body: obj2, row: obj3, pill: { flex: 1, height: 48 }, idlePill: obj4, trashButton: obj5, recordButton: { width: 48, height: 48, borderRadius: 24, overflow: "hidden", alignItems: "center", justifyContent: "center" }, hint: { textAlign: "center" } };
obj2 = { gap: nativeDefault.space.PX_12 };
createStyles = createStyles.createStyles;
obj3 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_12 };
obj4 = { flex: 1, justifyContent: "center", paddingHorizontal: nativeDefault.space.PX_16, borderRadius: nativeDefault.radii.round, backgroundColor: nativeDefault.colors.MOBILE_CHATINPUT_BACKGROUND_DEFAULT, borderWidth: nativeDefault.modules.mobile.CHAT_INPUT_FLOATING_ACCESSORY_BORDER_WIDTH, borderColor: nativeDefault.colors.MOBILE_CHATINPUT_BORDER_ACTIVE };
obj5 = { borderRadius: nativeDefault.radii.round, overflow: "hidden" };
let closure_14 = createStyles(obj);
let closure_15 = { code: "(function SoundboardRecordSoundActionSheetTsx1(event){let[isInDeleteZoneShared,scheduleOnRN,handleTouchDown]=this.__closure;if(event.numberOfTouches>1)return;isInDeleteZoneShared.set(false);scheduleOnRN(handleTouchDown);})" };
let closure_16 = { code: "(function SoundboardRecordSoundActionSheetTsx2(event){let[deleteZoneMaxX,isInDeleteZoneShared,scheduleOnRN,handleDeleteZoneChange]=this.__closure;const next=event.absoluteX<deleteZoneMaxX;if(next===isInDeleteZoneShared.get())return;isInDeleteZoneShared.set(next);scheduleOnRN(handleDeleteZoneChange,next);})" };
let closure_17 = { code: "(function SoundboardRecordSoundActionSheetTsx3(){let[scheduleOnRN,release]=this.__closure;scheduleOnRN(release);})" };
let result = size.fileFinishedImporting("modules/soundboard/native/creation/SoundboardRecordSoundActionSheet.tsx");

export default function SoundboardRecordSoundActionSheet(guildId) {
  let BottomSheetTitleHeader;
  let IconButton;
  let IconButton2;
  let TYmU48;
  let Text;
  let _undefined;
  let accessibilityActions;
  let c2;
  let closure_3;
  let closure_4;
  let closure_5;
  let first;
  let first1;
  let first2;
  let formatToPlainString;
  let intl2;
  let intl4;
  let items6;
  let items7;
  let items8;
  let obj10;
  let obj11;
  let obj13;
  let obj14;
  let obj16;
  let obj17;
  let obj4;
  let obj9;
  let onAccessibilityAction;
  let str;
  let str2;
  let string2;
  let t2;
  let tmp29Result2;
  let tmp5;
  const f122748 = () => {
    if ("idle" === first3.status) {
      first3.start();
    } else {
      first3.finish();
    }
  };
  guildId = guildId.guildId;
  const analyticsSource = guildId.analyticsSource;
  dependencyMap = undefined;
  _slicedToArray = undefined;
  closure_4 = undefined;
  react = undefined;
  let tmp = closure_14();
  let tmp2 = analyticsSource;
  const tmp3 = dependencyMap;
  const width = analyticsSource(1500)().width;
  let tmp4 = _slicedToArray(react.useState("idle"), 2);
  [tmp5, c2] = tmp4;
  [first, _slicedToArray] = react.useState([]);
  [first1, closure_4] = react.useState(0);
  [first2, react] = react.useState(false);
  const tmp12 = guildId;
  let obj = guildId(1659);
  const sharedValue = obj.useSharedValue(0);
  let obj2 = guildId(1659);
  const sharedValue1 = obj2.useSharedValue(false);
  let closure_8 = react.useRef(() => {

  });
  let items = [guildId, analyticsSource];
  const effect = react.useEffect(() => {
    closure_8.current = (uri) => {
      let obj2;
      const obj = { guildId, analyticsSource, localSource: obj2 };
      obj2 = { uri: uri.uri, isOgg: true, fallbackDurationMs: 1000 * uri.durationSecs, fallbackWaveform: uri.waveform };
      return analyticsSource(c2[15])(obj);
    };
  }, items);
  const first3 = _slicedToArray(react.useState(() => {
    let constants;
    let ref;
    function removeVoiceActivityListener() {
      if (null != c0) {
        const mediaEngine = ref.getMediaEngine();
        mediaEngine.removeListener(guildId(_undefined[8]).MediaEngineEvent.VoiceActivity, c0);
        c0 = null;
      }
    }
    let c0 = null;
    let obj = {
      requestPermission() {
        const obj = analyticsSource(_undefined[9]);
        return obj.requestPermission(constants.AUDIO);
      },
      start(arg0) {
        let closure_0 = arg0;
        return closure_1_4(function*(arg0, value) {
          let closure_1;
          let obj5;
          if (c5 === 2) {
            c5 = 3;
            throw new TypeError("Generator functions may not be called on executing generators");
          } else if (tmp3 === 3) {
            if (arg0 === 1) {
              throw value;
            } else if (arg0 === 2) {
              const obj2 = { value, done: true };
              return obj2;
            } else {
              return { value: "IconComponent", done: "IconComponent" };
            }
          } else {
            let c3;
            try {
              let t;
              c5 = 2;
              if (0 === c4) {
                if (arg0 === 1) {
                  c5 = 3;
                  throw value;
                } else if (arg0 === 2) {
                  c5 = 3;
                  const obj3 = { value, done: true };
                  return obj3;
                } else {
                  const mediaEngine = ref.getMediaEngine();
                  tmp();
                  t = function t(arg0) {
                    return closure_1_0(Math.max(0, Math.min(closure_3_11, closure_3_11 * ((arg0 - -70) / (closure_3_10 - -70)))));
                  };
                  mediaEngine.on(t(closure_2_2[8]).MediaEngineEvent.VoiceActivity, t);
                  c3 = 1;
                  const obj4 = { echoCancellation: ref.getEchoCancellation(), echoCancellationPreEcho: false, noiseSuppression: ref.getNoiseSuppression(), automaticGainControlConfig: obj5, noiseCancellation: ref.getNoiseCancellation() };
                  const startLocalAudioRecording = mediaEngine.startLocalAudioRecording;
                  obj5 = { enabled: ref.getAutomaticGainControl() };
                  c4 = 2;
                  c5 = 1;
                  const obj6 = { value: startLocalAudioRecording(obj4), done: false };
                  return obj6;
                }
              } else if (1 === c4) {
                c3 = 0;
                t = closure_2;
                tmp();
                throw t;
              } else if (arg0 === 1) {
                c5 = 3;
                throw value;
              } else if (arg0 === 2) {
                c3 = 0;
                c5 = 3;
                const obj = { value, done: true };
                return obj;
              } else {
                c3 = 0;
                c5 = 3;
                return { value: "IconComponent", done: "IconComponent" };
              }
            } catch (tmp12) {
              closure_2 = tmp12;
              if (0 === c3) {
                c5 = 3;
                throw tmp12;
              } else {
                c4 = 1;
              }
            }
          }
        })();
      },
      stop(arg0) {
        if (null != c0) {
          let mediaEngine = ref.getMediaEngine();
          mediaEngine.removeListener(guildId(_undefined[8]).MediaEngineEvent.VoiceActivity, c0);
          c0 = null;
        }
        const obj2 = guildId(_undefined[10]);
        let closure_0 = obj2.generateBase64EncodedWaveform(arg0);
        const promise = new Promise((waveform) => {
          let closure_1;
          const timeout = setTimeout(() => {
            const obj = { uri: "", durationSecs: 0, waveform };
            return waveform(obj);
          }, 5000);
          mediaEngine = mediaEngine.getMediaEngine();
          const result = mediaEngine.stopLocalAudioRecording((uri, arg1) => {
            clearTimeout(closure_1);
            const obj = { uri, durationSecs: arg1 / 1000, waveform };
            waveform(obj);
          });
        });
        return promise;
      }
    };
    let obj2 = {
      onStatusChange(status) {
        _undefined(status);
        if ("starting" === status) {
          closure_1_3([]);
          closure_1_4(0);
          set = sharedValue.set;
          const obj = { duration: 250, easing: guildId(c2[14]).Easing.quad };
          const withTiming = guildId(c2[17]).withTiming;
          guildId(c2[17]);
          const result = set(withTiming(1, obj));
        } else if ("idle" === status) {
          closure_1_5(false);
          const result1 = sharedValue1.set(false);
          const result2 = sharedValue.set(0);
        }
      },
      onProgress(arg0, arg1) {
        closure_1_3(arg0);
        closure_1_4(arg1);
      },
      onRecordingStarted: VoiceMessageUtils.triggerHaptic,
      onStartFailed: ToastUtils.showVoiceRecordingFailed,
      onFinished(AUTO_DISMISS) {
        return ref.current(AUTO_DISMISS);
      }
    };
    const tmp = SoundboardRecordingSessionDefault;
    const tmp2 = new tmp(obj, obj2);
    return tmp2;
  }), 1)[0];
  let items1 = [first3];
  const effect1 = react.useEffect(() => () => first3.cancel(), items1);
  let items2 = [first3];
  const effect2 = react.useEffect(() => {
    let closure_0 = sharedValue.addEventListener("change", (event) => {
      const tmp = "inactive" !== event && "background" !== event || "recording" !== first3.status;
      if (!tmp) {
        first3.cancel();
      }
    });
    return () => closure_0.remove();
  }, items2);
  let items3 = [first3];
  const callback = react.useCallback((isInDeleteZone) => {
    first3.isInDeleteZone = isInDeleteZone;
    closure_5(isInDeleteZone);
    if ("recording" === first3.status) {
      const obj = VoiceMessageUtils;
      obj.triggerHaptic();
    }
  }, items3);
  let items4 = [first3];
  const callback1 = react.useCallback(() => {
    first3.isInDeleteZone = false;
    closure_5(false);
    first3.start();
  }, items4);
  const release = first3.release;
  let result = 0.5 * width;
  let c13 = result;
  let items5 = [result, sharedValue1, callback1, callback, release];
  const memo = react.useMemo(() => {
    let tmp10;
    let tmp11;
    let tmp12;
    let tmp13;
    let tmp14;
    let tmp16;
    let tmp17;
    let tmp18;
    let tmp5;
    let tmp6;
    let tmp7;
    let tmp8;
    const tmp = require;
    const Gesture = LegacyBaseButton.Gesture;
    const PanResult = Gesture.Pan();
    const items = [closure_15, sharedValue1, , ];
    const onTouchesDown = PanResult.minDistance(0).onTouchesDown;
    PanResult.minDistance(0);
    items[2] = _mod1712.scheduleOnRN;
    items[3] = callback1;
    let c0;
    let c1;
    let c2;
    [tmp5, tmp6, tmp7, tmp8] = items;
    const tmp4 = sharedValue1;
    class SoundboardRecordSoundActionSheetTsx1 {
      constructor(arg0) {
        if (arg0.numberOfTouches <= 1) {
          tmp = closure_0;
          flag = false;
          result = closure_0.set(false);
          tmp3 = closure_1;
          tmp4 = closure_2;
          tmp5 = closure_1(closure_2);
        }
        return;
      }
    }
    const items1 = [tmp6, tmp7, tmp8];
    SoundboardRecordSoundActionSheetTsx1.__closure = items1;
    SoundboardRecordSoundActionSheetTsx1.__workletHash = 6975061145497;
    SoundboardRecordSoundActionSheetTsx1.__initData = tmp5;
    const items2 = [closure_16, c13, tmp4, , ];
    const onUpdate = onTouchesDown(SoundboardRecordSoundActionSheetTsx1).onUpdate;
    onTouchesDown(SoundboardRecordSoundActionSheetTsx1);
    items2[3] = _mod1712.scheduleOnRN;
    items2[4] = callback;
    c0 = undefined;
    c1 = undefined;
    c2 = undefined;
    let c3;
    [tmp10, tmp11, tmp12, tmp13, tmp14] = items2;
    class SoundboardRecordSoundActionSheetTsx2 {
      constructor(arg0) {
        tmp = arg0.absoluteX < closure_0;
        obj = closure_1;
        if (tmp !== closure_1.get()) {
          result = obj.set(tmp);
          tmp3 = closure_2;
          tmp4 = closure_3;
          tmp5 = closure_2(closure_3, tmp);
        }
        return;
      }
    }
    const items3 = [tmp11, tmp12, tmp13, tmp14];
    SoundboardRecordSoundActionSheetTsx2.__closure = items3;
    SoundboardRecordSoundActionSheetTsx2.__workletHash = 14014614172470;
    SoundboardRecordSoundActionSheetTsx2.__initData = tmp10;
    const items4 = [closure_17, , ];
    const onFinalize = onUpdate(SoundboardRecordSoundActionSheetTsx2).onFinalize;
    onUpdate(SoundboardRecordSoundActionSheetTsx2);
    items4[1] = _mod1712.scheduleOnRN;
    items4[2] = release;
    c0 = undefined;
    c1 = undefined;
    [tmp16, tmp17, tmp18] = items4;
    class SoundboardRecordSoundActionSheetTsx3 {
      constructor() {
        tmp = closure_0(closure_1);
        return;
      }
    }
    const items5 = [tmp17, tmp18];
    SoundboardRecordSoundActionSheetTsx3.__closure = items5;
    SoundboardRecordSoundActionSheetTsx3.__workletHash = 15070113102171;
    SoundboardRecordSoundActionSheetTsx3.__initData = tmp16;
    return onFinalize(SoundboardRecordSoundActionSheetTsx3);
  }, items5);
  const intl = guildId(1113).intl;
  const string = intl.string;
  let t = guildId(1113).t;
  const stringResult = string("idle" !== tmp5 ? t.hHBkuG : t["/VJ/Sp"]);
  let tmp27 = tmp26;
  ({ accessibilityActions, onAccessibilityAction } = tmp2(9237)(f122748, stringResult));
  tmp2(9237)(f122748, stringResult);
  if ("recording" === tmp5) {
    tmp27 = first2;
  }
  let obj3 = { header: release(BottomSheetTitleHeader, obj4), children: items6 };
  const ActionSheet = tmp12(7708).ActionSheet;
  obj4 = { title: intl2.string(tmp12(1113).t["/VJ/Sp"]) };
  BottomSheetTitleHeader = tmp12(7651).BottomSheetTitleHeader;
  intl2 = tmp12(1113).intl;
  let tmp29Result = null;
  if ("idle" !== tmp5) {
    tmp29Result = tmp29(tmp2(13668), { wakeLockKey: "SoundboardRecordSoundActionSheet" });
  }
  items6 = [tmp29Result, ];
  let obj5 = { style: tmp.body, children: items8 };
  let obj6 = { style: tmp.row, children: items7 };
  const obj7 = { style: tmp.pill, children: tmp29Result2 };
  if ("idle" !== tmp5) {
    const obj8 = { isRecording: "recording" === tmp5, initialAnimation: sharedValue, recording: obj9, leftAccessory: release(sharedValue1, obj10) };
    obj9 = { waveform: first, durationMillis: first1, maxDurationMillis: 1000 * tmp12(20650).MAX_RECORDING_SECONDS };
    const tmp2Result = tmp2(13670);
    obj10 = { style: tmp.trashButton, children: release(IconButton, obj11) };
    obj11 = {
      icon: tmp2(5979),
      variant: str,
      size: "sm",
      maxFontSizeMultiplier: 2,
      accessibilityLabel: intl4.string(tmp12(1113).t.sYNW2u),
      onPress() {
          return first3.cancel();
        }
    };
    IconButton = tmp12(8100).IconButton;
    str = "tertiary";
    if (tmp27) {
      str = "destructive";
    }
    intl4 = tmp12(1113).intl;
    tmp29Result2 = tmp29(tmp2Result, obj8);
  } else {
    const obj12 = { style: tmp.idlePill, children: release(Text, obj13) };
    obj13 = { variant: "body-md/medium", color: "text-muted", children: formatToPlainString(TYmU48, obj14) };
    Text = tmp12(5762).Text;
    const intl3 = tmp12(1113).intl;
    formatToPlainString = intl3.formatToPlainString;
    obj14 = { maxSeconds: tmp12(20650).MAX_RECORDING_SECONDS };
    TYmU48 = tmp12(1113).t.TYmU48;
    tmp29Result2 = tmp29(tmp31, obj12);
  }
  items7 = [release(sharedValue1, obj7), ];
  const obj15 = { gesture: memo, children: release(sharedValue1, obj16) };
  obj16 = { style: tmp.recordButton, children: release(IconButton2, obj17) };
  const GestureDetector = tmp12(7023).GestureDetector;
  obj17 = {
    icon: tmp2(12648),
    variant: str2,
    size: "lg",
    accessibilityLabel: stringResult,
    accessibilityActions,
    onAccessibilityAction,
    onPress() {

    }
  };
  IconButton2 = tmp12(8100).IconButton;
  str2 = "primary";
  if (tmp27) {
    str2 = "secondary";
  }
  items7[1] = release(GestureDetector, obj15);
  items8 = [c13(sharedValue1, obj6), ];
  let str3 = "text-muted";
  const Text2 = tmp12(5762).Text;
  if (tmp27) {
    str3 = "text-feedback-critical";
  }
  const obj18 = { variant: "body-sm/medium", color: str3, maxFontSizeMultiplier: 2, style: tmp.hint, children: string2(tmp27 ? t2.KQzTQ4 : t2.XwItTs) };
  const intl5 = tmp12(1113).intl;
  string2 = intl5.string;
  t2 = tmp12(1113).t;
  items8[1] = release(Text2, obj18);
  items6[1] = c13(sharedValue1, obj5);
  return c13(ActionSheet, obj3);
};
