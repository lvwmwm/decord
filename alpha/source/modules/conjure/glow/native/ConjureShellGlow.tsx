// Module ID: 16273
// Function ID: 16274
// Name: ConjureShellGlow
// Dependencies: [32, 19, 17, 5399, 1194, 21, 1383, 575, 671, 16274, 504, 5406, 8279, 5398, 1662, 5952, 5953, 16275, 7091, 2]
// Exports: ConjureProfileGlow, default

// Module 16273 (ConjureShellGlow)
import get_initialized from "get initialized" /* 504 */;
import nativeDefault from "native" /* 575 */;
import _modDef671 from "module_671" /* 671 */;
import _mod1662 from "module_1662" /* 1662 */;
import timing_timing from "timing/timing" /* 5952 */;
import inlineStyles from "inlineStyles" /* 8279 */;
import _mod16274 from "module_16274" /* 16274 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react_mod from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import AccessibilityStore from "AccessibilityStore" /* 5399 */;
import ThemeStore from "ThemeStore" /* 1194 */;
import Fragment from "Fragment" /* 21 */;
import PlatformUtils_mod from "PlatformUtils" /* 1383 */;
import createStyles from "createStyles" /* 5398 */;
import size_mod from "module_2" /* 2 */;

const require = globalThis.__r;
const inlineStylesDefault = inlineStyles;
let set, set2, set3;

