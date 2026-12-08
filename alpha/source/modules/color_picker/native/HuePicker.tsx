// Module ID: 12400
// Function ID: 12401
// Name: HuePicker
// Dependencies: [32, 19, 17, 21, 5189, 575, 6970, 12397, 1711, 1658, 1113, 5738, 2]
// Exports: default

// Module 12400 (HuePicker)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import _mod1711 from "module_1711" /* 1711 */;
import ColorPickerUtils from "ColorPickerUtils" /* 12397 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5189 */;
import size_mod from "module_2" /* 2 */;

let nativeEvent;

let metroImportDefault;
let metroRequire;
let obj2;
let size;
let View = react_native.View;
({ jsx: metroRequire, jsxs: metroImportDefault } = Fragment);
let closure_8 = [0, 60, 120, 180, 240, 300, 360];
let createStyles = createStyles_mod;
let obj = { container: { justifyContent: "center", alignItems: "center" }, containerFullWidth: { alignSelf: "stretch", overflow: "visible" }, slider: size, colorBar: obj2, colorBarFullWidth: { width: "100%" }, colorBarInner: { minWidth: 240, height: 32 }, colorBarInnerFullWidth: { minWidth: 0, width: "100%" } };
size = { left: 0, position: "absolute", borderColor: nativeDefault.colors.MOBILE_TEXT_HEADING_PRIMARY, width: 24, height: 36, borderRadius: nativeDefault.radii.sm, borderWidth: 2 };
createStyles = createStyles.createStyles;
obj2 = { borderRadius: nativeDefault.radii.xs };
let closure_9 = createStyles(obj);
let closure_10 = { code: "(function HuePickerTsx1(event){let[hue,normalizeValue,barWidth,onPanUpdate,scheduleOnRN]=this.__closure;hue.set(normalizeValue(event.x/barWidth.get())*360);onPanUpdate!=null&&scheduleOnRN(onPanUpdate);})" };
let closure_11 = { code: "(function HuePickerTsx2(event){let[hue,normalizeValue,barWidth,onPanUpdate,scheduleOnRN]=this.__closure;hue.set(normalizeValue(event.x/barWidth.get())*360);onPanUpdate!=null&&scheduleOnRN(onPanUpdate);})" };
let closure_12 = { code: "(function HuePickerTsx3(){let[onPanFinalize,scheduleOnRN]=this.__closure;onPanFinalize!=null&&scheduleOnRN(onPanFinalize);})" };
let closure_13 = { code: "(function HuePickerTsx4(){let[hslToRgbWorklet,hue,saturation,lightness,fullWidth,sliderWidth,barWidth]=this.__closure;const rgb=hslToRgbWorklet({h:hue.get(),s:saturation,l:lightness});const centerOffset=fullWidth?sliderWidth.get()/2:0;return{backgroundColor:\"rgb(\"+rgb[0]+\", \"+rgb[1]+\", \"+rgb[2]+\")\",transform:[{translateX:barWidth.get()*hue.get()/360-centerOffset}]};})" };
let closure_14 = { code: "(function HuePickerTsx5(){let[hue,normalizeValue,step,onPanUpdate,scheduleOnRN,onPanFinalize]=this.__closure;hue.set(normalizeValue((hue.get()+step)/360)*360);onPanUpdate!=null&&scheduleOnRN(onPanUpdate);onPanFinalize!=null&&scheduleOnRN(onPanFinalize);})" };
let closure_15 = { code: "(function HuePickerTsx6(){let[sliderHeight,barHeight,fullWidth,sliderWidth]=this.__closure;const paddingTop=sliderHeight.get()-barHeight.get()>0?(sliderHeight.get()-barHeight.get())/2:0;const paddingLeft=fullWidth?0:sliderWidth.get()/2;return{paddingTop:paddingTop,paddingBottom:paddingTop,paddingLeft:paddingLeft,paddingRight:paddingLeft};})" };
size = size_mod;
let result = size.fileFinishedImporting("modules/color_picker/native/HuePicker.tsx");

