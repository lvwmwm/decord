// Module ID: 20647
// Function ID: 20648
// Name: SoundboardSoundCreationPreview
// Dependencies: [32, 5, 19, 17, 5243, 6744, 5608, 21, 575, 5242, 5781, 20648, 5753, 1659, 8954, 7344, 10934, 1381, 20640, 504, 5788, 8889, 16494, 5952, 1113, 6865, 6701, 19302, 7961, 20649, 5762, 2]
// Exports: default

// Module 20647 (SoundboardSoundCreationPreview)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import _mod1659 from "module_1659" /* 1659 */;
import Constants from "Constants" /* 5608 */;
import useToken from "useToken" /* 5753 */;
import ButtonConstants from "ButtonConstants" /* 5781 */;
import timing_timing from "timing/timing" /* 5788 */;
import SoundboardConstants from "SoundboardConstants" /* 6744 */;
import TextTrackTypeDefault from "TextTrackType" /* 8954 */;
import SoundboardWaveformTrimFrame from "SoundboardWaveformTrimFrame" /* 20648 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import _asyncToGenerator from "_asyncToGenerator" /* 5 */;
import react_mod from "react" /* 19 */;
import AccessibilityStore from "AccessibilityStore" /* 5243 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5242 */;
import PlatformUtils from "PlatformUtils" /* 1381 */;
import size_mod from "module_2" /* 2 */;

let c4, c5, dependencyMap, diff, height, set;

