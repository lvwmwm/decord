// Module ID: 5842
// Function ID: 5843
// Name: BaseTextButton
// Dependencies: [32, 19, 17, 21, 5299, 575, 1661, 5843, 5838, 5844, 5846, 1382, 5847, 5827, 5313, 5738, 5849, 5433, 5851, 38, 2]

// Module 5842 (BaseTextButton)
import _modDef38 from "module_38" /* 38 */;
import nativeDefault from "native" /* 575 */;
import PlatformUtils from "PlatformUtils" /* 1382 */;
import _mod1661 from "module_1661" /* 1661 */;
import HapticUtils from "HapticUtils" /* 5738 */;
import spring_spring from "spring/spring" /* 5838 */;
import IconDefault from "Icon" /* 5843 */;
import springPresets from "springPresets" /* 5844 */;
import ButtonConstants from "ButtonConstants" /* 5846 */;
import ButtonHooks from "ButtonHooks" /* 5847 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5299 */;
import size_mod from "module_2" /* 2 */;

const module_1661 = _mod1661;
let nativeEvent, num2, obj1;

let hasOwnProperty;
let metroImportAll;
let metroImportDefault;
let metroRequire;
let obj2;
let rect;
let rect1;
let rect2;
let tmp4;
const Text_Text = tmp4(5827);
function CollapsingText(collapseText) {
  let items7;
  let tmp10;
  let tmp11;
  let tmp12;
  let tmp13;
  let tmp14;
  let tmp16;
  let tmp17;
  let tmp18;
  let tmp19;
  let tmp6;
  let tmp7;
  collapseText = collapseText.collapseText;
  const children = collapseText.children;
  let tmp2 = closure_10();
  let obj = _mod1661;
  const sharedValue = obj.useSharedValue(0);
  const items = [closure_14, sharedValue];
  let c0;
  [tmp6, tmp7] = items;
  const tmp = closure_10;
  class BaseTextButtonNativeTsx1 {
    constructor(arg0) {
      obj = closure_0;
      nativeEvent = collapseText.nativeEvent;
      if (0 === closure_0.get()) {
        result = obj.set(nativeEvent.layout.width);
      }
      return;
    }
  }
  const items1 = [tmp7];
  BaseTextButtonNativeTsx1.__closure = items1;
  BaseTextButtonNativeTsx1.__workletHash = 14918614361674;
  BaseTextButtonNativeTsx1.__initData = tmp6;
  const items2 = [sharedValue];
  const callback = react.useCallback(BaseTextButtonNativeTsx1, items2);
  const items3 = [closure_16, sharedValue, , , ];
  const useAnimatedStyle = _mod1661.useAnimatedStyle;
  _mod1661;
  items3[2] = spring_spring.withSpring;
  items3[3] = collapseText;
  items3[4] = springPresets.SUBTLE_SPRING;
  c0 = undefined;
  let c1;
  let c2;
  let c3;
  [tmp10, tmp11, tmp12, tmp13, tmp14] = items3;
  class BaseTextButtonNativeTsx2 {
    constructor() {
      obj = closure_0;
      if (0 === closure_0.get()) {
        obj1 = {};
      } else {
        tmp = closure_1;
        obj2 = closure_2;
        num = 1;
        num2 = 0;
        if (1 !== closure_2.get()) {
          num2 = obj.get();
        }
        obj1 = { width: null, opacity: null };
        str = "animate-always";
        tmp2 = closure_3;
        obj1.width = tmp(num2, closure_3, "animate-always");
        if (num === obj2.get()) {
          num = 0;
        }
        obj1.opacity = tmp(num, tmp2, "animate-always");
      }
      return obj1;
    }
  }
  const items4 = [tmp11, tmp12, tmp13, tmp14];
  BaseTextButtonNativeTsx2.__closure = items4;
  BaseTextButtonNativeTsx2.__workletHash = 16734752266738;
  BaseTextButtonNativeTsx2.__initData = tmp10;
  const animatedStyle = useAnimatedStyle(BaseTextButtonNativeTsx2);
  const textCollapsed = tmp().textCollapsed;
  const items5 = [closure_17, collapseText, textCollapsed, sharedValue];
  c0 = undefined;
  c1 = undefined;
  c2 = undefined;
  [tmp16, tmp17, tmp18, tmp19] = items5;
  const tmp3Result2 = _mod1661;
  class BaseTextButtonNativeTsx3 {
    constructor() {
      if (0 === closure_0.get()) {
        obj = {};
      } else {
        obj = {};
        tmp = closure_1;
        tmp2 = obj;
        merged = Object.assign(closure_1);
        tmp4 = closure_2;
        obj.width = closure_2.get();
      }
      return obj;
    }
  }
  const items6 = [tmp17, tmp18, tmp19];
  BaseTextButtonNativeTsx3.__closure = items6;
  BaseTextButtonNativeTsx3.__workletHash = 8150809859497;
  BaseTextButtonNativeTsx3.__initData = tmp16;
  const animatedStyle1 = tmp3Result2.useAnimatedStyle(BaseTextButtonNativeTsx3);
  let obj2 = { style: items7, onLayout: callback, children: metroImportDefault(module_1661.View, { style: animatedStyle1, children }) };
  items7 = [tmp2.container, animatedStyle];
  const View = module_1661.View;
  return metroImportDefault(View, obj2);
}
function BaseTextButtonIcon(arg0) {
  let icon;
  let iconOpticalOffsetMargin;
  let iconPosition;
  let items;
  let style;
  ({ icon, size, iconPosition, iconOpticalOffsetMargin, style } = arg0);
  const obj = ButtonHooks;
  const iconSizeStyles = obj.useIconSizeStyles(size);
  const obj2 = { source: icon, style: items };
  items = [style, iconSizeStyles, closure_18(iconPosition, iconOpticalOffsetMargin).offset];
  return metroImportDefault(Icon, obj2);
}
class BaseTextButton {
  constructor(ref) {
    let ButtonPill;
    let Provider;
    let accessibilityLabel;
    let accessibilityRole;
    let collapseText;
    let icon;
    let iconPosition;
    let items3;
    let items6;
    let items7;
    let items8;
    let maxFontSizeMultiplier;
    let obj8;
    let obj9;
    let pillStyle;
    let str4;
    let style;
    let text;
    let textElement;
    let textVariant;
    let tmp23;
    let tmp32;
    let tmp33;
    let tmp34;
    ref = ref.ref;
    let merged = Object.assign(ref, Object.assign({ ref: 0 }));
    size = undefined;
    maxFontSizeMultiplier = undefined;
    let onPressIn;
    let onPressOut;
    let onLayout;
    let closure_5;
    let enabled;
    let c7;
    let ref1;
    ref = undefined;
    closure_10 = undefined;
    let androidLineHeight;
    let color;
    ({ text, textElement, size, style, pillStyle } = merged);
    if (undefined === size) {
      let tmp3 = onPressIn;
      size = size(onPressIn[10]).DEFAULT_BUTTON_SIZE;
    }
    ({ icon, iconPosition } = merged);
    let str = "start";
    const loading = merged.loading;
    if (undefined !== iconPosition) {
      str = iconPosition;
    }
    const iconOpticalOffsetMargin = merged.iconOpticalOffsetMargin;
    let num = 0;
    if (undefined !== iconOpticalOffsetMargin) {
      num = iconOpticalOffsetMargin;
    }
    const grow = merged.grow;
    let grow2 = undefined !== grow && grow;
    const shrink = merged.shrink;
    let shrink2 = undefined !== shrink && shrink;
    ({ collapseText, accessibilityRole } = merged);
    let str2 = "button";
    if (undefined !== accessibilityRole) {
      str2 = accessibilityRole;
    }
    ({ accessibilityLabel, maxFontSizeMultiplier } = merged);
    if (undefined === maxFontSizeMultiplier) {
      let tmp4 = size;
      maxFontSizeMultiplier = size(onPressIn[10]).BUTTON_DEFAULT_MAX_FONT_SIZE_MULTIPLIER;
    }
    const shiny = merged.shiny;
    onPressIn = merged.onPressIn;
    onPressOut = merged.onPressOut;
    onLayout = merged.onLayout;
    const tmp6 = undefined !== shiny && shiny;
    if (null != merged.textVariant) {
      textVariant = merged.textVariant;
    } else {
      let obj = size(onPressIn[10]);
      textVariant = obj.getButtonDefaultTextVariant(size);
    }
    const tmp11 = size(onPressIn[13]).TextStyleSheet[textVariant];
    closure_5 = tmp11;
    const tmp12 = ref(size, tmp11.fontSize);
    let obj2 = onLayout;
    const tmp13 = obj3[size];
    enabled = onLayout.useContext(size(onPressIn[14]).AccessibilityPreferencesContext).reducedMotion.enabled;
    let str3 = merged.variant;
    if (str3 == null) {
      str3 = "primary";
    }
    if ("tertiary" === str3) {
      str3 = "secondary";
    }
    const tmp9Result = size(onPressIn[6]);
    const sharedValue = tmp9Result.useSharedValue(0);
    const startsWithResult = str3.startsWith("expressive");
    c7 = startsWithResult;
    ref1 = obj2.useRef(null);
    ref = obj2.useRef({ width: 0, height: 0 });
    const tmp17 = onPressOut(obj2.useState({ pressed: false, posx: 0, posy: 0 }), 2);
    closure_10 = tmp17[1];
    let items = [onLayout, startsWithResult];
    const first = tmp17[0];
    const items1 = [startsWithResult, onPressIn, enabled];
    const callback = obj2.useCallback((nativeEvent) => {
      if (onLayout != null) {
        tmp(nativeEvent);
      }
      const tmp3 = c7;
      if (tmp3) {
        size = { width: null, height: null };
        ({ width: obj.width, height: obj.height } = nativeEvent.nativeEvent.layout);
        ref.current = size;
      }
    }, items);
    const items2 = [startsWithResult, onPressOut];
    const callback1 = obj2.useCallback((nativeEvent) => {
      if (onPressIn != null) {
        tmp(nativeEvent);
      }
      const tmp3 = c7;
      if (tmp3) {
        const tmp4 = enabled;
        if (tmp4) {
          const current2 = ref1.current;
          if (current2 != null) {
            current2.play();
          }
        } else {
          nativeEvent = nativeEvent.nativeEvent;
          const current = ref.current;
          const obj = { pressed: true, posx: nativeEvent.locationX - current.width / 2, posy: nativeEvent.locationY - current.height / 2 };
          closure_10(obj);
        }
        const obj2 = HapticUtils;
        const result = obj2.triggerHapticFeedback(HapticUtils.HapticFeedbackTypes.IMPACT_HEAVY);
      }
    }, items1);
    const callback2 = obj2.useCallback((arg0) => {
      if (onPressOut != null) {
        tmp(arg0);
      }
      const tmp4 = c7;
      if (tmp4) {
        closure_10((arg0) => {
          const obj = { pressed: false };
          const merged = Object.assign(arg0);
          return obj;
        });
        let obj = HapticUtils;
        const result = obj.triggerHapticFeedback(HapticUtils.HapticFeedbackTypes.IMPACT_MEDIUM);
      }
    }, items2);
    const tmp9Result4 = size(onPressIn[12]);
    const buttonTextColorStyles = tmp9Result4.useButtonTextColorStyles(str3);
    if (null == icon) {
      obj3 = {};
    } else {
      obj3 = "start" === str ? tmp12.iconLeft : tmp12.iconRight;
    }
    if (null == icon) {
      const obj4 = { icon, size, style: items3, iconOpticalOffsetMargin: num, iconPosition: str };
      items3 = [tmp12.icon, ];
      const obj5 = { tintColor: buttonTextColorStyles.color };
      items3[1] = obj5;
      tmp23 = c7(BaseTextButtonIcon, obj4);
    } else {
      tmp23 = icon;
    }
    androidLineHeight = null;
    const tmp9Result5 = size(onPressIn[11]);
    if (tmp9Result5.isAndroid()) {
      androidLineHeight = tmp12.androidLineHeight;
    }
    color = buttonTextColorStyles.color;
    const items4 = [size, maxFontSizeMultiplier, tmp11, androidLineHeight, color];
    const memo = obj2.useMemo(() => {
      let items;
      const obj = { size, maxFontSizeMultiplier, style: items };
      items = [closure_5, androidLineHeight, ];
      const obj2 = { color };
      items[2] = obj2;
      return obj;
    }, items4);
    if (textElement == null) {
      const items5 = [tmp12.buttonText, obj3];
      const obj6 = { maxFontSizeMultiplier: memo.maxFontSizeMultiplier, numberOfLines: 1, style: items6, "aria-hidden": "t", children: text };
      items6 = [memo.style, items5];
      textElement = c7(closure_5, obj6);
    }
    const obj7 = { ref, onPressIn: callback1, onPressOut: callback2, onLayout: callback, style: items7, pointerEvents: str4, pressed: sharedValue, accessibilityRole: str2, accessibilityLabel, hitSlop: tmp13, children: c7(ButtonPill, obj8) };
    const BaseButton = tmp9(tmp10[16]).BaseButton;
    const merged1 = Object.assign(merged);
    if (grow2) {
      grow2 = tmp12.grow;
    }
    items7 = [grow2, , , ];
    if (shrink2) {
      shrink2 = tmp12.shrink;
    }
    items7[1] = shrink2;
    items7[2] = style;
    items7[3] = startsWithResult && tmp12.expressiveButtonContainer;
    str4 = "box-only";
    if (!startsWithResult) {
      str4 = merged.pointerEvents;
    }
    if (accessibilityLabel == null) {
      const tmp9Result6 = size(onPressIn[17]);
      accessibilityLabel = tmp9Result6.getNodeText(text);
    }
    obj8 = { variant: str3, size, loading, pressed: sharedValue, style: pillStyle, shiny: tmp6, expressiveRiveRef: tmp32, expressivePressState: tmp33, children: tmp34(Provider, obj9) };
    tmp32 = undefined;
    ButtonPill = tmp9(tmp10[18]).ButtonPill;
    if (startsWithResult) {
      tmp32 = ref1;
    }
    tmp33 = undefined;
    if (startsWithResult) {
      tmp33 = first;
    }
    let tmp35 = null != icon;
    Provider = redux.Provider;
    obj9 = { value: memo, children: items8 };
    tmp34 = ref1;
    if (tmp35) {
      tmp35 = "start" === str;
    }
    if (tmp35) {
      tmp35 = tmp23;
    }
    items8 = [tmp35, , ];
    let tmp30Result = textElement;
    if (undefined !== collapseText) {
      const obj10 = { collapseText, children: textElement };
      tmp30Result = tmp30(CollapsingText, obj10);
    }
    items8[1] = tmp30Result;
    const tmp38 = null != icon && "end" === str && tmp23;
    items8[2] = tmp38;
    return c7(BaseButton, obj7);
  }
}
({ Text: hasOwnProperty, View: metroRequire } = react_native);
({ jsx: metroImportDefault, jsxs: metroImportAll } = Fragment);
let createStyles = createStyles_mod;
const React4 = createStyles.createStyles((arg0, sm) => {
  const obj = { grow: { flexGrow: 1, alignSelf: "stretch" }, shrink: { flexShrink: 1 }, buttonText: { flexShrink: 1, flexGrow: 0 }, androidLineHeight: null, icon: null, iconLeft: null, iconRight: null, expressiveButtonContainer: null };
  if (typeof getTextPlatformLineHeight === "function") {
    let tmp3;
    if (null != sm) {
      tmp3 = { sm, md: sm + 0.5, lg: sm + 1.9 }[arg0];
    }
    let tmp7;
    obj3 = PlatformUtils;
    if (obj3.isAndroid()) {
      tmp7 = tmp3;
    }
    const obj4 = { lineHeight: tmp7 };
    obj.androidLineHeight = obj4;
    obj.icon = { flexShrink: 0, flexGrow: 0 };
    obj.iconLeft = { paddingLeft: 4 };
    obj.iconRight = { paddingRight: 4 };
    obj.expressiveButtonContainer = { position: "relative" };
    return obj;
  } else {
    throw new TypeError("Trying to call a non-function");
  }
});
createStyles = createStyles_mod;
let closure_10 = createStyles.createStyles({ container: { flexDirection: "row", alignItems: "center", position: "relative" }, textCollapsed: { position: "absolute", left: 0 } });
createStyles = createStyles_mod;
let obj = { entityWrapper: obj2 };
obj2 = { borderWidth: 1, borderRadius: nativeDefault.radii.round, borderColor: nativeDefault.colors.BORDER_SUBTLE, overflow: "hidden" };
let closure_11 = createStyles.createStyles(obj);
const Icon = module_1661.createAnimatedComponent(IconDefault);
react.createContext(null);
let closure_14 = { code: "(function BaseTextButtonNativeTsx1({nativeEvent:nativeEvent}){let[containerWidth]=this.__closure;if(containerWidth.get()!==0)return;const{width:width}=nativeEvent.layout;containerWidth.set(width);})" };
let closure_16 = { code: "(function BaseTextButtonNativeTsx2(){let[containerWidth,withSpring,collapsed,SUBTLE_SPRING]=this.__closure;if(containerWidth.get()===0)return{};return{width:withSpring(collapsed.get()===1?0:containerWidth.get(),SUBTLE_SPRING,'animate-always'),opacity:withSpring(collapsed.get()===1?0:1,SUBTLE_SPRING,'animate-always')};})" };
let closure_17 = { code: "(function BaseTextButtonNativeTsx3(){let[collapsed,textCollapsed,containerWidth]=this.__closure;if(collapsed.get()===0)return{};return{...textCollapsed,width:containerWidth.get()};})" };
createStyles = createStyles_mod;
let closure_18 = createStyles.createStyles((arg0, marginLeft) => {
  if (0 === marginLeft) {
    return { offset: {} };
  } else if ("start" === arg0) {
    obj3 = { offset: obj4 };
    return obj3;
  } else if ("end" === arg0) {
    const obj5 = { offset: obj6 };
    return obj5;
  } else {
    return { offset: {} };
  }
});
let obj3 = { sm: rect, md: rect1, lg: rect2 };
const LARGE_BUTTON_HEIGHT = ButtonConstants.LARGE_BUTTON_HEIGHT;
const bound = Math.max((ButtonConstants.MINIMUM_HIT_AREA - ButtonConstants.SMALL_BUTTON_HEIGHT) / 2, 0);
rect = { top: bound, left: "t", right: "AnalyticEvents", bottom: bound };
const LARGE_BUTTON_HEIGHT2 = ButtonConstants.LARGE_BUTTON_HEIGHT;
const bound1 = Math.max((ButtonConstants.MINIMUM_HIT_AREA - ButtonConstants.MEDIUM_BUTTON_HEIGHT) / 2, 0);
rect1 = { top: bound1, left: "t", right: "AnalyticEvents", bottom: bound1 };
const bound2 = Math.max((ButtonConstants.MINIMUM_HIT_AREA - ButtonConstants.LARGE_BUTTON_HEIGHT) / 2, 0);
rect2 = { top: bound2, left: "t", right: "AnalyticEvents", bottom: bound2 };
function getTextPlatformLineHeight(arg0, arg1) {

}
BaseTextButton.Icon = function TextButtonIcon(variant) {
  let str = variant.variant;
  const source = variant.source;
  if (str === undefined) {
    str = "icon";
  }
  let flag = variant.disableColor;
  if (flag === undefined) {
    flag = true;
  }
  const context = react.useContext(redux);
  size = undefined;
  if (context != null) {
    size = context.size;
  }
  if (size == null) {
    size = ButtonConstants.DEFAULT_BUTTON_SIZE;
  }
  const tmp5 = closure_11();
  const obj = ButtonHooks;
  const obj2 = { source, disableColor: flag, style: obj.useIconSizeStyles(size) };
  const tmp7 = metroImportDefault(Icon, obj2);
  let tmp6Result = tmp7;
  const tmp6 = metroImportDefault;
  if ("entity" === str) {
    obj3 = { style: tmp5.entityWrapper, children: tmp7 };
    tmp6Result = tmp6(metroRequire, obj3);
  }
  return tmp6Result;
};
BaseTextButton.TextIcon = function TextButtonGlyph(glyph) {
  let items;
  let tmp5Result;
  glyph = glyph.glyph;
  const context = react.useContext(redux);
  _modDef38(null != context, "Button.TextIcon must be placed inside a Button");
  const obj = PlatformUtils;
  if (obj.isAndroid()) {
    const obj2 = { maxFontSizeMultiplier: 2, variant: "body-sm/normal", "aria-hidden": true, children: glyph };
    tmp5Result = tmp5(Text_Text.Text, obj2);
  } else {
    obj3 = { maxFontSizeMultiplier: context.maxFontSizeMultiplier, numberOfLines: 1, style: items, "aria-hidden": true, children: glyph };
    items = [context.style, undefined];
    tmp5Result = tmp5(hasOwnProperty, obj3);
  }
  return tmp5Result;
};
let size = size_mod;
let result = size.fileFinishedImporting("design/components/Button/native/BaseTextButton.native.tsx");

export { BaseTextButton };
