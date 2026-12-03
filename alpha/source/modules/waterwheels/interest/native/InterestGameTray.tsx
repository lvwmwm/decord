// Module ID: 18619
// Function ID: 18620
// Name: InterestGameTray
// Dependencies: [32, 19, 17, 18270, 21, 575, 5154, 1657, 5683, 5689, 5698, 18289, 1112, 2711, 6926, 1710, 5672, 2]
// Exports: default

// Module 18619 (InterestGameTray)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import _mod1657 from "module_1657" /* 1657 */;
import _mod1710 from "module_1710" /* 1710 */;
import timing_timing from "timing/timing" /* 5698 */;
import LegacyBaseButton from "LegacyBaseButton" /* 6926 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import InterestGamePickerConstants from "InterestGamePickerConstants" /* 18270 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5154 */;
import size from "module_2" /* 2 */;

let max, set, set2, set3, tmp4;

let c10;
let c9;
let closure_12;
let map1;
let metroImportAll;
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
  const tmp = closure_17();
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
    sum = tmp2 + Math.min(reduceMotion(onExit[5]).space.PX_16, bound);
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
  const items1 = [closure_18, sharedValue21, sharedValue, sharedValue1, sharedValue2];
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
  items3 = [tmp.item, { width: 66, height: 86, zIndex: count - index }, animatedStyle];
  str = "auto";
  View = tmp9(tmp7[7]).View;
  if (index < 0) {
    str = "none";
  }
  obj4 = { style: tmp.art, children: tmp29(tmp9(tmp7[11]), { game, width: 66, imageWidth: 66, compact: true }) };
  return closure_12(View, obj3);
}
let View = react_native.View;
({ MAX_SELECTIONS: metroRequire, TRAY_ENTER_MS: metroImportDefault, TRAY_HELPER_ENTER: metroImportAll, TRAY_HELPER_ENTER_DELAY_MS: c9, TRAY_HELPER_ENTER_SCALE: c10, TRAY_HELPER_EXIT_MS: unpackModuleId } = InterestGamePickerConstants);
({ jsx: closure_12, jsxs: map1 } = Fragment);
let sum = 86 + nativeDefault.space.PX_24;
const PX_8 = nativeDefault.space.PX_8;
let PX_12 = nativeDefault.space.PX_12;
let createStyles = createStyles_mod;
let obj = { tray: obj2, viewportContainer: { flex: 1 }, editViewportContainer: { overflow: "hidden" }, viewport: { flex: 1, overflow: "hidden" }, editViewport: { position: "absolute", bottom: 0, left: 0, right: 0, height: sum }, item: obj3, art: obj4, helper: obj5 };
obj2 = { flex: 1, minWidth: 66 + 2 * PX_8 };
obj3 = { position: "absolute" };
createStyles = createStyles.createStyles;
let merged = Object.assign(nativeDefault.shadows.SHADOW_HIGH);
obj4 = { flex: 1, overflow: "hidden", borderRadius: nativeDefault.radii.md, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST };
obj5 = { position: "absolute", alignSelf: "center", bottom: 0, maxWidth: "100%", paddingHorizontal: nativeDefault.space.PX_8, paddingVertical: nativeDefault.space.PX_4, borderRadius: nativeDefault.radii.sm, backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGHEST };
const merged1 = Object.assign(nativeDefault.shadows.SHADOW_HIGH);
let closure_17 = createStyles(obj);
let closure_18 = { code: "(function InterestGameTrayTsx1(){let[opacity,x,y,rotation]=this.__closure;return{opacity:opacity.get(),transform:[{translateX:x.get()},{translateY:y.get()},{rotateZ:rotation.get()+\"deg\"}]};})" };
let closure_20 = { code: "(function InterestGameTrayTsx2(event,success){let[scheduleOnRN,onOpenDeck]=this.__closure;if(success&&(event.translationY<-30||event.velocityY<-500)){scheduleOnRN(onOpenDeck);}})" };
let closure_21 = { code: "(function InterestGameTrayTsx3(_event,success){let[scheduleOnRN,onOpenSheet]=this.__closure;if(success){scheduleOnRN(onOpenSheet);}})" };
let closure_22 = { code: "(function InterestGameTrayTsx4(){let[trayHeight]=this.__closure;return{height:trayHeight.get()};})" };
let closure_23 = { code: "(function InterestGameTrayTsx5(finished){let[helperEntrance]=this.__closure;if(finished){helperEntrance.set(0);}})" };
let closure_24 = { code: "(function InterestGameTrayTsx6(){let[helperOpacity,helperEntrance,tokens,TRAY_HELPER_ENTER_SCALE]=this.__closure;return{opacity:helperOpacity.get(),transform:[{translateY:(1-helperEntrance.get())*tokens.space.PX_4},{scale:TRAY_HELPER_ENTER_SCALE+(1-TRAY_HELPER_ENTER_SCALE)*helperEntrance.get()}]};})" };
let result = size.fileFinishedImporting("modules/waterwheels/interest/native/InterestGameTray.tsx");