let c10;
let closure_12;
let obj2;
let obj3;
let obj4;
let obj5;
let size;
let size1;
let tmp3;
let unpackModuleId;
const _modDef1659 = tmp3(1659);
function PlayheadLine(arg0) {
  let items2;
  let progress;
  let tmp5;
  let tmp6;
  let tmp7;
  let tmp8;
  let width;
  ({ width, progress } = arg0);
  const tmp = closure_14();
  let obj = useToken;
  const token = obj.useToken(nativeDefault.colors.ICON_FEEDBACK_CRITICAL);
  const items = [closure_15, width, 3, progress];
  let c0;
  let c1;
  let c2;
  [tmp5, tmp6, tmp7, tmp8] = items;
  const obj2 = _mod1659;
  class SoundboardSoundCreationPreviewTsx1 {
    constructor() {
      obj = { left: null, opacity: null };
      diff = closure_0 - closure_1;
      obj.left = Math.max(0, Math.min(diff, closure_2.get() * closure_0 - closure_1 / 2));
      num = 1;
      if (closure_2.get() < 0) {
        num = 0;
      }
      obj.opacity = num;
      return obj;
    }
  }
  const items1 = [tmp6, tmp7, tmp8];
  SoundboardSoundCreationPreviewTsx1.__closure = items1;
  SoundboardSoundCreationPreviewTsx1.__workletHash = 710320565142;
  SoundboardSoundCreationPreviewTsx1.__initData = tmp5;
  const animatedStyle = obj2.useAnimatedStyle(SoundboardSoundCreationPreviewTsx1);
  const obj3 = { pointerEvents: "none", style: items2 };
  items2 = [tmp.playheadLine, animatedStyle, { backgroundColor: token }];
  return authStore(_modDef1659.View, obj3);
}
let react = react_mod;
const View = react_native.View;
const MAX_SOUND_LENGTH_SECONDS = SoundboardConstants.MAX_SOUND_LENGTH_SECONDS;
const SoundOutputChannel = Constants.SoundOutputChannel;
({ jsx: c10, Fragment: unpackModuleId, jsxs: closure_12 } = Fragment);
const PX_48 = nativeDefault.space.PX_48;
let createStyles = createStyles_mod;
let obj = { waveformRow: obj2, playButton: size, playButtonDisabled: { opacity: 0.5 }, waveformCard: obj3, waveformCardBackground: obj4, waveformContainer: { height: PX_48, justifyContent: "center" }, playheadLine: size1, trimError: obj5, hiddenPlayer: { width: 0, height: 0 } };
obj2 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_12, marginBottom: nativeDefault.space.PX_16 };
createStyles = createStyles.createStyles;
size = { width: ButtonConstants.SMALL_BUTTON_HEIGHT, height: ButtonConstants.SMALL_BUTTON_HEIGHT, borderRadius: ButtonConstants.SMALL_BUTTON_HEIGHT / 2, flexShrink: 0, alignItems: "center", justifyContent: "center", backgroundColor: nativeDefault.colors.CONTROL_SECONDARY_BACKGROUND_DEFAULT };
obj3 = { flex: 1, borderRadius: SoundboardWaveformTrimFrame.OUTER_RADIUS, paddingVertical: SoundboardWaveformTrimFrame.TOP_BORDER_WIDTH, paddingHorizontal: SoundboardWaveformTrimFrame.SIDE_BORDER_WIDTH };
obj4 = { backgroundColor: nativeDefault.colors.INPUT_BACKGROUND_DEFAULT };
size1 = { position: "absolute", top: 0, width: 3, height: PX_48, borderRadius: nativeDefault.radii.sm };
obj5 = { marginBottom: nativeDefault.space.PX_16 };
let closure_14 = createStyles(obj);
let closure_15 = { code: "(function SoundboardSoundCreationPreviewTsx1(){let[width,PLAYHEAD_WIDTH,progress]=this.__closure;return{left:Math.max(0,Math.min(width-PLAYHEAD_WIDTH,progress.get()*width-PLAYHEAD_WIDTH/2)),opacity:progress.get()<0?0:1};})" };
let closure_17 = PlatformUtils.isIOS() ? (function VideoPreviewPlayer(onLoad) {
  let onEnd;
  let onError;
  let uri;
  let volume;
  onLoad = onLoad.onLoad;
  ({ uri, volume, onEnd, onError } = onLoad);
  const obj = {
    source: { uri },
    audioOnly: true,
    paused: false,
    volume,
    onLoad() {
      return onLoad();
    },
    onEnd,
    onError,
    ignoreSilentSwitch: "ignore",
    style: closure_14().hiddenPlayer
  };
  return authStore(TextTrackTypeDefault, obj);
}) : (function MobileAudioSoundPreviewPlayer(uri) {
  let constants;
  let onEnd;
  let onError;
  let onLoad;
  uri = uri.uri;
  let volume = uri.volume;
  ({ onLoad, onEnd, onError } = uri);
  let tmp = volume(7344)(onLoad);
  dependencyMap = tmp;
  const tmp2 = volume(7344)(onEnd);
  let closure_3 = tmp2;
  const tmp3 = volume(7344)(onError);
  let closure_4 = tmp3;
  const items = [uri, volume, tmp, tmp2, tmp3];
  const effect = react.useEffect(() => {
    let mobileAudioSound;
    function play() {
      return obj(...arguments);
    }
    let obj = function _play() {
      obj = _asyncToGenerator(async (arg0, value) => {
        let tmp;
        let v0;
        let v1;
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
                let closure_1 = tmp;
                let closure_0 = tmp4;
                c3 = 1;
                c4 = 2;
                c5 = 1;
                const obj4 = {
                  value: mobileAudioSound.playWithListener(() => {
                            const tmp = closure_1_1;
                            if (!tmp) {
                              closure_2();
                            }
                          }),
                  done: false
                };
                return obj4;
              }
            } else {
              if (1 === c4) {
                c3 = 0;
                closure_0 = closure_2;
                const tmp13 = closure_129_1;
                if (!tmp13) {
                  c4(tmp11);
                }
              } else if (arg0 === 1) {
                c5 = 3;
                throw value;
              } else if (arg0 === 2) {
                c3 = 0;
                c5 = 3;
                obj = { value, done: true };
                return obj;
              } else {
                const tmp6 = closure_129_1;
                if (!tmp6) {
                  c3();
                }
                c3 = 0;
              }
              c5 = 3;
              return { value: "IconComponent", done: "IconComponent" };
            }
          } catch (tmp17) {
            closure_2 = tmp17;
            if (0 === c3) {
              c5 = 3;
              throw tmp17;
            } else {
              c4 = 1;
            }
          }
        }
      });
      return obj(...arguments);
    };
    mobileAudioSound = new uri(closure_2[16]).MobileAudioSound(mobileAudioSound, "soundboard_sound", volume, constants.VOICE);
    mobileAudioSound.volume = volume;
    volume = false;
    play();
    return () => {
      c1 = true;
      mobileAudioSound.stop();
    };
  }, items);
  return null;
});
size = size_mod;
let result = size.fileFinishedImporting("modules/soundboard/native/creation/SoundboardSoundCreationPreview.tsx");