export default function HuePicker(hue) {
  let colorBarInnerStyle;
  let intl;
  let intl2;
  let items15;
  let items16;
  let items17;
  let items18;
  let obj10;
  let obj9;
  let sliderStyle;
  let style;
  let tmp10;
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
  let tmp27;
  let tmp28;
  let tmp29;
  let tmp30;
  let tmp31;
  let tmp32;
  let tmp33;
  let tmp34;
  let tmp40;
  let tmp41;
  let tmp42;
  let tmp43;
  let tmp44;
  let tmp47Result;
  let tmp50;
  let tmp9;
  hue = hue.hue;
  const onPanUpdate = hue.onPanUpdate;
  const onPanFinalize = hue.onPanFinalize;
  let num = hue.saturation;
  ({ style, colorBarInnerStyle, sliderStyle } = hue);
  if (num === undefined) {
    num = 1;
  }
  let num2 = hue.lightness;
  if (num2 === undefined) {
    num2 = 0.5;
  }
  let flag = hue.fullWidth;
  if (flag === undefined) {
    flag = false;
  }
  let tmp = closure_9();
  const tmp2 = hue;
  const tmp3 = onPanFinalize;
  let obj = hue(onPanFinalize[9]);
  const sharedValue = obj.useSharedValue(0);
  let obj2 = hue(onPanFinalize[9]);
  const sharedValue1 = obj2.useSharedValue(tmp.slider.height);
  let obj3 = hue(onPanFinalize[9]);
  const sharedValue2 = obj3.useSharedValue(tmp.colorBarInner.height);
  let obj4 = hue(onPanFinalize[9]);
  const sharedValue3 = obj4.useSharedValue(0);
  let items = [closure_10, hue, , , , ];
  const usePanGesture = hue(onPanFinalize[6]).usePanGesture;
  hue(onPanFinalize[6]);
  items[2] = hue(onPanFinalize[7]).normalizeValue;
  items[3] = sharedValue3;
  items[4] = onPanUpdate;
  items[5] = hue(onPanFinalize[8]).scheduleOnRN;
  let c0;
  let c1;
  let c2;
  let c3;
  let c4;
  [tmp9, tmp10, tmp11, tmp12, tmp13, tmp14] = items;
  const obj5 = { onBegin: HuePickerTsx1, onUpdate: HuePickerTsx2, onFinalize: HuePickerTsx3 };
  class HuePickerTsx1 {
    constructor(arg0) {
      const result = _undefined.set(360 * _undefined2(arg0.x / _undefined3.get()));
      if (null != c3) {
        _undefined4(tmp2);
      }
    }
  }
  let items1 = [tmp10, tmp11, tmp12, tmp13, tmp14];
  HuePickerTsx1.__closure = items1;
  HuePickerTsx1.__workletHash = 2888417885837;
  HuePickerTsx1.__initData = tmp9;
  const items2 = [closure_11, hue, tmp2(tmp3[7]).normalizeValue, sharedValue3, onPanUpdate, tmp2(tmp3[8]).scheduleOnRN];
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  c3 = undefined;
  c4 = undefined;
  [tmp15, tmp16, tmp17, tmp18, tmp19, tmp20] = items2;
  class HuePickerTsx2 {
    constructor(arg0) {
      const result = _undefined.set(360 * _undefined2(arg0.x / _undefined3.get()));
      if (null != c3) {
        _undefined4(tmp2);
      }
    }
  }
  const items3 = [tmp16, tmp17, tmp18, tmp19, tmp20];
  HuePickerTsx2.__closure = items3;
  HuePickerTsx2.__workletHash = 1340523300494;
  HuePickerTsx2.__initData = tmp15;
  const items4 = [closure_12, onPanFinalize, tmp2(tmp3[8]).scheduleOnRN];
  c0 = undefined;
  c1 = undefined;
  [tmp21, tmp22, tmp23] = items4;
  class HuePickerTsx3 {
    constructor() {
      if (null != c0) {
        _undefined(tmp);
      }
    }
  }
  const items5 = [tmp22, tmp23];
  HuePickerTsx3.__closure = items5;
  HuePickerTsx3.__workletHash = 10163270248416;
  HuePickerTsx3.__initData = tmp21;
  const items6 = [num, num2];
  const panGesture = usePanGesture(obj5);
  const memo = num2.useMemo(() => {
    let closure_4;
    return closure_8.map((h) => {
      const obj = hue(onPanFinalize[7]);
      const obj2 = { h, s, l };
      const tmp = num(obj.hslToRgbWorklet(obj2), 3);
      return "rgb(" + tmp[0] + ", " + tmp[1] + ", " + tmp[2] + ")";
    });
  }, items6);
  const items7 = [closure_13, , , , , , , ];
  const useAnimatedStyle = tmp2(tmp3[9]).useAnimatedStyle;
  tmp2(tmp3[9]);
  items7[1] = tmp2(tmp3[7]).hslToRgbWorklet;
  items7[2] = hue;
  items7[3] = num;
  items7[4] = num2;
  items7[5] = flag;
  items7[6] = sharedValue;
  items7[7] = sharedValue3;
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  c3 = undefined;
  c4 = undefined;
  let c5;
  let c6;
  [tmp27, tmp28, tmp29, tmp30, tmp31, tmp32, tmp33, tmp34] = items7;
  class HuePickerTsx4 {
    constructor() {
      let items;
      let value;
      const obj = { h: _undefined2.get(), s, l };
      const tmp = _undefined(obj);
      num = 0;
      const obj2 = _undefined2;
      if (c4) {
        num = _undefined3.get() / 2;
      }
      const obj3 = { backgroundColor: "rgb(" + tmp[0] + ", " + tmp[1] + ", " + tmp[2] + ")", transform: items };
      const obj4 = { translateX: value * obj2.get() / 360 - num };
      value = _undefined4.get();
      items = [obj4];
      return obj3;
    }
  }
  const items8 = [tmp28, tmp29, tmp30, tmp31, tmp32, tmp33, tmp34];
  HuePickerTsx4.__closure = items8;
  HuePickerTsx4.__workletHash = 9466436421270;
  HuePickerTsx4.__initData = tmp27;
  const items9 = [sharedValue];
  const animatedStyle = useAnimatedStyle(HuePickerTsx4);
  const items10 = [sharedValue3];
  const callback = obj6.useCallback((nativeEvent) => {
    const result = sharedValue.set(nativeEvent.nativeEvent.layout.width);
  }, items9);
  const callback1 = obj6.useCallback((nativeEvent) => {
    const result = sharedValue3.set(nativeEvent.nativeEvent.layout.width);
  }, items10);
  const items11 = [hue, onPanUpdate, onPanFinalize];
  const memo1 = obj6.useMemo(() => {
    let intl;
    let intl2;
    const obj = { name: "hue-up", label: intl.string(hue(onPanFinalize[10]).t.Feh0EL) };
    intl = hue(onPanFinalize[10]).intl;
    const items = [obj, ];
    const obj2 = { name: "hue-down", label: intl2.string(hue(onPanFinalize[10]).t.wKyPGI) };
    intl2 = hue(onPanFinalize[10]).intl;
    items[1] = obj2;
    return items;
  }, []);
  const callback2 = obj6.useCallback((nativeEvent) => {
    let tmp;
    let tmp2;
    let tmp3;
    let tmp4;
    let tmp5;
    let tmp6;
    let tmp7;
    nativeEvent = nativeEvent.nativeEvent;
    num = 10;
    if ("hue-up" !== nativeEvent.actionName) {
      num2 = null;
      if ("hue-down" === nativeEvent.actionName) {
        num2 = -10;
      }
      num = num2;
    }
    if (null != num) {
      const items = [closure_14, hue, , , , , ];
      const scheduleOnUI = _mod1711.scheduleOnUI;
      _mod1711;
      items[2] = ColorPickerUtils.normalizeValue;
      items[3] = num;
      items[4] = onPanUpdate;
      items[5] = _mod1711.scheduleOnRN;
      items[6] = onPanFinalize;
      let c0;
      let c1;
      let c2;
      let c3;
      let c4;
      let c5;
      [tmp, tmp2, tmp3, tmp4, tmp5, tmp6, tmp7] = items;
      class HuePickerTsx5 {
        constructor() {
          result = closure_0.set(360 * closure_1((closure_0.get() + closure_2) / 360));
          if (null != closure_3) {
            tmp3 = closure_4;
            tmp4 = closure_4(tmp2);
          }
          if (null != closure_5) {
            tmp6 = closure_4;
            tmp7 = closure_4(tmp5);
          }
          return;
        }
      }
      const items1 = [tmp2, tmp3, tmp4, tmp5, tmp6, tmp7];
      HuePickerTsx5.__closure = items1;
      HuePickerTsx5.__workletHash = 9734408359925;
      HuePickerTsx5.__initData = tmp;
      scheduleOnUI(HuePickerTsx5);
    }
  }, items11);
  const items12 = [closure_15, sharedValue1, sharedValue2, flag, sharedValue];
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  c3 = undefined;
  [tmp40, tmp41, tmp42, tmp43, tmp44] = items12;
  const tmp2Result2 = tmp2(tmp3[9]);
  class HuePickerTsx6 {
    constructor() {
      const value = _undefined.get();
      let paddingTop = 0;
      const obj = _undefined;
      const obj2 = _undefined2;
      if (value - _undefined2.get() > 0) {
        const value2 = obj.get();
        paddingTop = (value2 - obj2.get()) / 2;
      }
      let paddingLeft = 0;
      if (!c2) {
        paddingLeft = _undefined3.get() / 2;
      }
      return { paddingTop, paddingBottom: paddingTop, paddingLeft, paddingRight: paddingLeft };
    }
  }
  const items13 = [tmp41, tmp42, tmp43, tmp44];
  HuePickerTsx6.__closure = items13;
  HuePickerTsx6.__workletHash = 10850743188842;
  HuePickerTsx6.__initData = tmp40;
  const animatedStyle1 = tmp2Result2.useAnimatedStyle(HuePickerTsx6);
  const items14 = [tmp.container, , , ];
  let containerFullWidth = flag;
  View = onPanUpdate(tmp3[9]).View;
  const tmp46 = closure_7;
  if (flag) {
    containerFullWidth = tmp.containerFullWidth;
  }
  const obj7 = { style: items14, children: items17 };
  items14[1] = containerFullWidth;
  items14[2] = style;
  items14[3] = animatedStyle1;
  const obj8 = { gesture: panGesture, children: sharedValue3(tmp47Result, obj9) };
  const GestureDetector = tmp2(tmp3[6]).GestureDetector;
  obj9 = { colors: memo, start: { x: 0, y: 0.5 }, end: { x: 1, y: 0.5 }, style: items15, children: sharedValue3(tmp50, obj10) };
  items15 = [tmp.colorBar, ];
  let colorBarFullWidth = flag;
  tmp47Result = onPanUpdate(tmp3[11]);
  if (flag) {
    colorBarFullWidth = tmp.colorBarFullWidth;
  }
  items15[1] = colorBarFullWidth;
  obj10 = { accessible: true, accessibilityLabel: intl.string(tmp2(tmp3[10]).t["2d7Mkg"]), accessibilityHint: intl2.string(tmp2(tmp3[10]).t.X2x0MF), accessibilityActions: memo1, onAccessibilityAction: callback2, onLayout: callback1, style: items16 };
  intl = tmp2(tmp3[10]).intl;
  intl2 = tmp2(tmp3[10]).intl;
  items16 = [tmp.colorBarInner, , ];
  tmp50 = sharedValue;
  if (flag) {
    flag = tmp.colorBarInnerFullWidth;
  }
  items16[1] = flag;
  items16[2] = colorBarInnerStyle;
  items17 = [sharedValue3(GestureDetector, obj8), ];
  const obj11 = { onLayout: callback, pointerEvents: "box-none", style: items18 };
  items18 = [tmp.slider, sliderStyle, animatedStyle];
  items17[1] = sharedValue3(onPanUpdate(tmp3[9]).View, obj11);
  return tmp46(View, obj7);
};
