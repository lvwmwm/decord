// Module ID: 19292
// Function ID: 19293
// Name: SoundButton
// Dependencies: [19, 17, 19286, 21, 1662, 5398, 575, 1383, 7031, 5936, 7798, 13106, 5916, 1089, 5951, 5952, 19293, 19294, 7834, 7861, 19296, 19297, 1114, 5925, 6985, 2]

// Module 19292 (SoundButton)
import nativeDefault from "native" /* 575 */;
import _mod1662 from "module_1662" /* 1662 */;
import spring_spring from "spring/spring" /* 5936 */;
import timing_timing from "timing/timing" /* 5951 */;
import Pressables from "Pressables" /* 7031 */;
import EmojiDefault from "Emoji" /* 7798 */;
import getSoundboardEmojiUrlDefault from "getSoundboardEmojiUrl" /* 13106 */;
import SoundboardStyleConstants from "SoundboardStyleConstants" /* 19286 */;
import openSoundboardSoundPreviewActionSheetDefault from "openSoundboardSoundPreviewActionSheet" /* 19297 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5398 */;
import PlatformUtils from "PlatformUtils" /* 1383 */;
import size_mod from "module_2" /* 2 */;

const module_1662_mod = _mod1662;
let obj1, set, tmp3Result, value, value1;