export default function SoundboardSoundCreationPreview(source) {
  let _undefined;
  let c13;
  let closure_5;
  let intl2;
  let items13;
  let num2;
  let num3;
  let obj12;
  let obj17;
  let string;
  let t;
  let tmp14;
  let tmp46Result;
  let tmp46Result5;
  let tmp48;
  source = source.source;
  const volume = source.volume;
  let onDurationChange = source.onDurationChange;
  const onTrimChange = source.onTrimChange;
  react = undefined;
  let num;
  let first2;
  let closure_10;
  let first3;
  let closure_12;
  height = undefined;
  let sharedValue;
  let stateFromStores;
  let sharedValue1;
  let sharedValue2;
  let memo;
  let first4;
  let closure_20;
  let memo1;
  let memo2;
  let closure_23;
  let tmp = sharedValue();
  const uri = source.uri;
  let obj = react;
  let tmp2 = onTrimChange;
  const tmp3 = onTrimChange(react.useState(null), 2);
  react = tmp3[1];
  const first = tmp3[0];
  const tmp5 = onTrimChange(react.useState(false), 2);
  let closure_6 = tmp5[1];
  let preview = source.preview;
  const first1 = tmp5[0];
  if (preview == null) {
    preview = first;
  }
  const items = [uri, source.preview];
  const effect = obj.useEffect(() => {
    let _true;
    function load() {
      return obj(...arguments);
    }
    let obj = function _load() {
      obj = _asyncToGenerator(async (arg0, value) => {
        let obj2;
        if (c4 === 2) {
          c4 = 3;
          throw new TypeError("Generator functions may not be called on executing generators");
        } else if (tmp3 === 3) {
          if (arg0 === 1) {
            throw value;
          } else if (arg0 === 2) {
            const obj3 = { value, done: true };
            return obj3;
          } else {
            return { value: "IconComponent", done: "IconComponent" };
          }
        } else {
          let c2;
          try {
            let closure_0;
            c4 = 2;
            if (0 === c3) {
              if (arg0 === 1) {
                c4 = 3;
                throw value;
              } else if (arg0 === 2) {
                c4 = 3;
                const obj4 = { value, done: true };
                return obj4;
              } else {
                let closure_1 = tmp;
                closure_0 = undefined;
                c2 = 1;
                c3 = 2;
                c4 = 1;
                const obj5 = { value: obj2.loadSoundboardAudioPreview(c4, _true(onDurationChange[18]).WAVEFORM_BAR_COUNT), done: false };
                obj2 = _true(onDurationChange[18]);
                return obj5;
              }
            } else {
              if (1 === c3) {
                c2 = 0;
                const tmp12 = closure_129_0;
                if (!tmp12) {
                  closure_1_6(true);
                }
              } else if (arg0 === 1) {
                c4 = 3;
                throw value;
              } else if (arg0 === 2) {
                c2 = 0;
                c4 = 3;
                obj = { value, done: true };
                return obj;
              } else {
                closure_0 = value;
                const tmp7 = closure_129_0;
                if (!tmp7) {
                  closure_1_5(closure_0);
                }
                c2 = 0;
              }
              c4 = 3;
              return { value: "IconComponent", done: "IconComponent" };
            }
          } catch (tmp18) {
            if (0 === c2) {
              c4 = 3;
              throw tmp18;
            } else {
              c3 = 1;
            }
          }
        }
      });
      return obj(...arguments);
    };
    if (null == source.preview) {
      source = false;
      const tmp = load();
      return () => {
        let c0 = true;
      };
    }
  }, items);
  num = undefined;
  if (preview != null) {
    num = preview.durationMs;
  }
  if (num == null) {
    num = source.fallbackDurationMs;
  }
  if (num == null) {
    num = 0;
  }
  const items1 = [num, onDurationChange];
  const effect1 = obj.useEffect(() => {
    onDurationChange(num);
  }, items1);
  const tmp2Result = tmp2(obj.useState(null), 2);
  first2 = tmp2Result[0];
  closure_10 = tmp2Result[1];
  const tmp2Result4 = tmp2(obj.useState(false), 2);
  first3 = tmp2Result4[0];
  closure_12 = tmp2Result4[1];
  [tmp14, c13] = tmp2(obj.useState(0), 2);
  tmp2(obj.useState(0), 2);
  let obj2 = source(onDurationChange[13]);
  sharedValue = obj2.useSharedValue(-1);
  let obj3 = source(onDurationChange[19]);
  const items2 = [preview];
  stateFromStores = obj3.useStateFromStores(items2, () => preview.useReducedMotion);
  let obj4 = source(onDurationChange[13]);
  sharedValue1 = obj4.useSharedValue(0);
  let obj5 = source(onDurationChange[13]);
  sharedValue2 = obj5.useSharedValue(1);
  const items3 = [num];
  memo = obj.useMemo(() => {
    const obj = SoundboardWaveformTrimFrame;
    return obj.getTrimWindowLimits(num, 1000 * MAX_SOUND_LENGTH_SECONDS);
  }, items3);
  const tmp2Result6 = tmp2(obj.useState(null), 2);
  first4 = tmp2Result6[0];
  closure_20 = tmp24;
  const items4 = [first4, memo];
  memo1 = obj.useMemo(() => {
    let tmp = first4;
    if (first4 == null) {
      tmp = { start: 0, end: memo.maxLength };
      const obj = { start: 0, end: memo.maxLength };
    }
    return tmp;
  }, items4);
  const items5 = [num, memo, sharedValue1, sharedValue2];
  const effect2 = obj.useEffect(() => {
    if (num > 0) {
      const result = sharedValue1.set(0);
      const result1 = sharedValue2.set(memo.maxLength);
      const obj = { start: 0, end: memo.maxLength };
      closure_20(obj);
    }
  }, items5);
  const items6 = [memo1, num];
  memo2 = obj.useMemo(() => {
    const obj = SoundboardWaveformTrimFrame;
    return obj.getTrimInMs(memo1, num, 1000 * MAX_SOUND_LENGTH_SECONDS);
  }, items6);
  if (null != memo2) {
    num = memo2.endMs - memo2.startMs;
  }
  const items7 = [memo2, onTrimChange];
  const tmp29 = num / 1000 > num;
  const effect3 = obj.useEffect(() => {
    onTrimChange(memo2);
  }, items7);
  const items8 = [first2, stateFromStores, sharedValue];
  const items9 = [sharedValue];
  const callback = obj.useCallback(() => {
    const tmp2 = null == first2 || stateFromStores || tmp.durationMs <= 0;
    if (!tmp2) {
      const result = sharedValue.set(tmp.fromRatio);
      set = sharedValue.set;
      const obj = { duration: first2.durationMs, easing: _mod1659.Easing.linear };
      const withTiming = timing_timing.withTiming;
      const toRatio = tmp.toRatio;
      timing_timing;
      const result1 = set(withTiming(toRatio, obj));
    }
  }, items8);
  const callback1 = obj.useCallback(() => {
    closure_10(null);
    const result = sharedValue.set(-1);
  }, items9);
  const tmp34 = volume(onDurationChange[21])();
  closure_23 = tmp34;
  const items10 = [uri, preview, first2, first3, memo2, memo1, volume, tmp34];
  let callback2 = obj.useCallback(uri(function*(arg0, value) {
    let closure_0;
    let closure_1;
    let closure_2;
    let obj3;
    let obj7;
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
        let tmp;
        c5 = 2;
        if (0 === c4) {
          if (arg0 === 1) {
            c5 = 3;
            throw value;
          } else if (arg0 === 2) {
            c5 = 3;
            const obj4 = { value, done: true };
            return obj4;
          } else {
            source = undefined;
            tmp = undefined;
            const tmp79 = preview;
            if (null != preview) {
              if (null == first2) {
                const tmp81 = first3;
                if (!tmp81) {
                  if (null != memo2) {
                    closure_12(true);
                    c3 = 2;
                    c4 = 3;
                    c5 = 1;
                    const obj5 = { value: obj7.trimSoundboardAudio(uri, tmp58), done: false };
                    obj7 = source(onDurationChange[18]);
                    return obj5;
                  } else {
                    const obj8 = { uri: null, fromRatio: 0, toRatio: 1, durationMs: null, volume: tmp(onDurationChange[22])(volume) };
                    ({ audioUri: obj6.uri, durationMs: obj6.durationMs } = tmp79);
                    closure_10(obj8);
                  }
                }
              }
            }
          }
        } else if (1 === c4) {
          c3 = 0;
          const tmp52 = onDurationChange;
          if (closure_129_23()) {
            closure_129_12(false);
          }
          throw tmp52;
        } else {
          if (2 === c4) {
            c3 = 1;
            if (closure_129_23()) {
              const presentError = source(onDurationChange[23]).presentError;
              const tmp40 = source(onDurationChange[23]);
              const intl = source(onDurationChange[24]).intl;
              presentError(intl.string(source(onDurationChange[24]).t.M17qLj));
            }
          } else if (3 === c4) {
            if (arg0 === 1) {
              c5 = 3;
              throw value;
            } else if (arg0 === 2) {
              c3 = 0;
              if (closure_129_23()) {
                closure_129_12(false);
              }
              c5 = 3;
              const obj9 = { value, done: true };
              return obj9;
            } else {
              source = value;
              c4 = 4;
              c5 = 1;
              const obj10 = { value: obj3.loadSoundboardAudioPreview(source, 1), done: false };
              obj3 = source(onDurationChange[18]);
              return obj10;
            }
          } else if (arg0 === 1) {
            c5 = 3;
            throw value;
          } else if (arg0 === 2) {
            c3 = 0;
            if (closure_129_23()) {
              closure_129_12(false);
            }
            c5 = 3;
            const obj17 = { value, done: true };
            return obj17;
          } else {
            tmp = value;
            if (closure_129_23()) {
              const obj = { uri: tmp.audioUri, fromRatio: null, toRatio: null, durationMs: tmp.durationMs, volume: tmp(onDurationChange[22])(closure_129_1) };
              ({ start: obj.fromRatio, end: obj.toRatio } = closure_129_21);
              closure_129_10(obj);
              c3 = 1;
            } else {
              c3 = 0;
              if (closure_129_23()) {
                closure_129_12(false);
              }
              c5 = 3;
              return { value: "IconComponent", done: "IconComponent" };
            }
          }
          c3 = 0;
          if (closure_129_23()) {
            closure_129_12(false);
          }
        }
        c5 = 3;
        return { value: "IconComponent", done: "IconComponent" };
      } catch (tmp69) {
        onDurationChange = tmp69;
        if (0 === c3) {
          c5 = 3;
          throw tmp69;
        } else if (1 === tmp71) {
          c4 = 1;
        } else {
          c4 = 2;
        }
      }
    }
  }), items10);
  let waveform;
  const tmp28 = num;
  const tmp36 = null == preview && !first1;
  if (preview != null) {
    waveform = preview.waveform;
  }
  if (waveform == null) {
    waveform = source.fallbackWaveform;
  }
  let tmp39 = null != first2;
  let tmp40 = closure_12;
  let tmp42 = null;
  if (null != first2) {
    let obj7 = { uri: null, volume: null, onLoad: callback, onEnd: callback1, onError: callback1 };
    ({ uri: obj6.uri, volume: obj6.volume } = first2);
    tmp42 = closure_10(sharedValue2, obj7);
  }
  const children = [tmp42, , ];
  let obj8 = { style: tmp.waveformRow, children: items13 };
  const items12 = [tmp.playButton, ];
  let playButtonDisabled = null;
  const PressableOpacity = tmp15(tmp16[25]).PressableOpacity;
  if (null == preview) {
    playButtonDisabled = tmp.playButtonDisabled;
  }
  let obj9 = { style: items12, accessibilityRole: "button", accessibilityLabel: string(tmp39 ? t.hHBkuG : t.CCRKNz), accessibilityState: { disabled: tmp48, busy: first3 }, onPress: callback2, disabled: null == preview || first3, children: tmp46Result };
  items12[1] = playButtonDisabled;
  let intl = tmp15(tmp16[24]).intl;
  string = intl.string;
  t = tmp15(tmp16[24]).t;
  tmp48 = null == preview || first3;
  if (tmp39) {
    callback2 = callback1;
  }
  if (first3) {
    tmp46Result = tmp46(tmp15(tmp16[26]).ActivityIndicator, { size: "small" });
  } else {
    let PlayIcon;
    if (tmp39) {
      PlayIcon = tmp15(tmp16[27]).StopIcon;
    } else {
      PlayIcon = tmp15(tmp16[28]).PlayIcon;
    }
    let obj10 = { size: "sm", color: tmp33(tmp16[8]).colors.CONTROL_SECONDARY_TEXT_DEFAULT };
    tmp46Result = tmp46(PlayIcon, obj10);
  }
  items13 = [tmp46(PressableOpacity, obj9), ];
  const items14 = [tmp.waveformCard, ];
  let prop = null;
  if (memo.maxLength < 1) {
    prop = tmp.waveformCardBackground;
  }
  items14[1] = prop;
  const obj11 = { style: items14, children: closure_10(closure_6, obj12) };
  obj12 = {
    style: tmp.waveformContainer,
    onLayout(nativeEvent) {
      return _undefined(nativeEvent.nativeEvent.layout.width);
    },
    children: tmp46Result5
  };
  if (tmp36) {
    tmp46Result5 = tmp46(tmp15(tmp16[26]).ActivityIndicator, {});
  } else {
    const obj13 = { waveform, height, trimStartRatio: num2, trimEndRatio: num3 };
    num2 = 0;
    let tmp52 = height;
    const tmp33Result = volume(onDurationChange[29]);
    if (null != preview && null != first4) {
      num2 = memo1.start;
    }
    num3 = 1;
    if (null != preview && null != first4) {
      num3 = memo1.end;
    }
    const items15 = [tmp46(tmp33Result, obj13), , ];
    let tmp46Result6 = null;
    if (!stateFromStores) {
      tmp46Result6 = null;
      if (tmp14 > 0) {
        const obj14 = { width: tmp14, progress: sharedValue };
        tmp46Result6 = tmp46(sharedValue1, obj14);
      }
    }
    items15[1] = tmp46Result6;
    let tmp46Result7 = null;
    if (null != preview && null != first4) {
      tmp46Result7 = null;
      if (tmp14 > 0) {
        size = { width: tmp14, height: tmp52, startRatio: sharedValue1, endRatio: sharedValue2, window: memo1, limits: memo, onChange: tmp24, disabled: tmp39 };
        const tmp33Result2 = volume(onDurationChange[11]);
        if (!tmp39) {
          tmp39 = first3;
        }
        tmp46Result7 = tmp46(tmp33Result2, size);
      }
    }
    const obj15 = { children: items15 };
    items15[2] = tmp46Result7;
    tmp46Result5 = tmp40(tmp41, obj15);
  }
  items13[1] = closure_10(closure_6, obj11);
  children[1] = tmp40(closure_6, obj8);
  let tmp46Result8 = null;
  if (tmp29) {
    const obj16 = { variant: "body-xs/medium", color: "text-feedback-warning", style: tmp.trimError, children: intl2.format(source(onDurationChange[24]).t["e12/z4"], obj17) };
    const Text = tmp15(tmp16[30]).Text;
    intl2 = tmp15(tmp16[24]).intl;
    obj17 = { limit: tmp28 };
    tmp46Result8 = tmp46(Text, obj16);
  }
  children[2] = tmp46Result8;
  return tmp40(first3, { children });
};