let c10;
let c9;
let hasOwnProperty;
let metroRequire;
let tmp4;
let tmp5;
let unpackModuleId;
let react = react_mod;
({ StyleSheet: hasOwnProperty, View: metroRequire } = react_native);
({ jsx: c9, jsxs: c10, Fragment: unpackModuleId } = Fragment);
let PlatformUtils = PlatformUtils_mod;
let closure_12 = PlatformUtils.isAndroid();
let c13 = "rgb(225, 240, 255)";
let c14 = "rgb(120, 60, 200)";
let items = [{ code: "(function pulseAt_ConjureShellGlowTsx1(progress){let[PULSE_KEYFRAMES]=this.__closure;for(let i=1;i<PULSE_KEYFRAMES.length;i++){const[t1,v1]=PULSE_KEYFRAMES[i];if(progress<=t1){const[t0,v0]=PULSE_KEYFRAMES[i-1];const span=t1-t0;const local=span>0?(progress-t0)/span:1;return v0+(v1-v0)*local;}}return 1;})" }, ];
let items1 = [[0, 1], [0.09, 0.95], [0.17, 0.98], [0.29, 0.86], [0.37, 0.94], [0.48, 1], [0.56, 0.92], [0.64, 0.96], [0.76, 0.89], [0.84, 0.99], [1, 1]];
items[1] = items1;
let c0;
[tmp4, tmp5] = items;
function pulseAt(arg0) {
  let first;
  let tmp4;
  let tmp7;
  let tmp8;
  num = 1;
  let num2 = 1;
  if (1 < _undefined.length) {
    [first, tmp4] = _undefined[num2];
    while (arg0 > first) {
      num2 = num2 + num;
    }
    [tmp7, tmp8] = _slicedToArray(_undefined[num2 - num], 2);
    const diff = first - tmp7;
    const diff1 = tmp4 - tmp8;
    _slicedToArray(_undefined[num2 - num], 2);
    if (diff > 0) {
      num = (arg0 - tmp7) / diff;
    }
    return tmp8 + diff1 * num;
  }
  return num;
}
let items2 = [tmp5];
pulseAt.__closure = items2;
pulseAt.__workletHash = 3950886674746;
pulseAt.__initData = tmp4;
const colors = ["rgba(0,0,0,0)", "rgba(0,0,0,0)", "rgba(0,0,0,1)"];
const locations = [0, 0.45, 1];
const start = { x: 0.5, y: 0 };
const end = { x: 0.5, y: 1 };
const start2 = { x: 0, y: 0.5 };
const end2 = { x: 1, y: 0.5 };
let closure_22 = _mod16274.CELL - 2 * _mod16274.CORNER;
const first = _mod16274.TILES[0];
const combined = first.concat(_mod16274.TILES[1]);
const mapped = combined.map((item) => {
  let x;
  let y;
  ({ x, y } = item);
  const sum = x + _mod16274.CORNER;
  return "M" + sum + " " + y + _mod16274.CORNER + "h" + closure_22 + "v" + closure_22 + "h-" + closure_22 + "Z";
});
const d = mapped.join("");
PlatformUtils = PlatformUtils_mod;
let num = 1;
if (PlatformUtils.isIOS()) {
  num = 4;
}
let closure_25 = createStyles.createStyles((height) => ({ root: { position: "absolute", top: 0, left: 0, right: 0, bottom: 0, overflow: "hidden", zIndex: 0 }, band: { position: "absolute", left: 0, right: 0, bottom: 0, height }, sweep: { position: "absolute", top: 0, bottom: 0, left: 0, width: "200%" }, fill: { flex: 1 }, ditherClip: { position: "absolute", left: 0, right: 0, bottom: 0, height, overflow: "hidden" }, ditherField: { position: "absolute", left: 0, right: 0, bottom: 0, height } }));
let closure_26 = { code: "(function ConjureShellGlowTsx2(){let[lift,pulseAt,pulse,bandHeight]=this.__closure;const scale=lift.get()*pulseAt(pulse.get());return{transform:[{translateY:bandHeight*(1-scale)/2},{scaleY:scale}]};})" };
let closure_27 = { code: "(function ConjureShellGlowTsx3(){let[chromaMix,layerAlpha,driftBase,width]=this.__closure;return{opacity:(1-chromaMix.get())*layerAlpha,transform:[{translateX:-driftBase.get()*width}]};})" };
let closure_28 = { code: "(function ConjureShellGlowTsx4(){let[chromaMix,layerAlpha,driftChroma,width]=this.__closure;return{opacity:chromaMix.get()*layerAlpha,transform:[{translateX:-driftChroma.get()*width}]};})" };
let closure_29 = { code: "(function ConjureShellGlowTsx5(){let[ANDROID,ditherReveal,lift,pulseAt,pulse,bandHeight]=this.__closure;if(!ANDROID)return{opacity:ditherReveal.get()};const scale=lift.get()*pulseAt(pulse.get());return{opacity:scale>0.001?1:0,transform:[{translateY:(1-scale)*bandHeight}]};})" };
let closure_30 = { code: "(function ConjureShellGlowTsx6(){let[ANDROID,lift,pulseAt,pulse,bandHeight]=this.__closure;if(!ANDROID)return{};const scale=lift.get()*pulseAt(pulse.get());return{transform:[{translateY:-(1-scale)*bandHeight}]};})" };
let size = size_mod;
let result = size.fileFinishedImporting("modules/conjure/glow/native/ConjureShellGlow.tsx");

