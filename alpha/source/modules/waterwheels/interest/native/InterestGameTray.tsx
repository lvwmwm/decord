// Module ID: 18685
// Function ID: 18686
// Name: InterestGameTray
// Dependencies: [32, 19, 17, 18337, 21, 575, 5218, 1658, 5747, 5753, 5762, 18358, 1113, 2712, 6993, 1711, 5736, 2]
// Exports: default

// Module 18685 (InterestGameTray)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import _mod1658 from "module_1658" /* 1658 */;
import _mod1711 from "module_1711" /* 1711 */;
import timing_timing from "timing/timing" /* 5762 */;
import LegacyBaseButton from "LegacyBaseButton" /* 6993 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import InterestGamePickerConstants from "InterestGamePickerConstants" /* 18337 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5218 */;
import size_mod from "module_2" /* 2 */;

let max, set, set2, set3;

let INTEREST_GAME_TRAY_HEIGHT;
let c10;
let c9;
let closure_12;
let closure_14;
let closure_15;
let map1;
let metroImportDefault;
let metroRequire;
let obj2;
let obj3;
let obj4;
let obj5;
let unpackModuleId;
function TrayCover(game) {
  let count;
  let firstRun;
  let index;
  let items3;
  let num8;
  let obj4;
  let onExit;
  let reduceMotion;
  let str;
  let tmp23;
  let tmp24;
  let tmp25;
  let tmp26;
  let tmp27;
  let tmp7;
  let tmp9;
  game = game.game;
  ({ index, count, reduceMotion } = game);
  ({ firstRun, onExit } = game);
  let num6;
  let sum1;
  let sum2;
  let first;
  let sharedValue;
  let sharedValue1;
  let sharedValue2;
  let sharedValue21;
  let closure_11;
  const width = game.width;
  const tmp = closure_18();
  let num = 56;
  if (count > 3) {
    let num2 = 5;
    num = 156;
    if (count <= 5) {
      num = 93;
    }
  }
  const bound = Math.min(num, Math.max(0, width - 66 - 2 * PX_8));
  if (count <= 1) {
    const _Math = Math;
    const sum = tmp2 + Math.min(reduceMotion(onExit[5]).space.PX_16, bound);
    PX_12 = reduceMotion(onExit[5]).space.PX_12;
    sum2 = PX_12;
    sum1 = sum;
    num6 = 0;
    tmp7 = onExit;
    tmp9 = reduceMotion;
  } else {
    const _Math2 = Math;
    let result = Math.max(0, index) / (count - 1);
    let num5 = 6;
    if (count > 3) {
      num5 = 7 + (count - 5) / 5 * 3;
    }
    const diff = 2 * result - 1;
    num6 = diff * num5;
    sum1 = tmp2 + bound * result;
    tmp7 = onExit;
    sum2 = reduceMotion(onExit[5]).space.PX_12 + (1 - diff * diff) * -reduceMotion(onExit[5]).space.PX_4;
    tmp9 = reduceMotion;
  }
  let obj = sum1;
  const useState = sum1.useState;
  if (firstRun) {
    firstRun = 1 === count;
  }
  first = num6(useState(firstRun), 1)[0];
  let obj2 = game(tmp7[7]);
  sharedValue = obj2.useSharedValue(sum1);
  let num7 = 0;
  const useSharedValue = game(tmp7[7]).useSharedValue;
  const tmp16 = game(tmp7[7]);
  if (!reduceMotion) {
    num7 = 0;
    if (!first) {
      num7 = PX_12;
    }
  }
  sharedValue1 = useSharedValue(sum2 + num7);
  const tmp14Result = game(tmp7[7]);
  sharedValue2 = tmp14Result.useSharedValue(num6);
  const useSharedValue2 = tmp14(tmp7[7]).useSharedValue;
  game(tmp7[7]);
  if (reduceMotion) {
    num8 = 1;
  } else {
    num8 = 0;
  }
  sharedValue21 = useSharedValue2(num8);
  closure_11 = tmp21;
  let items = [num6, first, tmp21, game.id, onExit, sharedValue21, reduceMotion, sharedValue2, sum1, sum2, sharedValue, sharedValue1];
  const effect = obj.useEffect(() => {
    let withTimingResult1;
    if (!closure_11) {
      let withSpringResult;
      let withSpringResult1;
      let withTimingResult;
      set = sharedValue.set;
      if (reduceMotion) {
        withSpringResult = sum1;
      } else {
        const obj = game(onExit[8]);
        withSpringResult = obj.withSpring(sum1, game(onExit[9]).springStandard);
      }
      const result = set(withSpringResult);
      set2 = sharedValue1.set;
      if (reduceMotion) {
        withSpringResult1 = sum2;
      } else {
        const obj2 = game(onExit[8]);
        withSpringResult1 = obj2.withSpring(sum2, game(onExit[9]).springStandard);
      }
      set2(withSpringResult1);
      set3 = sharedValue2.set;
      if (reduceMotion) {
        withTimingResult = num6;
      } else {
        const obj3 = game(onExit[10]);
        withTimingResult = obj3.withTiming(num6, { duration: 120 });
      }
      set3(withTimingResult);
    }
    if (!reduceMotion) {
      const tmp28 = first;
      if (tmp28) {
        tmp26(withTimingResult1);
        if (closure_11) {
          let num2 = 120;
          const _setTimeout = setTimeout;
          if (tmp27) {
            num2 = 0;
          }
          const id = _setTimeout(() => onExit(id.id), num2);
          return () => clearTimeout(id);
        }
      }
      let num = 1;
      const withTiming = game(onExit[10]).withTiming;
      game(onExit[10]);
      if (closure_11) {
        num = 0;
      }
      withTimingResult1 = withTiming(num, { duration: 120 });
    }
    withTimingResult1 = Number(!tmp);
  }, items);
  const items1 = [closure_19, sharedValue21, sharedValue, sharedValue1, sharedValue2];
  let c0;
  let c1;
  let c2;
  let c3;
  [tmp23, tmp24, tmp25, tmp26, tmp27] = items1;
  const tmp14Result4 = game(tmp7[7]);
  class InterestGameTrayTsx1 {
    constructor() {
      let items;
      const obj = { opacity: _undefined.get(), transform: items };
      items = [{ translateX: _undefined2.get() }, , ];
      ({ translateX: _undefined2.get() });
      items[1] = { translateY: _undefined3.get() };
      ({ translateY: _undefined3.get() });
      items[2] = { rotateZ: "" + _undefined4.get() + "deg" };
      ({ rotateZ: "" + _undefined4.get() + "deg" });
      return obj;
    }
  }
  const items2 = [tmp24, tmp25, tmp26, tmp27];
  InterestGameTrayTsx1.__closure = items2;
  InterestGameTrayTsx1.__workletHash = 3577041238824;
  InterestGameTrayTsx1.__initData = tmp23;
  const animatedStyle = tmp14Result4.useAnimatedStyle(InterestGameTrayTsx1);
  let obj3 = { style: items3, pointerEvents: str, accessible: false, accessibilityElementsHidden: true, importantForAccessibility: "no-hide-descendants", children: tmp29(sum2, obj4) };
  items3 = [tmp.item, , ];
  size = { width: 66, height: sharedValue, zIndex: count - index };
  items3[1] = size;
  items3[2] = animatedStyle;
  str = "auto";
  View = tmp9(tmp7[7]).View;
  if (index < 0) {
    str = "none";
  }
  obj4 = { style: tmp.art, children: tmp29(tmp9(tmp7[11]), { game, width: 66, imageWidth: 66, compact: true }) };
  return closure_14(View, obj3);
}
let View = react_native.View;
({ MAX_SELECTIONS: metroRequire, INTEREST_GAME_TRAY_CARD_HEIGHT: metroImportDefault, INTEREST_GAME_TRAY_HEIGHT } = InterestGamePickerConstants);
({ TRAY_ENTER_MS: c9, TRAY_HELPER_ENTER: c10, TRAY_HELPER_ENTER_DELAY_MS: unpackModuleId, TRAY_HELPER_ENTER_SCALE: closure_12, TRAY_HELPER_EXIT_MS: map1 } = InterestGamePickerConstants);
({ jsx: closure_14, jsxs: closure_15 } = Fragment);
const PX_8 = nativeDefault.space.PX_8;
let PX_12 = nativeDefault.space.PX_12;
let createStyles = createStyles_mod;
let obj = { tray: obj2, viewportContainer: { flex: 1 }, viewport: { flex: 1 }, editViewport: { position: "absolute", bottom: 0, left: 0, right: 0, height: INTEREST_GAME_TRAY_HEIGHT }, item: obj3, art: obj4, helper: obj5 };
obj2 = { flex: 1, minWidth: 66 + 2 * PX_8 };
obj3 = { position: "absolute", borderRadius: nativeDefault.radii.md, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST };
createStyles = createStyles.createStyles;
let merged = Object.assign(nativeDefault.shadows.SHADOW_HIGH);
obj4 = { flex: 1, overflow: "hidden", borderRadius: nativeDefault.radii.md, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST };
obj5 = { position: "absolute", alignSelf: "center", bottom: 0, maxWidth: "100%", paddingHorizontal: nativeDefault.space.PX_8, paddingVertical: nativeDefault.space.PX_4, borderRadius: nativeDefault.radii.sm, backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGHEST };
const merged1 = Object.assign(nativeDefault.shadows.SHADOW_HIGH);
let closure_18 = createStyles(obj);
let closure_19 = { code: "(function InterestGameTrayTsx1(){let[opacity,x,y,rotation]=this.__closure;return{opacity:opacity.get(),transform:[{translateX:x.get()},{translateY:y.get()},{rotateZ:rotation.get()+\"deg\"}]};})" };
let closure_21 = { code: "(function InterestGameTrayTsx2(_event,success){let[scheduleOnRN,onOpenSheet]=this.__closure;if(success){scheduleOnRN(onOpenSheet);}})" };
let closure_22 = { code: "(function InterestGameTrayTsx3(){let[trayHeight]=this.__closure;return{height:trayHeight.get()};})" };
let closure_23 = { code: "(function InterestGameTrayTsx4(){let[trayHeight,INTEREST_GAME_TRAY_HEIGHT]=this.__closure;return{overflow:trayHeight.get()<INTEREST_GAME_TRAY_HEIGHT?'hidden':'visible'};})" };
let closure_24 = { code: "(function InterestGameTrayTsx5(finished){let[helperEntrance]=this.__closure;if(finished){helperEntrance.set(0);}})" };
let closure_25 = { code: "(function InterestGameTrayTsx6(){let[helperOpacity,helperEntrance,tokens,TRAY_HELPER_ENTER_SCALE]=this.__closure;return{opacity:helperOpacity.get(),transform:[{translateY:(1-helperEntrance.get())*tokens.space.PX_4},{scale:TRAY_HELPER_ENTER_SCALE+(1-TRAY_HELPER_ENTER_SCALE)*helperEntrance.get()}]};})" };
let size = size_mod;
let result = size.fileFinishedImporting("modules/waterwheels/interest/native/InterestGameTray.tsx");

