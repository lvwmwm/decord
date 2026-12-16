// Module ID: 12391
// Function ID: 12392
// Name: SaturationValueColorPicker
// Dependencies: [32, 19, 17, 21, 5188, 575, 1658, 12389, 1711, 5737, 6969, 1113, 2]
// Exports: default

// Module 12391 (SaturationValueColorPicker)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import _mod1658 from "module_1658" /* 1658 */;
import LinearGradientDefault from "LinearGradient" /* 5737 */;
import ColorPickerUtils from "ColorPickerUtils" /* 12389 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5188 */;
import size_mod from "module_2" /* 2 */;

const require = globalThis.__r;
let _HermesInternal, importDefault, result2, result3, str, str2, str3, str4, str5;

let metroImportDefault;
let metroRequire;
let obj2;
let size;
let tmp5;
const _mod1711 = tmp5(1711);
function ColorBox(arg0) {
  let colorBoxInnerStyle;
  let colorBoxStyle;
  let hue;
  let items4;
  let items5;
  let items6;
  let obj2;
  let obj3;
  let tmp10;
  let tmp11;
  let tmp12;
  let tmp13;
  let tmp16;
  let tmp3;
  let tmp4;
  let tmp8;
  let tmp9;
  ({ hue, colorBoxStyle, colorBoxInnerStyle } = arg0);
  const tmp = closure_8();
  [tmp3, tmp4] = _slicedToArray(react.useState("rgb(0,0,0)"), 2);
  const items = [closure_9, , ];
  const tmp2 = _slicedToArray(react.useState("rgb(0,0,0)"), 2);
  const useAnimatedReaction = _mod1658.useAnimatedReaction;
  _mod1658;
  items[1] = ColorPickerUtils.hslToRgbWorklet;
  items[2] = hue;
  let c0;
  let c1;
  [tmp8, tmp9, tmp10] = items;
  class SaturationValueColorPickerTsx1 {
    constructor() {
      obj = { h: closure_1.get(), s: 1, l: 0.5 };
      return closure_0(obj);
    }
  }
  const items1 = [tmp9, tmp10];
  SaturationValueColorPickerTsx1.__closure = items1;
  SaturationValueColorPickerTsx1.__workletHash = 16511625483345;
  SaturationValueColorPickerTsx1.__initData = tmp8;
  const items2 = [closure_10, _mod1711.scheduleOnRN, tmp4];
  c0 = undefined;
  c1 = undefined;
  [tmp11, tmp12, tmp13] = items2;
  class SaturationValueColorPickerTsx2 {
    constructor(arg0, arg1) {
      if (arg0 !== arg1) {
        tmp = closure_0;
        tmp2 = closure_1;
        tmp3 = globalThis;
        _HermesInternal = HermesInternal;
        str = ")";
        str2 = ", ";
        str3 = "rgb(";
        str4 = ", ";
        str5 = ", ";
        tmp4 = closure_0(closure_1, "rgb(" + arg0[0] + ", " + arg0[1] + ", " + arg0[2] + ")");
      }
      return;
    }
  }
  const items3 = [tmp12, tmp13];
  SaturationValueColorPickerTsx2.__closure = items3;
  SaturationValueColorPickerTsx2.__workletHash = 3512294390005;
  SaturationValueColorPickerTsx2.__initData = tmp11;
  const animatedReaction = useAnimatedReaction(SaturationValueColorPickerTsx1, SaturationValueColorPickerTsx2);
  let obj = { style: items4, colors: items5, start: { x: 0, y: 0.5 }, end: { x: 1, y: 0.5 }, children: metroRequire(tmp16, obj2) };
  items4 = [tmp.colorBox, colorBoxStyle];
  items5 = ["rgb(255,255,255)", tmp3];
  obj2 = { colors: ["rgba(0, 0, 0, 0)", "#000"], children: metroRequire(View, obj3) };
  obj3 = { style: items6 };
  items6 = [tmp.colorBoxInner, colorBoxInnerStyle];
  const tmp15 = LinearGradientDefault;
  tmp16 = LinearGradientDefault;
  return metroRequire(tmp15, obj);
}
const View = react_native.View;
({ jsx: metroRequire, jsxs: metroImportDefault } = Fragment);
let createStyles = createStyles_mod;
let obj = { container: { justifyContent: "center", alignItems: "center", position: "relative" }, selector: size, colorBox: obj2, colorBoxInner: { minHeight: 240, minWidth: 240 } };
size = { top: 0, left: 0, position: "absolute", width: 24, height: 24, borderRadius: nativeDefault.radii.md, borderWidth: 2 };
createStyles = createStyles.createStyles;
obj2 = { overflow: "hidden", borderRadius: nativeDefault.radii.xs };
let closure_8 = createStyles(obj);
let closure_9 = { code: "(function SaturationValueColorPickerTsx1(){let[hslToRgbWorklet,hue]=this.__closure;return hslToRgbWorklet({h:hue.get(),s:1,l:0.5});})" };
let closure_10 = { code: "(function SaturationValueColorPickerTsx2(result,previous){let[scheduleOnRN,setColor]=this.__closure;if(result!==previous)scheduleOnRN(setColor,\"rgb(\"+result[0]+\", \"+result[1]+\", \"+result[2]+\")\");})" };
let closure_12 = { code: "(function SaturationValueColorPickerTsx3(event){let[saturation,normalizeValue,width,value,height,onPanUpdate,scheduleOnRN]=this.__closure;saturation.set(normalizeValue(event.x/width));value.set(1-normalizeValue(event.y/height));onPanUpdate!=null&&scheduleOnRN(onPanUpdate);})" };
let closure_13 = { code: "(function SaturationValueColorPickerTsx4(event){let[saturation,normalizeValue,width,value,height,onPanUpdate,scheduleOnRN]=this.__closure;saturation.set(normalizeValue(event.x/width));value.set(1-normalizeValue(event.y/height));onPanUpdate!=null&&scheduleOnRN(onPanUpdate);})" };
let closure_14 = { code: "(function SaturationValueColorPickerTsx5(){let[onPanFinalize,scheduleOnRN]=this.__closure;onPanFinalize!=null&&scheduleOnRN(onPanFinalize);})" };
let closure_15 = { code: "(function SaturationValueColorPickerTsx6(){let[hsvToRgbWorklet,hue,saturation,value,colorBoxWidth,colorBoxHeight]=this.__closure;const rgb=hsvToRgbWorklet({h:hue.get(),s:saturation.get(),v:value.get()});const bgRgb=hsvToRgbWorklet({h:hue.get(),s:0,v:Math.round(1-value.get())});return{backgroundColor:\"rgb(\"+rgb[0]+\", \"+rgb[1]+\", \"+rgb[2]+\")\",transform:[{translateX:colorBoxWidth*saturation.get()},{translateY:colorBoxHeight*(1-value.get())}],borderColor:\"rgb(\"+bgRgb[0]+\", \"+bgRgb[1]+\", \"+bgRgb[2]+\")\"};})" };
let closure_16 = { code: "(function SaturationValueColorPickerTsx7(){let[actionName,saturation,normalizeValue,ACCESSIBILITY_STEP,value,onPanUpdate,scheduleOnRN,onPanFinalize]=this.__closure;switch(actionName){case'saturation-up':saturation.set(normalizeValue(saturation.get()+ACCESSIBILITY_STEP));break;case'saturation-down':saturation.set(normalizeValue(saturation.get()-ACCESSIBILITY_STEP));break;case'brightness-up':value.set(normalizeValue(value.get()+ACCESSIBILITY_STEP));break;case'brightness-down':value.set(normalizeValue(value.get()-ACCESSIBILITY_STEP));break;default:return;}onPanUpdate!=null&&scheduleOnRN(onPanUpdate);onPanFinalize!=null&&scheduleOnRN(onPanFinalize);})" };
size = size_mod;
let result = size.fileFinishedImporting("modules/color_picker/native/SaturationValueColorPicker.tsx");