let View;
let closure_4;
let metroImportDefault;
let metroRequire;
let num;
let obj2;
let obj3;
let obj4;
let rect;
let rect1;
let rect2;
let size;
let size1;
function useAnimation(arg0) {
  let playing;
  let playing2;
  let playingAnimationDelay;
  let pressed;
  let pressed2;
  let pressedRotationDegrees;
  let scaleFactors;
  let sharedValues;
  let tmp10;
  let tmp11;
  let tmp12;
  let tmp2;
  let tmp3;
  let tmp4;
  let tmp5;
  let tmp6;
  let tmp7;
  let tmp8;
  let tmp9;
  ({ scaleFactors, sharedValues } = arg0);
  ({ playingAnimationDelay, pressedRotationDegrees } = arg0);
  ({ playing, pressed } = sharedValues);
  ({ playing: playing2, pressed: pressed2 } = scaleFactors);
  let items = [closure_15, pressed, playing, , , , , , , , ];
  const useAnimatedStyle = _mod1662.useAnimatedStyle;
  _mod1662;
  items[3] = _mod1662.withDelay;
  items[4] = playingAnimationDelay;
  items[5] = spring_spring.withSpring;
  items[6] = _mod1662.interpolate;
  items[7] = playing2;
  items[8] = closure_12;
  items[9] = pressed2;
  items[10] = pressedRotationDegrees;
  let c0;
  let c1;
  let c2;
  let c3;
  let c4;
  let c5;
  let c6;
  let c7;
  let c8;
  let c9;
  [tmp2, tmp3, tmp4, tmp5, tmp6, tmp7, tmp8, tmp9, tmp10, tmp11, tmp12] = items;
  class SoundButtonTsx1 {
    constructor() {
      obj = closure_0;
      obj2 = closure_1;
      value = closure_0.get();
      num = closure_3;
      tmp2 = closure_1.get() > 0;
      tmp3 = closure_2;
      if (closure_3 == null) {
        num = 0;
      }
      tmp4 = closure_5;
      items = [1];
      items[1] = closure_6;
      tmp3Result = tmp3(num, closure_4(closure_5(obj2.get(), [0, 1], items), closure_7));
      items1 = [1];
      items1[1] = closure_8;
      tmp6 = closure_4(closure_5(obj.get(), [0, 1], items1), closure_7);
      tmp7 = tmp6;
      if (0 === value) {
        tmp7 = tmp6;
        if (tmp2) {
          tmp7 = tmp3Result;
        }
      }
      items2 = [, ];
      items2[0] = { scale: tmp7 };
      num2 = closure_9;
      value1 = obj.get();
      if (closure_9 == null) {
        num2 = 0;
      }
      obj1 = { transform: null };
      obj5 = { rotate: null };
      items3 = [0];
      items3[1] = num2;
      obj5.rotate = "" + tmp4(value1, [0, 1], items3) + "deg";
      items2[1] = obj5;
      obj1.transform = items2;
      return obj1;
    }
  }
  let items1 = [tmp3, tmp4, tmp5, tmp6, tmp7, tmp8, tmp9, tmp10, tmp11, tmp12];
  SoundButtonTsx1.__closure = items1;
  SoundButtonTsx1.__workletHash = 11812333324229;
  SoundButtonTsx1.__initData = tmp2;
  return useAnimatedStyle(SoundButtonTsx1);
}
function SoundButtonEmoji(arg0) {
  let items;
  let obj2;
  let obj3;
  let sharedValues;
  let sound;
  let str;
  let tmp5;
  ({ sound, sharedValues } = arg0);
  const tmp = closure_13();
  const obj = { style: items, children: metroRequire(closure_8, obj2) };
  items = [tmp.emojiWrapper, useAnimation({ sharedValues, scaleFactors: { pressed: 0.8, playing: 1.2 } })];
  useAnimation({ sharedValues, scaleFactors: { pressed: 0.8, playing: 1.2 } });
  obj2 = { style: useAnimation({ sharedValues, scaleFactors: { pressed: 0.7200000000000001, playing: 1.08 }, playingAnimationDelay: 100, pressedRotationDegrees: -15 }), children: metroRequire(tmp5, obj3) };
  obj3 = { fastImageStyle: tmp.emoji, textEmojiStyle: tmp.emoji, src: getSoundboardEmojiUrlDefault(sound, 24), name: str };
  str = sound.emojiName;
  tmp5 = EmojiDefault;
  if (str == null) {
    str = "";
  }
  return metroRequire(closure_8, obj);
}
function NewSoundSheen(startTime) {
  let duration;
  let items4;
  let obj3;
  let obj4;
  let tmp6;
  let tmp7;
  let tmp8;
  let tmp9;
  startTime = startTime.startTime;
  let token;
  let str;
  const buttonWidth = startTime.buttonWidth;
  const tmp = closure_13();
  let obj = startTime(token[4]);
  const sharedValue = obj.useSharedValue(0);
  let items = [closure_18, , , ];
  const useAnimatedStyle = startTime(token[4]).useAnimatedStyle;
  const tmp5 = startTime(token[4]);
  items[1] = startTime(token[4]).interpolate;
  items[2] = sharedValue;
  items[3] = buttonWidth;
  let c0;
  let c1;
  let c2;
  [tmp6, tmp7, tmp8, tmp9] = items;
  class SoundButtonTsx2 {
    constructor() {
      let items;
      let items1;
      const obj = { transform: items1 };
      const obj2 = { translateX: _undefined(_undefined2.get(), [0, 1], items) };
      items = [-c2, c2];
      items1 = [obj2];
      return obj;
    }
  }
  let items1 = [tmp7, tmp8, tmp9];
  SoundButtonTsx2.__closure = items1;
  SoundButtonTsx2.__workletHash = 13807280765854;
  SoundButtonTsx2.__initData = tmp6;
  const animatedStyle = useAnimatedStyle(SoundButtonTsx2);
  const tmp2Result = startTime(token[12]);
  token = tmp2Result.useToken(sharedValue(tmp3[6]).colors.BACKGROUND_MOD_STRONG);
  const tmp2Result2 = startTime(token[13]);
  str = tmp2Result2.hex2rgb(token, 0);
  const tmp11 = sharedValue;
  if (str == null) {
    str = "transparent";
  }
  const items2 = [str, token];
  const items3 = [startTime, sharedValue];
  const memo = str.useMemo(() => {
    const items = [str, token, str];
    return items;
  }, items2);
  const effect = str.useEffect(() => {
    let Easing;
    const bound = Math.max(0, Date.now() - startTime);
    let num = 0;
    if (bound >= 100) {
      const _Math = Math;
      num = Math.ceil(bound / duration);
    }
    const diff = 2 - num;
    if (diff > 0) {
      let num2 = 0;
      if (0 !== num) {
        num2 = num * duration - bound;
      }
      set = sharedValue.set;
      const withDelay = _mod1662.withDelay;
      _mod1662;
      const withRepeat = _mod1662.withRepeat;
      _mod1662;
      const withSequence = _mod1662.withSequence;
      _mod1662;
      let obj = timing_timing;
      const withTimingResult = obj.withTiming(0, { duration: 0 });
      const obj2 = { duration, easing: Easing.inOut(_mod1662.Easing.ease) };
      const withTiming = timing_timing.withTiming;
      timing_timing;
      Easing = _mod1662.Easing;
      const result = set(withDelay(num2, withRepeat(withSequence(withTimingResult, withTiming(1, obj2)), diff)));
      return () => {
        const obj = startTime(token[4]);
        return obj.cancelAnimation(sharedValue);
      };
    }
  }, items3);
  let obj2 = { style: tmp.newSheenClip, pointerEvents: "none", children: closure_6(closure_8, obj3) };
  obj3 = { style: items4, children: closure_6(tmp11(token[15]), obj4) };
  items4 = [closure_4.absoluteFill, animatedStyle];
  obj4 = { style: closure_4.absoluteFill, colors: memo, locations, useAngle: true, angle: 110, angleCenter };
  return closure_6(View, obj2);
}
({ StyleSheet: closure_4, View } = react_native);
const SOUND_BUTTON_HEIGHT = SoundboardStyleConstants.SOUND_BUTTON_HEIGHT;
({ jsx: metroRequire, jsxs: metroImportDefault } = Fragment);
let module_1662 = module_1662_mod;
let closure_8 = module_1662.createAnimatedComponent(View);
const locations = [0.3, 0.5, 0.7];
const angleCenter = { x: 0.5, y: 0.5 };
let c11 = 1500;
let closure_12 = { damping: 10, stiffness: 300, mass: 1 };
let createStyles = createStyles_mod;
let obj = { button: obj2, buttonPressed: obj3, buttonDisabled: { opacity: 0.5 }, buttonPlaying: obj4, playingBackground: rect, newBackground: rect1, newSheenClip: rect2, emoji: { height: 24, width: 24, fontSize: num, lineHeight: 28 }, emojiWrapper: size, text: { marginHorizontal: 8 }, textPlaying: { marginHorizontal: 6 }, lock: size1 };
obj2 = { marginTop: 4, height: SOUND_BUTTON_HEIGHT, backgroundColor: nativeDefault.colors.CARD_BACKGROUND_DEFAULT, display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", borderRadius: nativeDefault.radii.lg, borderWidth: 1, borderColor: nativeDefault.colors.BORDER_MUTED };
createStyles = createStyles.createStyles;
const merged = Object.assign(nativeDefault.shadows.SHADOW_LOW);
obj3 = { backgroundColor: nativeDefault.colors.CARD_PRIMARY_PRESSED_BG };
obj4 = { borderStyle: "solid", borderWidth: 2, borderColor: nativeDefault.colors.REDESIGN_INPUT_CONTROL_SELECTED };
rect = { position: "absolute", top: 0, bottom: 0, start: 0, end: 0, backgroundColor: nativeDefault.colors.CARD_SECONDARY_BG, borderRadius: nativeDefault.radii.lg - 2 };
rect1 = { position: "absolute", top: 0, bottom: 0, start: 0, end: 0, backgroundColor: nativeDefault.colors.BACKGROUND_MOD_NORMAL, borderRadius: nativeDefault.radii.lg - 1 };
rect2 = { position: "absolute", top: 0, bottom: 0, start: 0, end: 0, overflow: "hidden", borderRadius: nativeDefault.radii.lg - 1 };
num = undefined;
if (PlatformUtils.isIOS()) {
  num = 24;
}
size = { display: "flex", alignItems: "center", justifyContent: "center", height: 40, width: 40, backgroundColor: nativeDefault.colors.BACKGROUND_MOD_MUTED, backgroundSize: 32, borderRadius: nativeDefault.radii.round, marginBottom: 8 };
size1 = { position: "absolute", top: nativeDefault.space.PX_12, end: nativeDefault.space.PX_12, width: 12, height: 12, tintColor: nativeDefault.colors.WHITE };
let closure_13 = createStyles(obj);
module_1662 = module_1662_mod;
let closure_14 = module_1662.createAnimatedComponent(Pressables.PressableOpacity);
let closure_15 = { code: "(function SoundButtonTsx1(){let[workletAnimationConfigSharedValuesPressed,workletAnimationConfigSharedValuesPlaying,withDelay,workletAnimationConfigPlayingAnimationDelay,withSpring,interpolate,workletAnimationConfigScaleFactorsPlaying,SPRING_CONFIG,workletAnimationConfigScaleFactorsPressed,workletAnimationConfigPressedRotationDegrees]=this.__closure;var _workletAnimationConf,_workletAnimationConf2;const isNotPressed=workletAnimationConfigSharedValuesPressed.get()===0;const isPlaying=workletAnimationConfigSharedValuesPlaying.get()>0;const shouldDoPlayingAnimation=isNotPressed&&isPlaying;const playingAnimationScaleValue=withDelay((_workletAnimationConf=workletAnimationConfigPlayingAnimationDelay)!==null&&_workletAnimationConf!==void 0?_workletAnimationConf:0,withSpring(interpolate(workletAnimationConfigSharedValuesPlaying.get(),[0,1],[1,workletAnimationConfigScaleFactorsPlaying]),SPRING_CONFIG));const pressedAnimationScaleValue=withSpring(interpolate(workletAnimationConfigSharedValuesPressed.get(),[0,1],[1,workletAnimationConfigScaleFactorsPressed]),SPRING_CONFIG);const rotationScaleValue=interpolate(workletAnimationConfigSharedValuesPressed.get(),[0,1],[0,(_workletAnimationConf2=workletAnimationConfigPressedRotationDegrees)!==null&&_workletAnimationConf2!==void 0?_workletAnimationConf2:0]);return{transform:[{scale:shouldDoPlayingAnimation?playingAnimationScaleValue:pressedAnimationScaleValue},{rotate:rotationScaleValue+\"deg\"}]};})" };
let closure_18 = { code: "(function SoundButtonTsx2(){let[interpolate,progress,buttonWidth]=this.__closure;return{transform:[{translateX:interpolate(progress.get(),[0,1],[-buttonWidth,buttonWidth])}]};})" };
const memoResult = react.memo(function SoundButtonComponent(sound) {
  let combined;
  let items6;
  let newSheenStartTime;
  let onPress;
  let tmp25;
  sound = sound.sound;
  const channel = sound.channel;
  let flag = sound.isSectionLocked;
  const style = sound.style;
  if (flag === undefined) {
    flag = false;
  }
  let flag2 = sound.isNew;
  if (flag2 === undefined) {
    flag2 = false;
  }
  ({ newSheenStartTime, onPress } = sound);
  let tmp = sound;
  const tmp2 = onPress;
  const obj = sound(onPress[16]);
  const buttonWidth = obj.useSoundButtonStyleConfig().buttonWidth;
  let tmp3 = null != sound.emojiId || null != sound.emojiName;
  const tmp4 = closure_13();
  const tmp5 = channel(tmp2[17])(sound, channel.id);
  const playSoundboardSound = tmp5.playSoundboardSound;
  const isPlayingSound = tmp5.isPlayingSound;
  const tmp6 = channel(tmp2[18]);
  const analyticsLocations = tmp6(channel(tmp2[19]).SOUNDBOARD_BUTTON).analyticsLocations;
  const tmpResult = tmp(tmp2[20]);
  const soundboardSoundLock = tmpResult.useSoundboardSoundLock(sound, channel);
  let isLocked = soundboardSoundLock.isLocked;
  const onLockedPress = soundboardSoundLock.onLockedPress;
  const items = [analyticsLocations, onLockedPress, playSoundboardSound, isLocked, onPress, sound];
  const lockedAccessibilityHint = soundboardSoundLock.lockedAccessibilityHint;
  const callback = playSoundboardSound.useCallback(() => {
    const tmp = isLocked;
    if (tmp) {
      onLockedPress();
    } else if (null != onPress) {
      tmp2(sound);
    } else {
      playSoundboardSound(analyticsLocations);
    }
  }, items);
  const tmpResult3 = tmp(tmp2[4]);
  const sharedValue = tmpResult3.useSharedValue(0);
  const tmpResult4 = tmp(tmp2[4]);
  const sharedValue1 = tmpResult4.useSharedValue(0);
  const items1 = [sharedValue];
  const items2 = [sharedValue];
  const callback1 = playSoundboardSound.useCallback(() => {
    const result = sharedValue.set(1);
  }, items1);
  const items3 = [isPlayingSound, sharedValue1, sharedValue];
  const callback2 = playSoundboardSound.useCallback(() => {
    const result = sharedValue.set(0);
  }, items2);
  const effect = playSoundboardSound.useEffect(() => {
    let num = 0;
    set = sharedValue1.set;
    if (isPlayingSound) {
      num = 1;
    }
    const result = set(num);
  }, items3);
  const obj2 = { pressed: sharedValue, playing: sharedValue1 };
  const pressed = obj2.pressed;
  const items4 = [channel, sound, analyticsLocations];
  const items5 = [tmp4.button, { width: buttonWidth }, , , , , ];
  let buttonPressed = null;
  const tmp14 = useAnimation({ sharedValues: obj2, scaleFactors: { pressed: 0.95, playing: 1.05 } });
  const tmp15 = pressed.get() > 0;
  const callback3 = playSoundboardSound.useCallback(() => {
    openSoundboardSoundPreviewActionSheetDefault(channel, sound, analyticsLocations[analyticsLocations.length - 1]);
  }, items4);
  const tmp19 = closure_14;
  if (tmp15) {
    buttonPressed = tmp4.buttonPressed;
  }
  items5[2] = buttonPressed;
  items5[3] = tmp14;
  let buttonPlaying = null;
  if (isPlayingSound) {
    buttonPlaying = tmp4.buttonPlaying;
  }
  items5[4] = buttonPlaying;
  let buttonDisabled = null;
  if (isLocked) {
    buttonDisabled = null;
    if (!flag) {
      buttonDisabled = tmp4.buttonDisabled;
    }
  }
  const obj3 = { style: items5, accessibilityRole: "button", accessibilityLabel: combined, accessibilityHint: lockedAccessibilityHint, onPressIn: callback1, onPressOut: callback2, onPress: callback, onLongPress: tmp25, children: items6 };
  items5[5] = buttonDisabled;
  items5[6] = style;
  const name = sound.name;
  if (flag2) {
    const intl = tmp(tmp2[22]).intl;
    const _HermesInternal = HermesInternal;
    combined = "" + name + ", " + intl.string(tmp(tmp2[22]).t.y2b7CA);
  } else {
    combined = name;
  }
  tmp25 = undefined;
  if (null == onPress) {
    tmp25 = callback3;
  }
  let tmp26 = isPlayingSound;
  if (tmp26) {
    const obj4 = { style: tmp4.playingBackground };
    tmp26 = onLockedPress(tmp18, obj4);
  }
  items6 = [tmp26, , , , ];
  let tmp28 = flag2 && !isPlayingSound;
  if (tmp28) {
    const obj5 = { style: tmp4.newBackground };
    tmp28 = onLockedPress(tmp18, obj5);
  }
  items6[1] = tmp28;
  if (flag2) {
    flag2 = !isPlayingSound;
  }
  if (flag2) {
    flag2 = null != newSheenStartTime;
  }
  if (flag2) {
    const obj6 = { startTime: newSheenStartTime, buttonWidth };
    flag2 = onLockedPress(NewSoundSheen, obj6);
  }
  items6[2] = flag2;
  if (tmp3) {
    const obj7 = { sharedValues: obj2, sound };
    tmp3 = onLockedPress(SoundButtonEmoji, obj7);
  }
  items6[3] = tmp3;
  const items7 = [tmp4.text, ];
  let textPlaying = null;
  const Text = tmp(tmp2[23]).Text;
  if (isPlayingSound) {
    textPlaying = tmp4.textPlaying;
  }
  const obj8 = { lineClamp: 1, style: items7, variant: "body-sm/semibold", children: sound.name };
  items7[1] = textPlaying;
  items6[4] = onLockedPress(Text, obj8);
  const children = [closure_7(tmp19, obj3), ];
  if (isLocked) {
    isLocked = !flag;
  }
  if (isLocked) {
    const obj9 = { style: tmp4.lock };
    isLocked = tmp34(tmp(tmp2[24]).LockIcon, obj9);
  }
  children[1] = isLocked;
  return closure_7(isLocked, { children });
});
size = size_mod;
let result = size.fileFinishedImporting("modules/soundboard/native/SoundButton.tsx");

export const NEW_SOUND_SHEEN_TOTAL_MS = 3000;
export const SoundButton = memoResult;