export default function InterestGameTray(games) {
  let Text;
  let _undefined;
  let closure_6;
  let format;
  let intl4;
  let intl5;
  let intl6;
  let items10;
  let items13;
  let items14;
  let items8;
  let items9;
  let mapped;
  let num;
  let obj11;
  let obj13;
  let obj14;
  let obj15;
  let obj8;
  let reversed;
  let str2;
  let str3;
  let tmp22;
  let tmp23;
  let tmp27;
  let tmp28;
  let tmp29;
  let tmp30;
  let tmp31;
  let tmp34;
  let tmp35;
  let tmp42;
  games = games.games;
  const reduceMotion = games.reduceMotion;
  const firstRun = games.firstRun;
  const onOpenSheet = games.onOpenSheet;
  const onOpenDeck = games.onOpenDeck;
  let sharedValue2;
  let closure_11;
  let c12;
  let onExit;
  let tmp = closure_17();
  let obj = onOpenDeck;
  let tmp2 = onOpenSheet;
  let tmp3 = onOpenSheet(onOpenDeck.useState(0), 2);
  const width = tmp3[0];
  max = tmp3[1];
  let tmp5 = games.length >= 7;
  let closure_7 = tmp5;
  const tmp6 = games;
  const tmp7 = firstRun;
  let obj2 = games(firstRun[7]);
  const sharedValue = obj2.useSharedValue(0);
  let obj3 = games(firstRun[7]);
  const sharedValue1 = obj3.useSharedValue(0);
  const tmp10 = games(firstRun[7]);
  const useSharedValue = tmp10.useSharedValue;
  if (firstRun) {
    num = closure_14;
  } else {
    num = 0;
  }
  sharedValue2 = useSharedValue(num);
  const tmp12 = games.length > 0;
  closure_11 = tmp12;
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
  let obj5 = { count: games.length, max };
  let items1 = [tmp12, onOpenDeck, onOpenSheet];
  let items2 = [firstRun, tmp12, reduceMotion, sharedValue2];
  const formatToPlainStringResult1 = intl3.formatToPlainString(reduceMotion(tmp7[13]).v9v0uY, obj5);
  const memo = obj.useMemo(() => {
    let tmp10;
    let tmp11;
    let tmp12;
    let tmp5;
    let tmp6;
    let tmp7;
    let tmp = require;
    const Gesture = LegacyBaseButton.Gesture;
    let tmp3 = closure_11;
    const PanResult = Gesture.Pan();
    const enabledResult = PanResult.enabled(closure_11);
    const activeOffsetYResult = enabledResult.activeOffsetY(-10);
    const items = [closure_20, , ];
    const onEnd = activeOffsetYResult.failOffsetX([-15, 15]).onEnd;
    activeOffsetYResult.failOffsetX([-15, 15]);
    items[1] = _mod1710.scheduleOnRN;
    items[2] = onOpenDeck;
    let c0;
    let c1;
    [tmp5, tmp6, tmp7] = items;
    class InterestGameTrayTsx2 {
      constructor(arg0, arg1) {
        tmp = arg1;
        if (tmp) {
          tmp2 = arg0;
          num = -30;
          tmp3 = arg0.translationY < -30;
          if (!tmp3) {
            num2 = -500;
            tmp3 = arg0.velocityY < -500;
          }
          tmp = tmp3;
        }
        if (tmp) {
          tmp4 = closure_0;
          tmp5 = closure_1;
          tmp6 = closure_0(closure_1);
        }
        return;
      }
    }
    const items1 = [tmp6, tmp7];
    InterestGameTrayTsx2.__closure = items1;
    InterestGameTrayTsx2.__workletHash = 449051662697;
    InterestGameTrayTsx2.__initData = tmp5;
    const onEndResult = onEnd(InterestGameTrayTsx2);
    const Gesture2 = LegacyBaseButton.Gesture;
    const TapResult = Gesture2.Tap();
    const enabledResult1 = TapResult.enabled(tmp3);
    const items2 = [closure_21, , ];
    const onEnd2 = enabledResult1.maxDistance(10).onEnd;
    enabledResult1.maxDistance(10);
    items2[1] = _mod1710.scheduleOnRN;
    items2[2] = onOpenSheet;
    c0 = undefined;
    c1 = undefined;
    [tmp10, tmp11, tmp12] = items2;
    class InterestGameTrayTsx3 {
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
    const items3 = [tmp11, tmp12];
    InterestGameTrayTsx3.__closure = items3;
    InterestGameTrayTsx3.__workletHash = 8735727669052;
    InterestGameTrayTsx3.__initData = tmp10;
    const onEnd2Result = onEnd2(InterestGameTrayTsx3);
    const Gesture3 = LegacyBaseButton.Gesture;
    return Gesture3.Exclusive(onEndResult, onEnd2Result);
  }, items1);
  const effect = obj.useEffect(() => {
    let num;
    const tmp = firstRun;
    if (tmp) {
      num = sum;
    } else {
      num = 0;
    }
    let withTimingResult = num;
    set = sharedValue2.set;
    if (!reduceMotion) {
      let num2 = 120;
      const withTiming = timing_timing.withTiming;
      timing_timing;
      if (closure_11) {
        num2 = metroImportDefault;
      }
      const obj = { duration: num2 };
      withTimingResult = withTiming(num, obj);
    }
    const result = set(withTimingResult);
  }, items2);
  let items3 = [closure_22, sharedValue2];
  let c0;
  [tmp22, tmp23] = items3;
  const tmp6Result = tmp6(tmp7[7]);
  class InterestGameTrayTsx4 {
    constructor() {
      const obj = { height: _undefined.get() };
      return obj;
    }
  }
  const items4 = [tmp23];
  InterestGameTrayTsx4.__closure = items4;
  InterestGameTrayTsx4.__workletHash = 7295165934033;
  InterestGameTrayTsx4.__initData = tmp22;
  const items5 = [sharedValue1, sharedValue, reduceMotion, tmp5];
  const animatedStyle = tmp6Result.useAnimatedStyle(InterestGameTrayTsx4);
  const effect1 = obj.useEffect(() => {
    let tmp10;
    let tmp11;
    let tmp = require;
    let obj = _mod1657;
    let obj2 = sharedValue;
    obj.cancelAnimation(sharedValue);
    const obj3 = _mod1657;
    obj3.cancelAnimation(sharedValue1);
    const tmp5 = reduceMotion;
    if (tmp5) {
      const _Number = Number;
      let result = obj2.set(Number(closure_7));
      const _Number2 = Number;
      const result1 = obj4.set(Number(closure_7));
    } else if (closure_7) {
      const result2 = set(0);
      const result3 = obj4.set(0);
      set2 = obj2.set;
      const withDelay = _mod1657.withDelay;
      _mod1657;
      const tmpResult5 = timing_timing;
      set2(withDelay(React4, tmpResult5.withTiming(1, metroImportAll)));
      set3 = sharedValue1.set;
      const withDelay2 = _mod1657.withDelay;
      _mod1657;
      const tmpResult7 = timing_timing;
      set3(withDelay2(React4, tmpResult7.withTiming(1, metroImportAll)));
    } else {
      const items = [closure_23, sharedValue1];
      let c0;
      const obj5 = { duration: unpackModuleId };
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
  }, items5);
  const items6 = [closure_24, sharedValue, sharedValue1, , ];
  const useAnimatedStyle = tmp6(tmp7[7]).useAnimatedStyle;
  tmp6(tmp7[7]);
  items6[3] = reduceMotion(tmp7[5]);
  items6[4] = sharedValue2;
  c0 = undefined;
  let c1;
  let c2;
  let c3;
  [tmp27, tmp28, tmp29, tmp30, tmp31] = items6;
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
  const items7 = [tmp28, tmp29, tmp30, tmp31];
  InterestGameTrayTsx6.__closure = items7;
  InterestGameTrayTsx6.__workletHash = 12627776754807;
  InterestGameTrayTsx6.__initData = tmp27;
  const animatedStyle1 = useAnimatedStyle(InterestGameTrayTsx6);
  [tmp34, tmp35] = tmp2(obj.useState({ games, displayed: games }), 2);
  c12 = tmp35;
  tmp2(obj.useState({ games, displayed: games }), 2);
  if (tmp34.games !== games) {
    let displayed = tmp34.displayed;
    const obj6 = { games, displayed: items8 };
    items8 = [];
    let num2 = 0;
    HermesBuiltin.arraySpread(items8, games, HermesBuiltin.arraySpread(items8, displayed.filter((item) => {
      let closure_0 = item;
      return !games.some((id) => id.id === id.id);
    }), 0));
    tmp35(obj6);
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
  const obj7 = { gesture: memo, children: tmp42(View, obj8) };
  const GestureDetector = tmp6(tmp7[14]).GestureDetector;
  obj8 = {
    style: items9,
    onLayout(nativeEvent) {
      return closure_6(nativeEvent.nativeEvent.layout.width);
    },
    accessible: tmp12,
    accessibilityRole: "button",
    accessibilityLabel: "" + stringResult + ". " + formatToPlainStringResult + ". " + formatToPlainStringResult1,
    accessibilityActions: items10,
    onAccessibilityAction(nativeEvent) {
      nativeEvent = nativeEvent.nativeEvent;
      if ("activate" === nativeEvent.actionName) {
        onOpenSheet();
      } else if ("expand" === nativeEvent.actionName) {
        onOpenDeck();
      }
    },
    children: items13
  };
  items9 = [tmp.tray, animatedStyle];
  View = tmp13(tmp7[7]).View;
  items10 = [{ name: "activate", label: stringResult }, ];
  const obj9 = { name: "expand", label: intl4.string(tmp6(tmp7[12]).t.dcl9MQ) };
  intl4 = tmp6(tmp7[12]).intl;
  items10[1] = obj9;
  const items11 = [tmp.viewportContainer, ];
  const tmp44 = !firstRun && tmp.editViewportContainer;
  items11[1] = tmp44;
  let str = "none";
  const obj10 = { style: items11, pointerEvents: str2, children: c12(width, obj11) };
  str2 = "none";
  tmp42 = onExit;
  if (tmp12) {
    str2 = "auto";
  }
  const items12 = [tmp.viewport, ];
  obj11 = { style: items12, pointerEvents: str, accessibilityElementsHidden: true, importantForAccessibility: "no-hide-descendants", children: mapped };
  const tmp45 = !firstRun && tmp.editViewport;
  items12[1] = tmp45;
  if (tmp12) {
    str = "auto";
  }
  mapped = width > 0;
  if (mapped) {
    const displayed1 = tmp34.displayed;
    mapped = displayed1.map((game) => {
      let num;
      let closure_0 = game;
      const findIndexResult = games.findIndex((id) => id.id === id.id);
      const obj = { game, index: num, count: games.length, width, reduceMotion, firstRun, onExit };
      num = -1;
      const tmp2 = authStore2;
      const tmp3 = TrayCover;
      if (findIndexResult >= 0) {
        num = arr.length - 1 - findIndexResult;
      }
      return tmp2(tmp3, obj, game.id);
    });
  }
  items13 = [c12(width, obj10), ];
  const obj12 = { pointerEvents: "none", style: items14, accessibilityElementsHidden: !tmp5, importantForAccessibility: str3, children: c12(Text, obj13) };
  items14 = [tmp.helper, animatedStyle1];
  str3 = "no-hide-descendants";
  const View2 = tmp13(tmp7[7]).View;
  if (tmp5) {
    str3 = "auto";
  }
  obj13 = { variant: "body-xs/medium", color: "text-default", accessibilityLabel: intl5.formatToPlainString(reduceMotion(tmp7[13]).v9v0uY, obj14), children: intl6.format(reduceMotion(tmp7[13])["8g6QdR"], obj15) };
  Text = tmp6(tmp7[16]).Text;
  intl5 = tmp6(tmp7[12]).intl;
  obj14 = { count: games.length, max };
  intl6 = tmp6(tmp7[12]).intl;
  obj15 = { count: games.length, max };
  items13[1] = c12(View2, obj12);
  return c12(GestureDetector, obj7);
};