export default function ConjureShellGlow(thinking) {
  let _undefined;
  let backgroundColor;
  let bandHeight;
  let c4;
  let c5;
  let items17;
  let items18;
  let items19;
  let items20;
  let items22;
  let items23;
  let items24;
  let items25;
  let num6;
  let obj10;
  let obj20;
  let obj8;
  let tmp10;
  let tmp25;
  let tmp26;
  let tmp27;
  let tmp28;
  let tmp29;
  let tmp31;
  let tmp32;
  let tmp33;
  let tmp34;
  let tmp35;
  let tmp37;
  let tmp38;
  let tmp39;
  let tmp40;
  let tmp41;
  let tmp44;
  let tmp45;
  let tmp46;
  let tmp47;
  let tmp48;
  let tmp49;
  let tmp50;
  let tmp52;
  let tmp53;
  let tmp54;
  let tmp55;
  let tmp56;
  let tmp57;
  let tmp59Result5;
  let tmp59Result6;
  let tmp67;
  let tmp71;
  thinking = thinking.thinking;
  ({ bandHeight, backgroundColor } = thinking);
  num = thinking.bleedBottom;
  if (num === undefined) {
    num = 0;
  }
  let flag = thinking.paused;
  if (flag === undefined) {
    flag = false;
  }
  c5 = undefined;
  let sharedValue;
  let sharedValue2;
  let sharedValue3;
  let sharedValue1;
  let sharedValue4;
  let sharedValue5;
  let tmp = closure_25(bandHeight);
  let tmp2 = thinking;
  let tmp3 = flag;
  let obj = thinking(flag[10]);
  let items = [sharedValue2];
  const stateFromStores = obj.useStateFromStores(items, () => sharedValue2.useReducedMotion);
  let obj2 = thinking(flag[10]);
  let items1 = [sharedValue3];
  const stateFromStores1 = obj2.useStateFromStores(items1, () => sharedValue3.theme);
  let obj3 = thinking(flag[11]);
  const isThemeDarkResult = obj3.isThemeDark(stateFromStores1);
  react = isThemeDarkResult;
  let obj4 = react;
  let items2 = [backgroundColor];
  let items3 = [isThemeDarkResult];
  const memo = react.useMemo(() => {
    const items = [backgroundColor, backgroundColor, ];
    const obj = _modDef671(backgroundColor);
    const alphaResult = obj.alpha(0);
    items[2] = alphaResult.css();
    return items;
  }, items2);
  const memo1 = react.useMemo(() => {
    let BG_GRADIENT_CHROMA_GLOW_1;
    let BG_GRADIENT_CHROMA_GLOW_2;
    let BG_GRADIENT_MIDNIGHT_BLURPLE_1;
    let ILLO_PURPLE_30;
    let ILLO_PURPLE_40;
    let items;
    let items1;
    let items2;
    let items3;
    let obj2;
    const unsafe_rawColors = nativeDefault.unsafe_rawColors;
    if (c4) {
      ({ BG_GRADIENT_MIDNIGHT_BLURPLE_1, BG_GRADIENT_CHROMA_GLOW_1, BG_GRADIENT_CHROMA_GLOW_2 } = unsafe_rawColors);
      const obj = { base: items, chroma: items1 };
      items = [BG_GRADIENT_MIDNIGHT_BLURPLE_1, unsafe_rawColors.BG_GRADIENT_MIDNIGHT_BLURPLE_2, BG_GRADIENT_MIDNIGHT_BLURPLE_1];
      items1 = [BG_GRADIENT_CHROMA_GLOW_1, BG_GRADIENT_CHROMA_GLOW_2, unsafe_rawColors.BG_GRADIENT_CHROMA_GLOW_3, BG_GRADIENT_CHROMA_GLOW_2, BG_GRADIENT_CHROMA_GLOW_1];
      obj2 = obj;
    } else {
      ({ ILLO_PURPLE_30, ILLO_PURPLE_40 } = unsafe_rawColors);
      const tmpResult = _modDef671;
      const hslResult = tmpResult.hsl(184, 0.8, 0.6);
      const hexResult = hslResult.hex();
      const ILLO_PURPLE_402 = unsafe_rawColors.ILLO_PURPLE_40;
      obj2 = { base: items2, chroma: items3 };
      items2 = [ILLO_PURPLE_30, ILLO_PURPLE_40, ILLO_PURPLE_30];
      items3 = [hexResult, ILLO_PURPLE_402, unsafe_rawColors.ILLO_PINK_40, ILLO_PURPLE_402, hexResult];
    }
    return obj2;
  }, items3);
  let num2 = 0.2;
  if (isThemeDarkResult) {
    num2 = 0.3;
  }
  [tmp10, c5] = stateFromStores(obj4.useState(0), 2);
  const tmp9 = stateFromStores(obj4.useState(0), 2);
  const callback = obj4.useCallback((nativeEvent) => {
    let closure_0 = Math.round(nativeEvent.nativeEvent.layout.width);
    let tmp = _undefined((arg0) => {
      let tmp = closure_0;
      if (arg0 === closure_0) {
        tmp = arg0;
      }
      return tmp;
    });
  }, []);
  let num3 = 0;
  const useSharedValue = tmp2(tmp3[14]).useSharedValue;
  tmp2(tmp3[14]);
  if (thinking) {
    num3 = 1;
  }
  sharedValue = useSharedValue(num3);
  let num4 = 0;
  const useSharedValue2 = tmp2(tmp3[14]).useSharedValue;
  tmp2(tmp3[14]);
  if (thinking) {
    num4 = 1;
  }
  sharedValue2 = useSharedValue2(num4);
  let num5 = 0;
  const useSharedValue3 = tmp2(tmp3[14]).useSharedValue;
  tmp2(tmp3[14]);
  if (thinking) {
    num5 = 1;
  }
  sharedValue3 = useSharedValue3(num5);
  const tmp2Result13 = tmp2(tmp3[14]);
  sharedValue1 = tmp2Result13.useSharedValue(0);
  const tmp2Result14 = tmp2(tmp3[14]);
  sharedValue4 = tmp2Result14.useSharedValue(0);
  const tmp2Result15 = tmp2(tmp3[14]);
  sharedValue5 = tmp2Result15.useSharedValue(0);
  const items4 = [sharedValue2, sharedValue3, sharedValue, thinking];
  const effect = obj4.useEffect(() => {
    const Easing = _mod1662.Easing;
    const bezierResult = Easing.bezier(0.4, 0, 0.2, 1);
    num = 0;
    set = sharedValue.set;
    const withTiming = timing_timing.withTiming;
    timing_timing;
    if (thinking) {
      num = 1;
    }
    const result = set(withTiming(num, { duration: 700, easing: bezierResult }, "animate-always"));
    let num2 = 0;
    set2 = sharedValue2.set;
    const withTiming2 = timing_timing.withTiming;
    timing_timing;
    if (thinking) {
      num2 = 1;
    }
    set2(withTiming2(num2, { duration: 700, easing: bezierResult }, "animate-always"));
    let num3 = 0;
    set3 = sharedValue3.set;
    const withTiming3 = timing_timing.withTiming;
    timing_timing;
    if (thinking) {
      num3 = 1;
    }
    set3(withTiming3(num3, { duration: 400, easing: bezierResult }, "animate-always"));
  }, items4);
  const items5 = [sharedValue4, sharedValue5, flag, stateFromStores, thinking];
  const effect1 = obj4.useEffect(() => {
    let Easing;
    let Easing2;
    let fn;
    const tmp = stateFromStores;
    if (tmp) {
      const obj3 = _mod1662;
      obj3.cancelAnimation(sharedValue4);
      const obj4 = _mod1662;
      obj4.cancelAnimation(sharedValue5);
      const result = sharedValue4.set(0);
      const result1 = sharedValue5.set(0);
    } else if (thinking) {
      if (!flag) {
        set = sharedValue4.set;
        const withRepeat = _mod1662.withRepeat;
        _mod1662;
        let obj = { duration: 24000, easing: Easing.inOut(_mod1662.Easing.ease) };
        const withTiming = timing_timing.withTiming;
        timing_timing;
        Easing = _mod1662.Easing;
        flag = true;
        const result2 = set(withRepeat(withTiming(1, obj), -1, true));
        set2 = sharedValue5.set;
        const withRepeat2 = _mod1662.withRepeat;
        _mod1662;
        let obj2 = { duration: 12000, easing: Easing2.inOut(_mod1662.Easing.ease) };
        const withTiming2 = timing_timing.withTiming;
        timing_timing;
        Easing2 = _mod1662.Easing;
        set2(withRepeat2(withTiming2(1, obj2), -1, true));
        fn = () => {
          const obj = thinking(flag[14]);
          obj.cancelAnimation(sharedValue4);
          const obj2 = thinking(flag[14]);
          obj2.cancelAnimation(sharedValue5);
        };
      }
    }
    return fn;
  }, items5);
  const items6 = [flag, sharedValue1, stateFromStores, thinking];
  const effect2 = obj4.useEffect(() => {
    const tmp = stateFromStores;
    if (!tmp) {
      const tmp2 = thinking;
      if (tmp2) {
        let fn;
        const tmp3 = flag;
        if (!tmp3) {
          const result = sharedValue1.set(0);
          set = sharedValue1.set;
          const withRepeat = _mod1662.withRepeat;
          _mod1662;
          let obj = { duration: 5500, easing: _mod1662.Easing.ease };
          const withTiming = timing_timing.withTiming;
          timing_timing;
          flag = false;
          const result1 = set(withRepeat(withTiming(1, obj), -1, false));
          fn = () => {
            const obj = thinking(flag[14]);
            return obj.cancelAnimation(sharedValue1);
          };
        }
        return fn;
      }
    }
    const obj2 = _mod1662;
    obj2.cancelAnimation(sharedValue1);
    set2 = sharedValue1.set;
    const obj3 = timing_timing;
    set2(obj3.withTiming(0, { duration: 700 }));
  }, items6);
  const items7 = [closure_26, sharedValue, , , ];
  items7[2] = pulseAt;
  items7[3] = sharedValue1;
  items7[4] = bandHeight;
  let c0;
  let c1;
  let c2;
  let c3;
  [tmp25, tmp26, tmp27, tmp28, tmp29] = items7;
  const tmp2Result16 = tmp2(tmp3[14]);
  class ConjureShellGlowTsx2 {
    constructor() {
      let items;
      const value = _undefined.get();
      const result = value * _undefined2(_undefined3.get());
      const obj = { transform: items };
      items = [, ];
      const obj2 = { translateY: c3 * (1 - result) / 2 };
      items[0] = obj2;
      items[1] = { scaleY: result };
      return obj;
    }
  }
  const items8 = [tmp26, tmp27, tmp28, tmp29];
  ConjureShellGlowTsx2.__closure = items8;
  ConjureShellGlowTsx2.__workletHash = 632311534862;
  ConjureShellGlowTsx2.__initData = tmp25;
  const animatedStyle = tmp2Result16.useAnimatedStyle(ConjureShellGlowTsx2);
  const items9 = [closure_27, sharedValue2, num2, sharedValue4, tmp10];
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  c3 = undefined;
  [tmp31, tmp32, tmp33, tmp34, tmp35] = items9;
  const tmp2Result17 = tmp2(tmp3[14]);
  class ConjureShellGlowTsx3 {
    constructor() {
      let items;
      const obj = { opacity: (1 - _undefined.get()) * c1, transform: items };
      items = [{ translateX: -_undefined2.get() * c3 }];
      ({ translateX: -_undefined2.get() * c3 });
      return obj;
    }
  }
  const items10 = [tmp32, tmp33, tmp34, tmp35];
  ConjureShellGlowTsx3.__closure = items10;
  ConjureShellGlowTsx3.__workletHash = 17164869251802;
  ConjureShellGlowTsx3.__initData = tmp31;
  const animatedStyle1 = tmp2Result17.useAnimatedStyle(ConjureShellGlowTsx3);
  const items11 = [closure_28, sharedValue2, num2, sharedValue5, tmp10];
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  c3 = undefined;
  [tmp37, tmp38, tmp39, tmp40, tmp41] = items11;
  const tmp2Result18 = tmp2(tmp3[14]);
  class ConjureShellGlowTsx4 {
    constructor() {
      let items;
      const obj = { opacity: _undefined.get() * c1, transform: items };
      items = [{ translateX: -_undefined2.get() * c3 }];
      ({ translateX: -_undefined2.get() * c3 });
      return obj;
    }
  }
  const items12 = [tmp38, tmp39, tmp40, tmp41];
  ConjureShellGlowTsx4.__closure = items12;
  ConjureShellGlowTsx4.__workletHash = 6789154933248;
  ConjureShellGlowTsx4.__initData = tmp37;
  const animatedStyle2 = tmp2Result18.useAnimatedStyle(ConjureShellGlowTsx4);
  const items13 = [closure_29, closure_12, sharedValue3, sharedValue, tmp24, sharedValue1, bandHeight];
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  c3 = undefined;
  react = undefined;
  c5 = undefined;
  [tmp44, tmp45, tmp46, tmp47, tmp48, tmp49, tmp50] = items13;
  const tmp2Result19 = tmp2(tmp3[14]);
  class ConjureShellGlowTsx5 {
    constructor() {
      let items;
      const tmp = c0;
      if (tmp) {
        const value = _undefined2.get();
        const result = value * _undefined3(_undefined4.get());
        let num2 = 0;
        if (result > 0.001) {
          num2 = 1;
        }
        const obj2 = { opacity: num2, transform: items };
        items = [{ translateY: (1 - result) * c5 }];
        return obj2;
      } else {
        const obj = { opacity: _undefined.get() };
        return obj;
      }
    }
  }
  const items14 = [tmp45, tmp46, tmp47, tmp48, tmp49, tmp50];
  ConjureShellGlowTsx5.__closure = items14;
  ConjureShellGlowTsx5.__workletHash = 16633530326461;
  ConjureShellGlowTsx5.__initData = tmp44;
  const animatedStyle3 = tmp2Result19.useAnimatedStyle(ConjureShellGlowTsx5);
  const items15 = [closure_30, closure_12, sharedValue, tmp24, sharedValue1, bandHeight];
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  c3 = undefined;
  react = undefined;
  [tmp52, tmp53, tmp54, tmp55, tmp56, tmp57] = items15;
  const tmp2Result20 = tmp2(tmp3[14]);
  class ConjureShellGlowTsx6 {
    constructor() {
      let items;
      let obj;
      let value;
      const tmp = c0;
      if (tmp) {
        const obj2 = { transform: items };
        const obj3 = { translateY: -1 - value * _undefined2(_undefined3.get()) * c4 };
        value = _undefined.get();
        items = [obj3];
        obj = obj2;
      } else {
        obj = {};
      }
      return obj;
    }
  }
  const items16 = [tmp53, tmp54, tmp55, tmp56, tmp57];
  ConjureShellGlowTsx6.__closure = items16;
  ConjureShellGlowTsx6.__workletHash = 15988773572647;
  ConjureShellGlowTsx6.__initData = tmp52;
  const animatedStyle4 = tmp2Result20.useAnimatedStyle(ConjureShellGlowTsx6);
  const obj5 = { style: tmp.fill, colors, locations, start, end };
  const tmp64 = sharedValue1(backgroundColor(tmp3[16]), obj5);
  const obj6 = { children: items18 };
  const obj7 = { style: items17, children: sharedValue1(backgroundColor(tmp3[16]), obj8) };
  items17 = [tmp.sweep, animatedStyle1];
  const View = backgroundColor(tmp3[14]).View;
  obj8 = { style: tmp.fill, colors: memo1.base, start: start2, end: end2 };
  items18 = [sharedValue1(View, obj7), ];
  const obj9 = { style: items19, children: sharedValue1(backgroundColor(tmp3[16]), obj10) };
  items19 = [tmp.sweep, animatedStyle2];
  const View2 = backgroundColor(tmp3[14]).View;
  obj10 = { style: tmp.fill, colors: memo1.chroma, start: start2, end: end2 };
  items18[1] = sharedValue1(View2, obj9);
  const tmp66 = sharedValue4(sharedValue5, obj6);
  const obj11 = { style: items20, children: sharedValue1(tmp67, size) };
  items20 = [tmp.ditherField, animatedStyle4];
  const View3 = backgroundColor(tmp3[14]).View;
  size = { width: tmp10, height: bandHeight, thinking, paused: flag, fill: isThemeDarkResult ? c13 : c14, fillOpacity: num6 };
  num6 = 0.16;
  const tmp61 = locations;
  const tmp62 = start;
  const tmp63 = end;
  const tmp65 = sharedValue4;
  tmp67 = backgroundColor(tmp3[17]);
  if (isThemeDarkResult) {
    num6 = 0.18;
  }
  const tmp59Result = sharedValue1(View3, obj11);
  const items21 = [tmp.root, ];
  let tmp70 = num > 0;
  if (tmp70) {
    tmp70 = { bottom: -num };
    const obj12 = { bottom: -num };
  }
  const obj13 = { style: items21, pointerEvents: "none", onLayout: callback, accessibilityElementsHidden: true, importantForAccessibility: "no-hide-descendants", children: items23 };
  items21[1] = tmp70;
  const obj14 = { style: items22, children: tmp59Result5 };
  items22 = [tmp.band, animatedStyle];
  const View4 = tmp60(tmp3[14]).View;
  if (closure_12) {
    const obj15 = { style: c5.absoluteFill, children: tmp66 };
    tmp59Result5 = tmp59(tmp69, obj15);
    tmp71 = c5;
  } else {
    tmp71 = c5;
    const obj16 = { style: c5.absoluteFill, maskElement: tmp64, children: tmp66 };
    tmp59Result5 = tmp59(tmp60(tmp3[18]), obj16);
  }
  items23 = [sharedValue1(View4, obj14), , ];
  let tmp59Result7 = null;
  if (!stateFromStores) {
    const obj17 = { style: items24, children: tmp59Result6 };
    items24 = [tmp.ditherClip, animatedStyle3];
    tmp59Result6 = tmp59Result;
    const View5 = tmp60(tmp3[14]).View;
    if (!closure_12) {
      const obj18 = { style: tmp71.absoluteFill, maskElement: tmp64, children: tmp59Result };
      tmp59Result6 = tmp59(tmp60(tmp3[18]), obj18);
    }
    tmp59Result7 = tmp59(View5, obj17);
  }
  items23[1] = tmp59Result7;
  let tmp59Result8 = null;
  if (closure_12) {
    const obj19 = { style: items25, children: sharedValue1(backgroundColor(tmp3[16]), obj20) };
    items25 = [tmp.band, animatedStyle];
    const View6 = tmp60(tmp3[14]).View;
    obj20 = { style: tmp.fill, colors: memo, locations: tmp61, start: tmp62, end: tmp63 };
    tmp59Result8 = tmp59(View6, obj19);
  }
  items23[2] = tmp59Result8;
  return tmp65(sharedValue, obj13);
};
export function ConjureProfileGlow(backgroundColor) {
  let BG_GRADIENT_CHROMA_GLOW_1;
  let BG_GRADIENT_CHROMA_GLOW_2;
  let BG_GRADIENT_MIDNIGHT_BLURPLE_1;
  let ILLO_PURPLE_30;
  let ILLO_PURPLE_40;
  let Path;
  let items2;
  let items3;
  let items4;
  let items5;
  let items6;
  let items8;
  let items9;
  let num4;
  let obj4;
  let obj7;
  let theme;
  let tmp10;
  let tmp11;
  let tmp6Result2;
  let tmp9;
  let useReducedMotion;
  backgroundColor = backgroundColor.backgroundColor;
  let obj = get_initialized;
  const items = [AccessibilityStore];
  const stateFromStores = obj.useStateFromStores(items, () => useReducedMotion.useReducedMotion);
  const items1 = [ThemeStore];
  const obj2 = get_initialized;
  const stateFromStores1 = obj2.useStateFromStores(items1, () => {
    const obj = require("design/shared");
    return obj.isThemeDark(theme.theme);
  });
  const unsafe_rawColors = nativeDefault.unsafe_rawColors;
  if (stateFromStores1) {
    ({ BG_GRADIENT_MIDNIGHT_BLURPLE_1, BG_GRADIENT_CHROMA_GLOW_1, BG_GRADIENT_CHROMA_GLOW_2 } = unsafe_rawColors);
    const obj3 = { base: items2, chroma: items3 };
    items2 = [BG_GRADIENT_MIDNIGHT_BLURPLE_1, unsafe_rawColors.BG_GRADIENT_MIDNIGHT_BLURPLE_2, BG_GRADIENT_MIDNIGHT_BLURPLE_1];
    items3 = [BG_GRADIENT_CHROMA_GLOW_1, BG_GRADIENT_CHROMA_GLOW_2, unsafe_rawColors.BG_GRADIENT_CHROMA_GLOW_3, BG_GRADIENT_CHROMA_GLOW_2, BG_GRADIENT_CHROMA_GLOW_1];
    obj4 = obj3;
  } else {
    ({ ILLO_PURPLE_30, ILLO_PURPLE_40 } = unsafe_rawColors);
    const tmp6Result = _modDef671;
    const hslResult = tmp6Result.hsl(184, 0.8, 0.6);
    const hexResult = hslResult.hex();
    const ILLO_PURPLE_402 = unsafe_rawColors.ILLO_PURPLE_40;
    obj4 = { base: items4, chroma: items5 };
    items4 = [ILLO_PURPLE_30, ILLO_PURPLE_40, ILLO_PURPLE_30];
    items5 = [hexResult, ILLO_PURPLE_402, unsafe_rawColors.ILLO_PINK_40, ILLO_PURPLE_402, hexResult];
  }
  const obj5 = { style: hasOwnProperty.absoluteFill, pointerEvents: "none", accessibilityElementsHidden: true, importantForAccessibility: "no-hide-descendants", children: authStore(tmp6Result2, size) };
  [tmp9, tmp10, tmp11] = _slicedToArray(obj4.chroma, 3);
  size = { width: "100%", height: `${100 * num}%`, children: items9 };
  _slicedToArray(obj4.chroma, 3);
  tmp6Result2 = inlineStylesDefault;
  const Defs = tmp(8279).Defs;
  const obj6 = { id: "glow", children: items6 };
  const LinearGradient = tmp(8279).LinearGradient;
  items6 = [React4(inlineStyles.Stop, { offset: 0, stopColor: tmp9 }), React4(inlineStyles.Stop, { offset: 0.5, stopColor: tmp10 }), React4(inlineStyles.Stop, { offset: 1, stopColor: tmp11 })];
  const items7 = [authStore(LinearGradient, obj6), , ];
  const size1 = { id: "pixels", patternUnits: "userSpaceOnUse", width: _mod16274.TILE, height: _mod16274.TILE, children: React4(Path, obj7) };
  const Pattern = tmp(8279).Pattern;
  obj7 = { d, fill: "none", stroke: stateFromStores1 ? c13 : c14, strokeOpacity: num4, strokeWidth: 2 * _mod16274.CORNER, strokeLinejoin: "round" };
  num4 = 0.16;
  Path = tmp(8279).Path;
  const tmp13 = metroRequire;
  const tmp16 = num;
  if (stateFromStores1) {
    num4 = 0.18;
  }
  const obj8 = { children: items7 };
  items7[1] = React4(Pattern, size1);
  const obj9 = { id: "profileFade", x2: "0%", y2: "100%", children: items8 };
  const LinearGradient2 = tmp(8279).LinearGradient;
  items8 = [React4(inlineStyles.Stop, { offset: 0, stopColor: backgroundColor }), React4(inlineStyles.Stop, { offset: 0.16, stopColor: backgroundColor, stopOpacity: 0.65 }), React4(inlineStyles.Stop, { offset: 1, stopColor: backgroundColor, stopOpacity: 0 })];
  items7[2] = authStore(LinearGradient2, obj9);
  items9 = [authStore(Defs, obj8), , , , ];
  const tmpResult = PlatformUtils;
  let isIOSResult = tmpResult.isIOS();
  if (isIOSResult) {
    const size2 = { width: "100%", height: "100%", fill: backgroundColor };
    isIOSResult = tmp12(tmp(8279).Rect, size2);
  }
  items9[1] = isIOSResult;
  let num5 = 0.2;
  const Rect = tmp(8279).Rect;
  if (stateFromStores1) {
    num5 = 0.3;
  }
  items9[2] = React4(Rect, { width: "100%", height: "100%", fill: "url(#glow)", fillOpacity: num5 });
  let tmp12Result = null;
  if (!stateFromStores) {
    tmp12Result = tmp12(tmp(8279).Rect, { width: "100%", height: "100%", fill: "url(#pixels)" });
  }
  items9[3] = tmp12Result;
  const size3 = { width: "100%", height: `${100 / tmp16}%`, fill: "url(#profileFade)" };
  items9[4] = React4(inlineStyles.Rect, size3);
  return React4(tmp13, obj5);
}
