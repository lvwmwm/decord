// Module ID: 18598
// Function ID: 18599
// Name: InterestGameTray
// Dependencies: [32, 19, 17, 18568, 21, 575, 5242, 1659, 5788, 18588, 1500, 1634, 1113, 2689, 7023, 1712, 5762, 2]
// Exports: default

// Module 18598 (InterestGameTray)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import _mod1659 from "module_1659" /* 1659 */;
import _mod1712 from "module_1712" /* 1712 */;
import timing_timing from "timing/timing" /* 5788 */;
import LegacyBaseButton from "LegacyBaseButton" /* 7023 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react_mod from "react" /* 19 */;
import InterestGamePickerConstants from "InterestGamePickerConstants" /* 18568 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5242 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let set, set2, set3;

let INTEREST_GAME_TRAY_HEIGHT;
let c10;
let c9;
let closure_12;
let closure_14;
let closure_15;
let closure_16;
let map1;
let metroImportDefault;
let metroRequire;
let obj3;
let obj4;
let obj5;
let obj6;
let unpackModuleId;
function playfulPileFrame(arg0, count, c8) {
  let num21;
  let num22;
  let num = 1;
  if (count > 1) {
    num = 3;
    if (count > 3) {
      num = 10;
      if (count <= 5) {
        num = 5;
      }
    }
  }
  let num4 = 0;
  if (count > 1) {
    num4 = arg0 / (count - 1) * (arr.length - 1);
  }
  const tmp = obj[num][Math.floor(Math, num4)];
  let num5 = 0;
  const tmp2 = obj[num][Math.ceil(Math, num4)];
  if (count > 1) {
    num5 = arg0 / (count - 1) * 2 - 1;
  }
  const bound = Math.max(0, Math.min(1, (count - 5) / 5));
  let num7 = 6;
  if (count > 3) {
    num7 = 7 + 3 * bound;
  }
  let result = num5 * num7;
  if (10 === count) {
    let diff;
    if (arg0 < 5) {
      diff = 10 - 2 * arg0;
    } else {
      diff = -2 - 2 * (arg0 - 5);
    }
    result = -diff;
  }
  let num12 = 3;
  if (count > 3) {
    num12 = 4 - bound;
  }
  let num14 = -3;
  if (count > 3) {
    num14 = -2 - 4 * bound;
  }
  let num17 = 1;
  const _Math = Math;
  if (count > 5) {
    num17 = (93 + 62 * bound) / 156;
  }
  const point = { x: PX_8 + (tmp + num4 % 1 * (tmp2 - tmp) - PX_8) * min(num17, Math.max(0, c8 - 182) / 220), y: num21, rotation: num22 };
  num21 = -9;
  if (1 !== count) {
    num21 = num14 - num12 * (1 - num5 * num5);
  }
  num22 = 0;
  if (1 !== count) {
    num22 = result;
  }
  return point;
}
function trayPilePose(arg0, count, c8, centered) {
  let diff;
  let result1;
  let result2;
  let result3;
  const tmp2 = playfulPileFrame(arg0, count, c8);
  const tmp = playfulPileFrame;
  const tmp3 = centered;
  if (tmp3) {
    tmp2.x = c8 / 2 - 33 + 1.2 * (tmp2.x - tmp((count - 1) / 2, count, c8).x);
    tmp2.rotation = tmp2.rotation * 1.2;
  } else {
    tmp2.x = tmp2.x + (PX_12 + 0.05 * (tmp2.x - PX_8));
  }
  const result = tmp2.rotation * Math.PI / 180;
  obj = { centerX: diff + (result1 - metroImportDefault * Math.sin(result)) / 2, halfWidth: (result2 + metroImportDefault * Math.abs(Math.sin(result))) / 2, halfHeight: (result3 + metroImportDefault * Math.abs(Math.cos(result))) / 2, y: null, rotation: null };
  diff = tmp2.x - React4;
  result1 = c17 * Math.cos(result);
  result2 = c17 * Math.abs(Math.cos(result));
  result3 = c17 * Math.abs(Math.sin(result));
  ({ y: obj.y, rotation: obj.rotation } = tmp2);
  return obj;
}
function TrayCover(game) {
  let c4;
  let centered;
  let count;
  let coverImageWidth;
  let firstRun;
  let index;
  let items3;
  let num2;
  let num3;
  let obj6;
  let obj7;
  let onExit;
  let pileCompression;
  let pileTop;
  let pileVerticalShift;
  let reduceMotion;
  let str;
  let tmp19;
  let tmp20;
  let tmp21;
  let tmp22;
  let tmp23;
  let tmp24;
  let tmp25;
  let tmp26;
  let tmp27;
  let tmp30Result;
  let tmp31;
  let trayWidth;
  let width;
  game = game.game;
  ({ index, count } = game);
  ({ coverImageWidth, pileCompression, reduceMotion } = game);
  ({ firstRun, onExit } = game);
  let first;
  let sharedValue;
  let sharedValue1;
  let sharedValue2;
  let sharedValue3;
  let sharedValue21;
  let closure_13;
  let num4;
  let ref;
  ({ width, trayWidth, pileTop, pileVerticalShift, centered } = game);
  let tmp = closure_21();
  const tmp2 = trayPilePose(Math.max(0, index), count, width, centered);
  let diff = pileCompression.anchor + (tmp2.centerX - pileCompression.anchor) * pileCompression.scale - 33;
  react = diff;
  const rotation = tmp2.rotation;
  const sum = pileTop + tmp2.y + pileVerticalShift;
  let c6 = sum;
  obj = react;
  const useState = react.useState;
  if (firstRun) {
    firstRun = 1 === count;
  }
  first = onExit(useState(firstRun), 1)[0];
  let obj2 = game(reduceMotion[7]);
  sharedValue = obj2.useSharedValue(diff);
  let obj3 = game(reduceMotion[7]);
  sharedValue1 = obj3.useSharedValue(sum);
  let obj4 = game(reduceMotion[7]);
  sharedValue2 = obj4.useSharedValue(rotation);
  const useSharedValue = game(reduceMotion[7]).useSharedValue;
  const tmp11 = game(reduceMotion[7]);
  if (reduceMotion) {
    num2 = 0;
  } else {
    num2 = 30;
  }
  sharedValue3 = useSharedValue(num2);
  const useSharedValue2 = tmp6(reduceMotion[7]).useSharedValue;
  game(reduceMotion[7]);
  if (reduceMotion) {
    num3 = 1;
  } else {
    num3 = 0;
  }
  sharedValue21 = useSharedValue2(num3);
  closure_13 = tmp15;
  num4 = 45;
  if (count <= 1) {
    num4 = 170;
  }
  ref = obj.useRef(true);
  let items = [rotation, count, first, tmp15, game.id, sharedValue3, onExit, sharedValue21, reduceMotion, sharedValue2, num4, diff, sum, sharedValue, sharedValue1];
  const effect = obj.useEffect(() => {
    const tmp = closure_13;
    if (tmp) {
      ref.current = true;
      let num6 = 0;
      const set6 = sharedValue3.set;
      if (!reduceMotion) {
        const obj7 = game(reduceMotion[8]);
        num6 = obj7.withTiming(35, { duration: 160 });
      }
      set6(num6);
      let num8 = 0;
      const set7 = sharedValue21.set;
      if (!reduceMotion) {
        const obj8 = game(reduceMotion[8]);
        num8 = obj8.withTiming(0, { duration: 160 });
      }
      set7(num8);
      let num9 = 180;
      const _setTimeout = setTimeout;
      if (reduceMotion) {
        num9 = 0;
      }
      const id = _setTimeout(() => onExit(id.id), num9);
      return () => clearTimeout(id);
    } else {
      let withTimingResult;
      let withTimingResult1;
      let withDelayResult;
      set = sharedValue.set;
      if (reduceMotion) {
        withTimingResult = c4;
      } else {
        obj = game(reduceMotion[8]);
        withTimingResult = obj.withTiming(c4, { duration: 300 });
      }
      const result = set(withTimingResult);
      set2 = sharedValue1.set;
      if (reduceMotion) {
        withTimingResult1 = c6;
      } else {
        const obj2 = game(reduceMotion[8]);
        withTimingResult1 = obj2.withTiming(c6, { duration: 300 });
      }
      set2(withTimingResult1);
      set3 = sharedValue2.set;
      if (reduceMotion) {
        withDelayResult = rotation;
      } else {
        const withDelay = game(reduceMotion[7]).withDelay;
        game(reduceMotion[7]);
        const obj3 = game(reduceMotion[8]);
        withDelayResult = withDelay(num4, obj3.withTiming(rotation, { duration: 300 }));
      }
      set3(withDelayResult);
      if (!reduceMotion) {
        const tmp25 = first;
        if (!tmp25) {
          if (ref.current) {
            tmp26.current = false;
            const obj4 = game(reduceMotion[8]);
            const withTimingResult2 = obj4.withTiming(0, { duration: 260 });
            let withDelayResult1 = withTimingResult2;
            const set4 = sharedValue3.set;
            if (count > 1) {
              const obj5 = game(reduceMotion[7]);
              withDelayResult1 = obj5.withDelay(num4, withTimingResult2);
            }
            set4(withDelayResult1);
            const set5 = sharedValue21.set;
            const obj6 = game(reduceMotion[8]);
            set5(obj6.withTiming(1, { duration: 160 }));
          }
        }
      }
      const result1 = sharedValue3.set(0);
      const result2 = sharedValue21.set(1);
    }
  }, items);
  const items1 = [closure_24, sharedValue2, , , , , , , ];
  let tmp17 = c17;
  items1[2] = c17;
  items1[3] = first;
  items1[4] = trayWidth;
  items1[5] = sharedValue21;
  items1[6] = sharedValue;
  items1[7] = sharedValue1;
  items1[8] = sharedValue3;
  let c0;
  let c1;
  let c2;
  let c3;
  react = undefined;
  let c5;
  c6 = undefined;
  let c7;
  [tmp19, tmp20, tmp21, tmp22, tmp23, tmp24, tmp25, tmp26, tmp27] = items1;
  const tmp6Result2 = game(reduceMotion[7]);
  class InterestGameTrayTsx1 {
    constructor() {
      let diff;
      let items;
      let result3;
      let result4;
      let value;
      const result = _undefined.get() * Math.PI / 180;
      const result1 = c1 * Math.abs(Math.cos(result));
      const result2 = (result1 + c2 * Math.abs(Math.sin(result))) / 2;
      obj = { opacity: _undefined2.get(), transform: items };
      const obj2 = { translateX: Math.max(result2 - result3, Math.min(diff - result4, _undefined3.get())) };
      result3 = c1 / 2;
      diff = c3 - result2;
      result4 = c1 / 2;
      items = [obj2, , ];
      const obj3 = { translateY: value + _undefined5.get() };
      value = _undefined4.get();
      items[1] = obj3;
      items[2] = { rotateZ: "" + _undefined.get() + "deg" };
      ({ rotateZ: "" + _undefined.get() + "deg" });
      return obj;
    }
  }
  const items2 = [tmp20, tmp21, tmp22, tmp23, tmp24, tmp25, tmp26, tmp27];
  InterestGameTrayTsx1.__closure = items2;
  InterestGameTrayTsx1.__workletHash = 992438485925;
  InterestGameTrayTsx1.__initData = tmp19;
  const tmp18 = first;
  const animatedStyle = tmp6Result2.useAnimatedStyle(InterestGameTrayTsx1);
  let obj5 = { style: items3, pointerEvents: str, accessible: false, accessibilityElementsHidden: true, importantForAccessibility: "no-hide-descendants", children: ref(tmp31, obj6) };
  items3 = [tmp.item, { width: tmp17, height: tmp18, zIndex: count - index }, animatedStyle];
  str = "auto";
  View = count(tmp7[7]).View;
  const tmp30 = count;
  if (index < 0) {
    str = "none";
  }
  obj6 = { style: tmp.art, children: ref(tmp30Result, obj7) };
  obj7 = { game, width: tmp17, imageWidth: tmp17, compact: true };
  tmp30Result = tmp30(reduceMotion[9]);
  tmp31 = rotation;
  if (coverImageWidth > 0) {
    tmp17 = coverImageWidth;
  }
  return ref(View, obj5);
}
let react = react_mod;
let View = react_native.View;
({ MAX_SELECTIONS: metroRequire, INTEREST_GAME_TRAY_CARD_HEIGHT: metroImportDefault, INTEREST_GAME_TRAY_HEIGHT } = InterestGamePickerConstants);
({ SCREEN_HORIZONTAL_PADDING: c9, TRAY_ENTER_MS: c10, TRAY_HELPER_ENTER: unpackModuleId, TRAY_HELPER_ENTER_DELAY_MS: closure_12, TRAY_HELPER_ENTER_SCALE: map1, TRAY_HELPER_EXIT_MS: closure_14 } = InterestGamePickerConstants);
({ jsx: closure_15, jsxs: closure_16 } = Fragment);
let c17 = 66;
const PX_8 = nativeDefault.space.PX_8;
let obj = { 1: null, 3: [24], 5: null, 10: [8, 33, 64] };
obj[5] = [8, 35, 56, 76, 101];
obj[10] = [8, 30, 49, 65, 79, 92, 106, 123, 142, 164];
const PX_12 = nativeDefault.space.PX_12;
let createStyles = createStyles_mod;
let obj2 = { tray: obj3, viewportContainer: { flex: 1 }, viewport: { flex: 1 }, editViewportContainer: { marginBottom: -30 }, editViewport: { position: "absolute", bottom: 30, left: 0, right: 0, height: INTEREST_GAME_TRAY_HEIGHT }, item: obj4, art: obj5, helper: obj6 };
obj3 = { flex: 1, minWidth: 66 + 2 * PX_8 };
obj4 = { position: "absolute", borderRadius: nativeDefault.radii.md, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST };
createStyles = createStyles.createStyles;
let merged = Object.assign(nativeDefault.shadows.SHADOW_HIGH);
obj5 = { flex: 1, overflow: "hidden", borderRadius: nativeDefault.radii.md, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST };
obj6 = { position: "absolute", alignSelf: "center", bottom: 0, maxWidth: "100%", paddingHorizontal: nativeDefault.space.PX_8, paddingVertical: nativeDefault.space.PX_4, borderRadius: nativeDefault.radii.sm, backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGHEST };
const merged1 = Object.assign(nativeDefault.shadows.SHADOW_HIGH);
let closure_21 = createStyles(obj2);
let closure_24 = { code: "(function InterestGameTrayTsx1(){let[rotation,CARD_WIDTH,INTEREST_GAME_TRAY_CARD_HEIGHT,trayWidth,opacity,x,y,landing]=this.__closure;const angleRadians=rotation.get()*Math.PI/180;const halfWidth=(CARD_WIDTH*Math.abs(Math.cos(angleRadians))+INTEREST_GAME_TRAY_CARD_HEIGHT*Math.abs(Math.sin(angleRadians)))/2;const minX=halfWidth-CARD_WIDTH/2;const maxX=trayWidth-halfWidth-CARD_WIDTH/2;return{opacity:opacity.get(),transform:[{translateX:Math.max(minX,Math.min(maxX,x.get()))},{translateY:y.get()+landing.get()},{rotateZ:rotation.get()+\"deg\"}]};})" };
let closure_26 = { code: "(function InterestGameTrayTsx2(_event,success){let[scheduleOnRN,onOpenSheet]=this.__closure;if(success){scheduleOnRN(onOpenSheet);}})" };
let closure_27 = { code: "(function InterestGameTrayTsx3(){let[trayHeight]=this.__closure;return{height:trayHeight.get()};})" };
let closure_28 = { code: "(function InterestGameTrayTsx4(){let[hasGames,trayHeight,INTEREST_GAME_TRAY_HEIGHT]=this.__closure;return{overflow:!hasGames&&trayHeight.get()<INTEREST_GAME_TRAY_HEIGHT?'hidden':'visible'};})" };
let closure_29 = { code: "(function InterestGameTrayTsx5(finished){let[helperEntrance]=this.__closure;if(finished){helperEntrance.set(0);}})" };
let closure_30 = { code: "(function InterestGameTrayTsx6(){let[helperOpacity,helperEntrance,tokens,TRAY_HELPER_ENTER_SCALE]=this.__closure;return{opacity:helperOpacity.get(),transform:[{translateY:(1-helperEntrance.get())*tokens.space.PX_4},{scale:TRAY_HELPER_ENTER_SCALE+(1-TRAY_HELPER_ENTER_SCALE)*helperEntrance.get()}]};})" };
let result = size.fileFinishedImporting("modules/waterwheels/interest/native/InterestGameTray.tsx");

export default function InterestGameTray(games) {
  let Text;
  let _undefined;
  let coverImageWidth;
  let first;
  let format;
  let intl4;
  let intl5;
  let items13;
  let items14;
  let items17;
  let items18;
  let mapped;
  let num3;
  let obj10;
  let obj12;
  let obj8;
  let pileTop;
  let reduceMotion;
  let reversed;
  let selectionCount;
  let selectionEmpty;
  let str3;
  let str4;
  let tmp27;
  let tmp28;
  let tmp30;
  let tmp31;
  let tmp32;
  let tmp33;
  let tmp37;
  let tmp38;
  let tmp39;
  let tmp40;
  let tmp41;
  let tmp44;
  let tmp45;
  let tmp47;
  let tmp54;
  let tmp56;
  games = games.games;
  ({ selectionEmpty, coverImageWidth: importDefault, selectionCount, reduceMotion } = games);
  const firstRun = games.firstRun;
  let flag = games.centered;
  if (flag === undefined) {
    flag = false;
  }
  const onOpenSheet = games.onOpenSheet;
  let c8;
  let c9;
  let pileVerticalShift;
  let pileCompression;
  let closure_12;
  let sharedValue;
  let sharedValue1;
  let sharedValue2;
  let closure_16;
  c17 = undefined;
  let onExit;
  let tmp = closure_21();
  obj = flag;
  let tmp2 = firstRun;
  let tmp3 = firstRun(flag.useState(0), 2);
  const max = tmp3[0];
  let closure_7 = tmp3[1];
  let tmp5 = importDefault;
  let tmp6 = reduceMotion;
  const width = require("useWindowDimensions")({ ignoreKeyboard: true }).width;
  let sum = width;
  if (flag) {
    sum = width;
    if (max > 0) {
      let tmp8 = c9;
      sum = max + 2 * c9;
    }
  }
  c8 = sum;
  let tmp9 = c8;
  let num = 111;
  const sum1 = c8 + Math.max(tmp5(tmp6[11])().bottom, tmp5(tmp6[5]).space.PX_16);
  if (flag) {
    num = 113;
  }
  let diff = sum1 - num;
  c9 = diff;
  let items = [games.length, sum, flag, diff];
  pileVerticalShift = obj.useMemo(() => {
    let bound;
    let num = -Infinity;
    let num2 = Infinity;
    let num3 = 0;
    let num4 = -Infinity;
    let num5 = Infinity;
    const tmp3 = c9;
    if (0 < Math.max(1, games.length)) {
      do {
        let tmp9 = trayPilePose(num3, length, tmp, tmp2);
        let sum = tmp3 + tmp9.y + metroImportDefault / 2;
        let _Math = Math;
        num2 = Math.min(num2, sum - tmp9.halfHeight);
        let _Math2 = Math;
        num = Math.max(num, sum + tmp9.halfHeight);
        num3 = num3 + 1;
        let _Math3 = Math;
        num4 = num;
        num5 = num2;
        bound = Math.max(1, length);
      } while (num3 < bound);
    }
    const tmp13 = -num5;
    return Math.max(tmp13, Math.min(0, INTEREST_GAME_TRAY_HEIGHT - num4));
  }, items);
  let items1 = [games.length, sum, max, flag];
  pileCompression = obj.useMemo(() => {
    function trayPileCompression(length, c8, arg2, flag) {
      let result;
      let closure_0 = length;
      let closure_1 = c8;
      let closure_2 = flag;
      obj = { length: Math.max(1, length) };
      const arr = Array.from(obj, (arg0, arg1) => closure_2_23(arg1, length, closure_1, flag));
      const items = [...arr.map((halfWidth) => halfWidth.halfWidth)];
      const applyResult = Math.max.apply(items);
      if (flag) {
        result = arg2 / 2;
      } else {
        const _Math = Math;
        const _Math2 = Math;
        result = Math.max(applyResult, Math.min(arg2 - applyResult, arr[0].centerX));
      }
      let num2 = 1;
      for (const item10046 of arr) {
        let tmp3 = item10046;
        let diff = item10046.centerX - result;
        let tmp5 = diff;
        if (diff > 0) {
          let _Math4 = Math;
          num2 = Math.min(num2, (arg2 - tmp3.halfWidth - result) / tmp5);
        } else if (tmp5 < 0) {
          let _Math3 = Math;
          num2 = Math.min(num2, (result - tmp3.halfWidth) / -tmp5);
        }
        continue;
      }
      const obj2 = { anchor: result, scale: Math.max(0, num2) };
      return obj2;
    }
    return trayPileCompression(games.length, c8, first, flag);
  }, items1);
  let tmp12 = games.length > 0;
  if (tmp12) {
    let num2 = 7;
    tmp12 = selectionCount >= 7;
  }
  closure_12 = tmp12;
  let tmp13 = games;
  let obj2 = games(tmp6[7]);
  sharedValue = obj2.useSharedValue(0);
  let obj3 = games(tmp6[7]);
  sharedValue1 = obj3.useSharedValue(0);
  const useSharedValue = games(tmp6[7]).useSharedValue;
  games(tmp6[7]);
  if (firstRun) {
    num3 = tmp9;
  } else {
    num3 = 0;
  }
  sharedValue2 = useSharedValue(num3);
  closure_16 = tmp18;
  let str = "none";
  if (games.length > 0) {
    let str2 = "auto";
    if (flag) {
      str2 = "box-none";
    }
    str = str2;
  }
  const intl = tmp13(tmp6[12]).intl;
  const stringResult = intl.string(tmp5(tmp6[13]).OiGO6k);
  const intl2 = tmp13(tmp6[12]).intl;
  const formatToPlainString = intl2.formatToPlainString;
  const obj4 = { games: format(reversed.map((name) => name.name)) };
  const prop = tmp5(tmp6[13])["V/fzLc"];
  const self = this;
  const listFormat = new Intl.ListFormat(tmp13(tmp6[12]).intl.currentLocale, { type: "conjunction" });
  const items2 = [...games];
  format = listFormat.format;
  reversed = items2.reverse();
  const formatToPlainStringResult = formatToPlainString(prop, obj4);
  const intl3 = tmp13(tmp6[12]).intl;
  let obj5 = { count: selectionCount, max };
  const items3 = [games.length > 0, onOpenSheet];
  const items4 = [firstRun, games.length > 0, reduceMotion, sharedValue2];
  const formatToPlainStringResult1 = intl3.formatToPlainString(tmp5(tmp6[13]).v9v0uY, obj5);
  const memo = obj.useMemo(() => {
    let tmp2;
    let tmp3;
    let tmp4;
    const Gesture = LegacyBaseButton.Gesture;
    const TapResult = Gesture.Tap();
    const enabledResult = TapResult.enabled(closure_16);
    const items = [closure_26, , ];
    const onEnd = enabledResult.maxDistance(10).onEnd;
    enabledResult.maxDistance(10);
    items[1] = _mod1712.scheduleOnRN;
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
  }, items3);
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
      let num2 = 180;
      const withTiming = timing_timing.withTiming;
      timing_timing;
      if (closure_16) {
        num2 = authStore;
      }
      obj = { duration: num2 };
      withTimingResult = withTiming(num, obj);
    }
    const result = set(withTimingResult);
  }, items4);
  const items5 = [closure_27, sharedValue2];
  let c0;
  [tmp27, tmp28] = items5;
  const tmp13Result = tmp13(tmp6[7]);
  class InterestGameTrayTsx3 {
    constructor() {
      obj = { height: _undefined.get() };
      return obj;
    }
  }
  const items6 = [tmp28];
  InterestGameTrayTsx3.__closure = items6;
  InterestGameTrayTsx3.__workletHash = 11524508386358;
  InterestGameTrayTsx3.__initData = tmp27;
  const animatedStyle = tmp13Result.useAnimatedStyle(InterestGameTrayTsx3);
  const items7 = [closure_28, games.length > 0, sharedValue2, tmp9];
  c0 = undefined;
  let c1;
  let c2;
  [tmp30, tmp31, tmp32, tmp33] = items7;
  const tmp13Result3 = tmp13(tmp6[7]);
  class InterestGameTrayTsx4 {
    constructor() {
      let overflow = "visible";
      if (!c0) {
        overflow = "visible";
        if (_undefined.get() < c2) {
          overflow = "hidden";
        }
      }
      return { overflow };
    }
  }
  const items8 = [tmp31, tmp32, tmp33];
  InterestGameTrayTsx4.__closure = items8;
  InterestGameTrayTsx4.__workletHash = 17026634623886;
  InterestGameTrayTsx4.__initData = tmp30;
  const items9 = [sharedValue1, sharedValue, reduceMotion, tmp12];
  const animatedStyle1 = tmp13Result3.useAnimatedStyle(InterestGameTrayTsx4);
  const effect1 = obj.useEffect(() => {
    let tmp10;
    let tmp11;
    let tmp = require;
    obj = _mod1659;
    let obj2 = sharedValue;
    obj.cancelAnimation(sharedValue);
    const obj3 = _mod1659;
    obj3.cancelAnimation(sharedValue1);
    const tmp5 = reduceMotion;
    if (tmp5) {
      const _Number = Number;
      let result = obj2.set(Number(closure_12));
      const _Number2 = Number;
      const result1 = obj4.set(Number(closure_12));
    } else if (closure_12) {
      const result2 = set(0);
      const result3 = obj4.set(0);
      set2 = obj2.set;
      const withDelay = _mod1659.withDelay;
      _mod1659;
      const tmpResult5 = timing_timing;
      set2(withDelay(authStore2, tmpResult5.withTiming(1, unpackModuleId)));
      set3 = sharedValue1.set;
      const withDelay2 = _mod1659.withDelay;
      _mod1659;
      const tmpResult7 = timing_timing;
      set3(withDelay2(authStore2, tmpResult7.withTiming(1, unpackModuleId)));
    } else {
      const items = [closure_29, sharedValue1];
      let c0;
      const obj5 = { duration };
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
  }, items9);
  const items10 = [closure_30, sharedValue, sharedValue1, , ];
  const useAnimatedStyle = tmp13(tmp6[7]).useAnimatedStyle;
  tmp13(tmp6[7]);
  items10[3] = tmp5(tmp6[5]);
  items10[4] = sharedValue;
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  let c3;
  [tmp37, tmp38, tmp39, tmp40, tmp41] = items10;
  class InterestGameTrayTsx6 {
    constructor() {
      let diff;
      let items;
      obj = { opacity: _undefined.get(), transform: items };
      items = [{ translateY: (1 - _undefined2.get()) * _undefined3.space.PX_4 }, ];
      const obj3 = { scale: c3 + diff * _undefined2.get() };
      diff = 1 - c3;
      ({ translateY: (1 - _undefined2.get()) * _undefined3.space.PX_4 });
      items[1] = obj3;
      return obj;
    }
  }
  const items11 = [tmp38, tmp39, tmp40, tmp41];
  InterestGameTrayTsx6.__closure = items11;
  InterestGameTrayTsx6.__workletHash = 12627776754807;
  InterestGameTrayTsx6.__initData = tmp37;
  const animatedStyle2 = useAnimatedStyle(InterestGameTrayTsx6);
  [tmp44, tmp45] = tmp2(obj.useState({ games, selectionEmpty, displayed: games }), 2);
  c17 = tmp45;
  tmp2(obj.useState({ games, selectionEmpty, displayed: games }), 2);
  if (tmp44.games !== games) {
    const obj6 = { games, selectionEmpty, displayed: tmp47 };
    tmp47 = games;
    const tmp46 = tmp44.selectionEmpty && !selectionEmpty;
    if (!tmp46) {
      let displayed = tmp44.displayed;
      const items12 = [];
      let num4 = 0;
      HermesBuiltin.arraySpread(items12, games, HermesBuiltin.arraySpread(items12, displayed.filter((item) => {
        let closure_0 = item;
        return !games.some((id) => id.id === id.id);
      }), 0));
      tmp47 = items12;
    }
    tmp45(obj6);
  }
  onExit = obj.useCallback((arg0) => {
    let closure_0 = arg0;
    return _undefined((games) => {
      let displayed;
      games = games.games;
      let tmp = games;
      if (!games.some((id) => id.id === closure_1_0)) {
        obj = { displayed: displayed.filter((id) => id.id !== closure_1_0) };
        const merged = Object.assign(games);
        displayed = games.displayed;
        tmp = obj;
      }
      return tmp;
    });
  }, []);
  const obj7 = { gesture: memo, children: tmp54(View, obj8) };
  const GestureDetector = tmp13(tmp6[14]).GestureDetector;
  obj8 = {
    style: items13,
    pointerEvents: str3,
    onLayout(nativeEvent) {
      return closure_7(nativeEvent.nativeEvent.layout.width);
    },
    accessible: games.length > 0,
    accessibilityRole: "button",
    accessibilityLabel: "" + stringResult + ". " + formatToPlainStringResult + ". " + formatToPlainStringResult1,
    accessibilityActions: items14,
    onAccessibilityAction(nativeEvent) {
      if ("activate" === nativeEvent.nativeEvent.actionName) {
        onOpenSheet();
      }
    },
    children: items17
  };
  items13 = [tmp.tray, animatedStyle];
  str3 = "auto";
  View = tmp5(tmp6[7]).View;
  tmp54 = closure_16;
  if (flag) {
    str3 = "box-none";
  }
  items14 = [{ name: "activate", label: stringResult }];
  const items15 = [tmp.viewportContainer, , ];
  let editViewportContainer = !firstRun;
  const View2 = tmp5(tmp6[7]).View;
  if (!firstRun) {
    editViewportContainer = tmp.editViewportContainer;
  }
  items15[1] = editViewportContainer;
  const tmp55 = !firstRun && animatedStyle1;
  items15[2] = tmp55;
  const items16 = [tmp.viewport, ];
  let editViewport = !firstRun;
  const obj9 = { style: items15, pointerEvents: str, children: sharedValue2(tmp56, obj10) };
  tmp56 = onOpenSheet;
  if (!firstRun) {
    editViewport = tmp.editViewport;
  }
  obj10 = { style: items16, pointerEvents: str, accessibilityElementsHidden: true, importantForAccessibility: "no-hide-descendants", children: mapped };
  items16[1] = editViewport;
  mapped = max > 0;
  if (mapped) {
    const displayed1 = tmp44.displayed;
    mapped = displayed1.map((game) => {
      let num;
      let closure_0 = game;
      const findIndexResult = games.findIndex((id) => id.id === id.id);
      obj = { game, index: num, count: games.length, width, coverImageWidth: importDefault, trayWidth, pileCompression, pileTop, pileVerticalShift, reduceMotion, firstRun, centered: flag, onExit };
      num = -1;
      const tmp2 = closure_15;
      const tmp3 = TrayCover;
      if (findIndexResult >= 0) {
        num = arr.length - 1 - findIndexResult;
      }
      return tmp2(tmp3, obj, game.id);
    });
  }
  items17 = [sharedValue2(View2, obj9), ];
  const obj11 = { pointerEvents: "none", style: items18, accessibilityElementsHidden: !tmp12, importantForAccessibility: str4, children: sharedValue2(Text, obj12) };
  items18 = [tmp.helper, animatedStyle2];
  str4 = "no-hide-descendants";
  const View3 = tmp5(tmp6[7]).View;
  if (tmp12) {
    str4 = "auto";
  }
  obj12 = { variant: "body-xs/medium", color: "text-default", accessibilityLabel: intl4.formatToPlainString(tmp5(tmp6[13]).v9v0uY, { count: selectionCount, max }), children: intl5.format(tmp5(tmp6[13])["8g6QdR"], { count: selectionCount, max }) };
  Text = tmp13(tmp6[16]).Text;
  intl4 = tmp13(tmp6[12]).intl;
  intl5 = tmp13(tmp6[12]).intl;
  items17[1] = sharedValue2(View3, obj11);
  return sharedValue2(GestureDetector, obj7);
};