export default function InterestGameTray(games) {
  let Text;
  let _undefined;
  let closure_6;
  let format;
  let intl4;
  let intl5;
  let items10;
  let items11;
  let items12;
  let items15;
  let items16;
  let mapped;
  let num2;
  let obj10;
  let obj12;
  let obj8;
  let reduceMotion;
  let reversed;
  let selectionCount;
  let str2;
  let str3;
  let tmp22;
  let tmp23;
  let tmp25;
  let tmp26;
  let tmp27;
  let tmp31;
  let tmp32;
  let tmp33;
  let tmp34;
  let tmp35;
  let tmp38;
  let tmp39;
  let tmp46;
  let tmp48;
  games = games.games;
  ({ selectionCount, reduceMotion } = games);
  const firstRun = games.firstRun;
  const onOpenSheet = games.onOpenSheet;
  let width;
  max = undefined;
  let sharedValue;
  let sharedValue1;
  let sharedValue2;
  let closure_10;
  let c11;
  let onExit;
  let tmp = closure_18();
  let obj = width;
  let tmp2 = onOpenSheet;
  let tmp3 = onOpenSheet(width.useState(0), 2);
  width = tmp3[0];
  let closure_5 = tmp3[1];
  let tmp5 = games.length > 0;
  if (tmp5) {
    let num = 7;
    tmp5 = selectionCount >= 7;
  }
  max = tmp5;
  const tmp7 = firstRun;
  let obj2 = games(firstRun[7]);
  sharedValue = obj2.useSharedValue(0);
  let obj3 = games(firstRun[7]);
  sharedValue1 = obj3.useSharedValue(0);
  const tmp10 = games(firstRun[7]);
  const useSharedValue = tmp10.useSharedValue;
  if (firstRun) {
    num2 = sharedValue1;
  } else {
    num2 = 0;
  }
  sharedValue2 = useSharedValue(num2);
  closure_10 = tmp12;
  const intl = tmp6(tmp7[12]).intl;
  const stringResult = intl.string(reduceMotion(tmp7[13]).OiGO6k);
  const intl2 = tmp6(tmp7[12]).intl;
  const formatToPlainString = intl2.formatToPlainString;
  const obj4 = { games: format(reversed.map((name) => name.name)) };
  const prop = reduceMotion(tmp7[13])["V/fzLc"];
  const self = this;
  const listFormat = new Intl.ListFormat(tmp6(tmp7[12]).intl.currentLocale, { type: "conjunction" });
  let items = [...games];
  format = listFormat.format;
  reversed = items.reverse();
  const formatToPlainStringResult = formatToPlainString(prop, obj4);
  const intl3 = tmp6(tmp7[12]).intl;
  let obj5 = { count: selectionCount, max };
  let items1 = [tmp12, onOpenSheet];
  const items2 = [firstRun, tmp12, reduceMotion, sharedValue2];
  const formatToPlainStringResult1 = intl3.formatToPlainString(reduceMotion(tmp7[13]).v9v0uY, obj5);
  const memo = obj.useMemo(() => {
    let tmp2;
    let tmp3;
    let tmp4;
    const Gesture = LegacyBaseButton.Gesture;
    const TapResult = Gesture.Tap();
    const enabledResult = TapResult.enabled(closure_10);
    const items = [closure_21, , ];
    const onEnd = enabledResult.maxDistance(10).onEnd;
    enabledResult.maxDistance(10);
    items[1] = _mod1711.scheduleOnRN;
    items[2] = onOpenSheet;
    let c0;
    let c1;
    [tmp2, tmp3, tmp4] = items;
    class InterestGameTrayTsx2 {
      constructor(arg0, arg1) {
        tmp = arg1;
        if (tmp) {
          tmp2 = closure_0;
          tmp3 = closure_1;
          tmp4 = closure_0(closure_1);
        }
        return;
      }
    }
    const items1 = [tmp3, tmp4];
    InterestGameTrayTsx2.__closure = items1;
    InterestGameTrayTsx2.__workletHash = 13852766574109;
    InterestGameTrayTsx2.__initData = tmp2;
    return onEnd(InterestGameTrayTsx2);
  }, items1);
  const effect = obj.useEffect(() => {
    let num;
    const tmp = firstRun;
    if (tmp) {
      num = INTEREST_GAME_TRAY_HEIGHT;
    } else {
      num = 0;
    }
    let withTimingResult = num;
    set = sharedValue2.set;
    if (!reduceMotion) {
      let num2 = 120;
      const withTiming = timing_timing.withTiming;
      timing_timing;
      if (closure_10) {
        num2 = React4;
      }
      const obj = { duration: num2 };
      withTimingResult = withTiming(num, obj);
    }
    const result = set(withTimingResult);
  }, items2);
  const items3 = [closure_22, sharedValue2];
  let c0;
  [tmp22, tmp23] = items3;
  const tmp6Result = games(tmp7[7]);
  class InterestGameTrayTsx3 {
    constructor() {
      const obj = { height: _undefined.get() };
      return obj;
    }
  }
  const items4 = [tmp23];
  InterestGameTrayTsx3.__closure = items4;
  InterestGameTrayTsx3.__workletHash = 11524508386358;
  InterestGameTrayTsx3.__initData = tmp22;
  const animatedStyle = tmp6Result.useAnimatedStyle(InterestGameTrayTsx3);
  const items5 = [closure_23, sharedValue2, sharedValue1];
  c0 = undefined;
  let c1;
  [tmp25, tmp26, tmp27] = items5;
  const tmp6Result3 = games(tmp7[7]);
  class InterestGameTrayTsx4 {
    constructor() {
      let overflow = "visible";
      if (_undefined.get() < c1) {
        overflow = "hidden";
      }
      return { overflow };
    }
  }
  const items6 = [tmp26, tmp27];
  InterestGameTrayTsx4.__closure = items6;
  InterestGameTrayTsx4.__workletHash = 10085260548803;
  InterestGameTrayTsx4.__initData = tmp25;
  const items7 = [sharedValue1, sharedValue, reduceMotion, tmp5];
  const animatedStyle1 = tmp6Result3.useAnimatedStyle(InterestGameTrayTsx4);
  const effect1 = obj.useEffect(() => {
    let tmp10;
    let tmp11;
    let tmp = require;
    let obj = _mod1658;
    let obj2 = sharedValue;
    obj.cancelAnimation(sharedValue);
    const obj3 = _mod1658;
    obj3.cancelAnimation(sharedValue1);
    const tmp5 = reduceMotion;
    if (tmp5) {
      const _Number = Number;
      let result = obj2.set(Number(closure_6));
      const _Number2 = Number;
      const result1 = obj4.set(Number(closure_6));
    } else if (closure_6) {
      const result2 = set(0);
      const result3 = obj4.set(0);
      set2 = obj2.set;
      const withDelay = _mod1658.withDelay;
      _mod1658;
      const tmpResult5 = timing_timing;
      set2(withDelay(unpackModuleId, tmpResult5.withTiming(1, authStore)));
      set3 = sharedValue1.set;
      const withDelay2 = _mod1658.withDelay;
      _mod1658;
      const tmpResult7 = timing_timing;
      set3(withDelay2(unpackModuleId, tmpResult7.withTiming(1, authStore)));
    } else {
      const items = [closure_24, sharedValue1];
      let c0;
      const obj5 = { duration: map1 };
      [tmp10, tmp11] = items;
      const tmpResult8 = timing_timing;
      class InterestGameTrayTsx5 {
        constructor(arg0) {
          tmp = arg0;
          if (tmp) {
            tmp2 = closure_0;
            num = 0;
            result = closure_0.set(0);
          }
          return;
        }
      }
      const items1 = [tmp11];
      InterestGameTrayTsx5.__closure = items1;
      InterestGameTrayTsx5.__workletHash = 9783758395669;
      InterestGameTrayTsx5.__initData = tmp10;
      const result4 = set(tmpResult8.withTiming(0, obj5, "respect-motion-settings", InterestGameTrayTsx5));
    }
  }, items7);
  const items8 = [closure_25, sharedValue, sharedValue1, , ];
  const useAnimatedStyle = tmp6(tmp7[7]).useAnimatedStyle;
  games(tmp7[7]);
  items8[3] = reduceMotion(tmp7[5]);
  items8[4] = onExit;
  c0 = undefined;
  c1 = undefined;
  let c2;
  let c3;
  [tmp31, tmp32, tmp33, tmp34, tmp35] = items8;
  class InterestGameTrayTsx6 {
    constructor() {
      let diff;
      let items;
      const obj = { opacity: _undefined.get(), transform: items };
      items = [{ translateY: (1 - _undefined2.get()) * _undefined3.space.PX_4 }, ];
      const obj3 = { scale: c3 + diff * _undefined2.get() };
      diff = 1 - c3;
      ({ translateY: (1 - _undefined2.get()) * _undefined3.space.PX_4 });
      items[1] = obj3;
      return obj;
    }
  }
  const items9 = [tmp32, tmp33, tmp34, tmp35];
  InterestGameTrayTsx6.__closure = items9;
  InterestGameTrayTsx6.__workletHash = 12627776754807;
  InterestGameTrayTsx6.__initData = tmp31;
  const animatedStyle2 = useAnimatedStyle(InterestGameTrayTsx6);
  [tmp38, tmp39] = tmp2(obj.useState({ games, displayed: games }), 2);
  c11 = tmp39;
  tmp2(obj.useState({ games, displayed: games }), 2);
  if (tmp38.games !== games) {
    let displayed = tmp38.displayed;
    const obj6 = { games, displayed: items10 };
    items10 = [];
    HermesBuiltin.arraySpread(items10, games, HermesBuiltin.arraySpread(items10, displayed.filter((item) => {
      let closure_0 = item;
      return !games.some((id) => id.id === id.id);
    }), 0));
    tmp39(obj6);
  }
  onExit = obj.useCallback((arg0) => {
    let closure_0 = arg0;
    return _undefined((games) => {
      let displayed;
      games = games.games;
      let tmp = games;
      if (!games.some((id) => id.id === closure_1_0)) {
        const obj = { displayed: displayed.filter((id) => id.id !== closure_1_0) };
        const merged = Object.assign(games);
        displayed = games.displayed;
        tmp = obj;
      }
      return tmp;
    });
  }, []);
  const obj7 = { gesture: memo, children: tmp46(View, obj8) };
  const GestureDetector = tmp6(tmp7[14]).GestureDetector;
  obj8 = {
    style: items11,
    onLayout(nativeEvent) {
      return closure_5(nativeEvent.nativeEvent.layout.width);
    },
    accessible: games.length > 0,
    accessibilityRole: "button",
    accessibilityLabel: "" + stringResult + ". " + formatToPlainStringResult + ". " + formatToPlainStringResult1,
    accessibilityActions: items12,
    onAccessibilityAction(nativeEvent) {
      if ("activate" === nativeEvent.nativeEvent.actionName) {
        onOpenSheet();
      }
    },
    children: items15
  };
  items11 = [tmp.tray, animatedStyle];
  View = tmp13(tmp7[7]).View;
  items12 = [{ name: "activate", label: stringResult }];
  const items13 = [tmp.viewportContainer, ];
  let tmp47 = !firstRun;
  const View2 = tmp13(tmp7[7]).View;
  tmp46 = closure_15;
  if (!firstRun) {
    tmp47 = animatedStyle1;
  }
  items13[1] = tmp47;
  let str = "none";
  const obj9 = { style: items13, pointerEvents: str2, children: closure_14(tmp48, obj10) };
  str2 = "none";
  if (games.length > 0) {
    str2 = "auto";
  }
  const items14 = [tmp.viewport, ];
  let editViewport = !firstRun;
  tmp48 = closure_5;
  if (!firstRun) {
    editViewport = tmp.editViewport;
  }
  obj10 = { style: items14, pointerEvents: str, accessibilityElementsHidden: true, importantForAccessibility: "no-hide-descendants", children: mapped };
  items14[1] = editViewport;
  if (games.length > 0) {
    str = "auto";
  }
  mapped = width > 0;
  if (mapped) {
    const displayed1 = tmp38.displayed;
    mapped = displayed1.map((game) => {
      let num;
      let closure_0 = game;
      const findIndexResult = games.findIndex((id) => id.id === id.id);
      const obj = { game, index: num, count: games.length, width, reduceMotion, firstRun, onExit };
      num = -1;
      const tmp2 = gesture;
      const tmp3 = TrayCover;
      if (findIndexResult >= 0) {
        num = arr.length - 1 - findIndexResult;
      }
      return tmp2(tmp3, obj, game.id);
    });
  }
  items15 = [closure_14(View2, obj9), ];
  const obj11 = { pointerEvents: "none", style: items16, accessibilityElementsHidden: !tmp5, importantForAccessibility: str3, children: closure_14(Text, obj12) };
  items16 = [tmp.helper, animatedStyle2];
  str3 = "no-hide-descendants";
  const View3 = tmp13(tmp7[7]).View;
  if (tmp5) {
    str3 = "auto";
  }
  obj12 = { variant: "body-xs/medium", color: "text-default", accessibilityLabel: intl4.formatToPlainString(reduceMotion(tmp7[13]).v9v0uY, { count: selectionCount, max }), children: intl5.format(reduceMotion(tmp7[13])["8g6QdR"], { count: selectionCount, max }) };
  Text = tmp6(tmp7[16]).Text;
  intl4 = tmp6(tmp7[12]).intl;
  intl5 = tmp6(tmp7[12]).intl;
  items15[1] = closure_14(View3, obj11);
  return closure_14(GestureDetector, obj7);
};