export default function SaturationValueColorPicker(value) {
  let colorBoxInnerStyle;
  let colorBoxStyle;
  let hue;
  let intl;
  let intl2;
  let items10;
  let items11;
  let items12;
  let obj5;
  let saturation;
  let selectorStyle;
  let style;
  let tmp11;
  let tmp12;
  let tmp13;
  let tmp14;
  let tmp15;
  let tmp16;
  let tmp17;
  let tmp18;
  let tmp19;
  let tmp20;
  let tmp21;
  let tmp22;
  let tmp23;
  let tmp24;
  let tmp25;
  let tmp26;
  let tmp27;
  let tmp28;
  let tmp29;
  let tmp32;
  let tmp33;
  let tmp34;
  let tmp35;
  let tmp36;
  let tmp37;
  let tmp38;
  ({ hue, saturation } = value);
  value = value.value;
  importDefault = value;
  const onPanUpdate = value.onPanUpdate;
  const onPanFinalize = value.onPanFinalize;
  let first;
  let first2;
  ({ style, colorBoxStyle, colorBoxInnerStyle, selectorStyle } = value);
  let tmp = first2();
  let obj = first;
  let tmp2 = onPanFinalize(first.useState(0), 2);
  first = tmp2[0];
  let closure_5 = tmp2[1];
  const tmp4 = onPanFinalize(first.useState(0), 2);
  const first1 = tmp4[0];
  let closure_7 = tmp4[1];
  const tmp6 = onPanFinalize(first.useState(0), 2);
  first2 = tmp6[0];
  closure_9 = tmp6[1];
  const tmp8 = saturation;
  const tmp9 = onPanUpdate;
  const tmp10 = saturation(onPanUpdate[10]);
  let items = [closure_12, saturation, , , , , , ];
  const usePanGesture = tmp10.usePanGesture;
  items[2] = saturation(onPanUpdate[7]).normalizeValue;
  items[3] = first;
  items[4] = value;
  items[5] = first1;
  items[6] = onPanUpdate;
  items[7] = saturation(onPanUpdate[8]).scheduleOnRN;
  let c0;
  let c1;
  let c2;
  let c3;
  let c4;
  let c5;
  let c6;
  [tmp11, tmp12, tmp13, tmp14, tmp15, tmp16, tmp17, tmp18] = items;
  let obj2 = { onBegin: SaturationValueColorPickerTsx3, onUpdate: SaturationValueColorPickerTsx4, onFinalize: SaturationValueColorPickerTsx5 };
  class SaturationValueColorPickerTsx3 {
    constructor(arg0) {
      const result = _undefined.set(_undefined2(arg0.x / c2));
      const result1 = _undefined3.set(1 - _undefined2(arg0.y / c4));
      if (null != c5) {
        _undefined4(tmp3);
      }
    }
  }
  let items1 = [tmp12, tmp13, tmp14, tmp15, tmp16, tmp17, tmp18];
  SaturationValueColorPickerTsx3.__closure = items1;
  SaturationValueColorPickerTsx3.__workletHash = 12886468679050;
  SaturationValueColorPickerTsx3.__initData = tmp11;
  const items2 = [closure_13, saturation, tmp8(tmp9[7]).normalizeValue, first, value, first1, onPanUpdate, tmp8(tmp9[8]).scheduleOnRN];
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  c3 = undefined;
  c4 = undefined;
  c5 = undefined;
  c6 = undefined;
  [tmp19, tmp20, tmp21, tmp22, tmp23, tmp24, tmp25, tmp26] = items2;
  class SaturationValueColorPickerTsx4 {
    constructor(arg0) {
      const result = _undefined.set(_undefined2(arg0.x / c2));
      const result1 = _undefined3.set(1 - _undefined2(arg0.y / c4));
      if (null != c5) {
        _undefined4(tmp3);
      }
    }
  }
  const items3 = [tmp20, tmp21, tmp22, tmp23, tmp24, tmp25, tmp26];
  SaturationValueColorPickerTsx4.__closure = items3;
  SaturationValueColorPickerTsx4.__workletHash = 11287600813869;
  SaturationValueColorPickerTsx4.__initData = tmp19;
  const items4 = [closure_14, onPanFinalize, tmp8(tmp9[8]).scheduleOnRN];
  c0 = undefined;
  c1 = undefined;
  [tmp27, tmp28, tmp29] = items4;
  class SaturationValueColorPickerTsx5 {
    constructor() {
      if (null != c0) {
        _undefined(tmp);
      }
    }
  }
  const items5 = [tmp28, tmp29];
  SaturationValueColorPickerTsx5.__closure = items5;
  SaturationValueColorPickerTsx5.__workletHash = 13952547708884;
  SaturationValueColorPickerTsx5.__initData = tmp27;
  const panGesture = usePanGesture(obj2);
  const items6 = [closure_15, , , , , , ];
  const useAnimatedStyle = tmp8(tmp9[6]).useAnimatedStyle;
  tmp8(tmp9[6]);
  items6[1] = tmp8(tmp9[7]).hsvToRgbWorklet;
  items6[2] = hue;
  items6[3] = saturation;
  items6[4] = value;
  items6[5] = first;
  items6[6] = first1;
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  c3 = undefined;
  c4 = undefined;
  c5 = undefined;
  [tmp32, tmp33, tmp34, tmp35, tmp36, tmp37, tmp38] = items6;
  class SaturationValueColorPickerTsx6 {
    constructor() {
      let items;
      const obj = { h: _undefined2.get(), s: _undefined3.get(), v: _undefined4.get() };
      const tmp = _undefined(obj);
      const obj2 = { h: _undefined2.get(), s: 0, v: Math.round(1 - _undefined4.get()) };
      const tmp2 = _undefined(obj2);
      const obj3 = { backgroundColor: "rgb(" + tmp[0] + ", " + tmp[1] + ", " + tmp[2] + ")", transform: items, borderColor: "rgb(" + tmp2[0] + ", " + tmp2[1] + ", " + tmp2[2] + ")" };
      items = [{ translateX: c4 * _undefined3.get() }, ];
      ({ translateX: c4 * _undefined3.get() });
      items[1] = { translateY: c5 * (1 - _undefined4.get()) };
      ({ translateY: c5 * (1 - _undefined4.get()) });
      return obj3;
    }
  }
  const items7 = [tmp33, tmp34, tmp35, tmp36, tmp37, tmp38];
  SaturationValueColorPickerTsx6.__closure = items7;
  SaturationValueColorPickerTsx6.__workletHash = 2440308818282;
  SaturationValueColorPickerTsx6.__initData = tmp32;
  const animatedStyle = useAnimatedStyle(SaturationValueColorPickerTsx6);
  const callback = obj.useCallback((nativeEvent) => {
    const layout = nativeEvent.nativeEvent.layout;
    const height = layout.height;
    closure_5(layout.width);
    closure_7(height);
  }, []);
  const items8 = [first2, first, first1];
  const callback1 = obj.useCallback((nativeEvent) => {
    closure_9(nativeEvent.nativeEvent.layout.width);
  }, []);
  const memo = obj.useMemo(() => {
    size = { height: first1 + first2, width: first + first2 };
    return size;
  }, items8);
  const items9 = [saturation, value, onPanUpdate, onPanFinalize];
  const memo1 = obj.useMemo(() => {
    let intl;
    let intl2;
    let intl3;
    let intl4;
    const obj = { name: "saturation-up", label: intl.string(saturation(onPanUpdate[11]).t.zCUVwC) };
    intl = saturation(onPanUpdate[11]).intl;
    const items = [obj, , , ];
    const obj2 = { name: "saturation-down", label: intl2.string(saturation(onPanUpdate[11]).t["4tgZFj"]) };
    intl2 = saturation(onPanUpdate[11]).intl;
    items[1] = obj2;
    const obj3 = { name: "brightness-up", label: intl3.string(saturation(onPanUpdate[11]).t.lmPwG5) };
    intl3 = saturation(onPanUpdate[11]).intl;
    items[2] = obj3;
    const obj4 = { name: "brightness-down", label: intl4.string(saturation(onPanUpdate[11]).t.THciW3) };
    intl4 = saturation(onPanUpdate[11]).intl;
    items[3] = obj4;
    return items;
  }, []);
  let result = first2 / 2;
  let obj3 = { style: items10, children: items11 };
  items10 = [tmp.container, style, memo];
  const callback2 = obj.useCallback((nativeEvent) => {
    let tmp10;
    let tmp2;
    let tmp3;
    let tmp4;
    let tmp5;
    let tmp6;
    let tmp7;
    let tmp8;
    let tmp9;
    const actionName = nativeEvent.nativeEvent.actionName;
    const items = [closure_16, actionName, saturation, , , , , , ];
    const scheduleOnUI = _mod1711.scheduleOnUI;
    items[3] = ColorPickerUtils.normalizeValue;
    items[4] = 0.05;
    items[5] = importDefault;
    items[6] = onPanUpdate;
    items[7] = _mod1711.scheduleOnRN;
    items[8] = onPanFinalize;
    let c0;
    let c1;
    let c2;
    let c3;
    let c4;
    let c5;
    let c6;
    let c7;
    [tmp2, tmp3, tmp4, tmp5, tmp6, tmp7, tmp8, tmp9, tmp10] = items;
    class SaturationValueColorPickerTsx7 {
      constructor() {
        tmp = closure_0;
        if ("saturation-up" === closure_0) {
          tmp14 = closure_1;
          tmp15 = closure_2;
          tmp16 = closure_3;
          result = closure_1.set(closure_2(closure_1.get() + closure_3));
        } else {
          str3 = "saturation-down";
          if ("saturation-down" === tmp) {
            tmp10 = closure_1;
            tmp11 = closure_2;
            tmp12 = closure_3;
            result1 = closure_1.set(closure_2(closure_1.get() - closure_3));
          } else {
            str = "brightness-up";
            if ("brightness-up" === tmp) {
              tmp6 = closure_4;
              tmp7 = closure_2;
              tmp8 = closure_3;
              result2 = closure_4.set(closure_2(closure_4.get() + closure_3));
            } else {
              str2 = "brightness-down";
              if ("brightness-down" === tmp) {
                tmp2 = closure_4;
                tmp3 = closure_2;
                tmp4 = closure_3;
                result3 = closure_4.set(closure_2(closure_4.get() - closure_3));
              } else {
                return;
              }
            }
          }
        }
        if (null != closure_5) {
          tmp19 = closure_6;
          tmp20 = closure_6(tmp18);
        }
        if (null != closure_7) {
          tmp22 = closure_6;
          tmp23 = closure_6(tmp21);
        }
        return;
      }
    }
    const items1 = [tmp3, tmp4, tmp5, tmp6, tmp7, tmp8, tmp9, tmp10];
    SaturationValueColorPickerTsx7.__closure = items1;
    SaturationValueColorPickerTsx7.__workletHash = 5122729182483;
    SaturationValueColorPickerTsx7.__initData = tmp2;
    scheduleOnUI(SaturationValueColorPickerTsx7);
  }, items9);
  let obj4 = { gesture: panGesture, children: first1(closure_5, obj5) };
  obj5 = { accessible: true, accessibilityLabel: intl.string(tmp8(tmp9[11]).t.l0mChp), accessibilityHint: intl2.string(tmp8(tmp9[11]).t.X2x0MF), accessibilityActions: memo1, onAccessibilityAction: callback2, onLayout: callback, hitSlop: { top: result, bottom: result, left: result, right: result }, children: first1(ColorBox, { hue, colorBoxStyle, colorBoxInnerStyle }) };
  const GestureDetector = tmp8(tmp9[10]).GestureDetector;
  intl = tmp8(tmp9[11]).intl;
  intl2 = tmp8(tmp9[11]).intl;
  items11 = [first1(GestureDetector, obj4), ];
  const obj6 = { onLayout: callback1, pointerEvents: "box-none", style: items12 };
  items12 = [tmp.selector, animatedStyle, selectorStyle];
  items11[1] = first1(require("module_1658").View, obj6);
  return closure_7(closure_5, obj3);
};
