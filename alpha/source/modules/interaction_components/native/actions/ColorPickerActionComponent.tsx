// Module ID: 12429
// Function ID: 12430
// Name: ColorPickerActionComponent
// Dependencies: [19, 17, 21, 575, 1659, 5204, 8631, 38, 2123, 1089, 1113, 5751, 2024, 12430, 5725, 8059, 6901, 6830, 2]

// Module 12429 (ColorPickerActionComponent)
import _modDef38 from "module_38" /* 38 */;
import nativeDefault from "native" /* 575 */;
import _mod1659 from "module_1659" /* 1659 */;
import KeyboardManagerUtils from "KeyboardManagerUtils" /* 2024 */;
import timing_timing from "timing/timing" /* 5751 */;
import showCustomColorPickerActionSheetDefault from "showCustomColorPickerActionSheet" /* 12430 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5204 */;
import size_mod from "module_2" /* 2 */;

let dependencyMap, set;

let Easing;
let Easing2;
let c3;
let closure_4;
let hasOwnProperty;
let items;
let metroRequire;
let obj4;
let obj5;
let obj6;
let obj7;
let size;
let size1;
let tmp3;
const _modDef1659 = tmp3(1659);
({ Pressable: c3, View: closure_4 } = react_native);
({ jsx: hasOwnProperty, jsxs: metroRequire } = Fragment);
const PX_24 = nativeDefault.space.PX_24;
let obj = { duration: 150, easing: Easing.inOut(_mod1659.Easing.ease) };
Easing = _mod1659.Easing;
let obj2 = { duration: 250, easing: Easing2.inOut(_mod1659.Easing.ease) };
Easing2 = _mod1659.Easing;
let createStyles = createStyles_mod;
let obj3 = { field: obj4, fieldError: obj5, swatch: size, emptySwatch: obj6, emptySwatchSlash: size1, trigger: obj7, value: { flex: 1 } };
obj4 = { flexDirection: "row", alignItems: "center", minHeight: nativeDefault.space.PX_40, paddingEnd: nativeDefault.space.PX_8, borderRadius: nativeDefault.radii.sm, borderWidth: 1, borderColor: nativeDefault.colors.INPUT_BORDER_DEFAULT, backgroundColor: nativeDefault.colors.INPUT_BACKGROUND_DEFAULT };
createStyles = createStyles.createStyles;
obj5 = { borderColor: nativeDefault.colors.INPUT_BORDER_ERROR_DEFAULT };
size = { width: PX_24, height: PX_24, borderRadius: nativeDefault.radii.xs, borderWidth: 1, borderColor: nativeDefault.colors.BORDER_SUBTLE };
obj6 = { borderWidth: 1.5, borderColor: nativeDefault.colors.ICON_MUTED, alignItems: "center", justifyContent: "center", overflow: "hidden" };
size1 = { width: 1.5, height: PX_24 * Math.SQRT2, backgroundColor: nativeDefault.colors.ICON_MUTED, transform: items };
items = [{ rotate: "45deg" }];
obj7 = { flex: 1, flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_10, alignSelf: "stretch", paddingStart: nativeDefault.space.PX_8 };
let closure_9 = createStyles(obj3);
let closure_10 = { code: "(function ColorPickerActionComponentTsx1(){let[opacity]=this.__closure;return{opacity:opacity.get()};})" };
const memoResult = react.memo(function ColorPickerActionComponent(type) {
  let emptySwatch;
  let formatToPlainStringResult1;
  let items4;
  let items5;
  let state;
  let tmp17;
  let tmp18;
  let tmp24Result;
  type = type.type;
  const required = type.required;
  const iter = closure_9();
  let tmp2 = dependencyMap;
  obj = type(8631);
  const componentStateContext = obj.useComponentStateContext();
  _modDef38(null != componentStateContext, "ColorPickerActionComponent must be rendered inside a ComponentStateContext");
  let tmp5;
  const useComponentState = componentStateContext.useComponentState;
  if (null != type.default) {
    obj2 = { type, value: type.default };
    tmp5 = obj2;
  }
  const componentState = useComponentState(type, tmp5);
  ({ state, executeStateUpdate: importDefault } = componentState);
  const tmpResult = type(8631);
  const tmp7 = null != tmpResult.useComponentError(type);
  const parents = componentStateContext.getParents(type);
  let first;
  if (parents != null) {
    first = parents[0];
  }
  let type1;
  if (first != null) {
    type1 = first.type;
  }
  let tmp11;
  if (type1 === type(2123).ComponentType.LABEL) {
    tmp11 = first;
  }
  let type2;
  if (state != null) {
    type2 = state.type;
  }
  let value = null;
  if (type2 === type) {
    value = state.value;
  }
  dependencyMap = value;
  let formatted = null;
  if (null != value) {
    const tmpResult4 = type(1089);
    const str = tmpResult4.int2hex(value);
    formatted = str.toUpperCase();
  }
  let stringResult = formatted;
  if (formatted == null) {
    const intl = tmp(1113).intl;
    stringResult = intl.string(tmp(1113).t["c+eVbX"]);
  }
  const tmpResult5 = type(1659);
  const sharedValue = tmpResult5.useSharedValue(1);
  const items = [closure_10, sharedValue];
  let c0;
  [tmp17, tmp18] = items;
  const tmpResult6 = type(1659);
  class ColorPickerActionComponentTsx1 {
    constructor() {
      obj = { opacity: _undefined.get() };
      return obj;
    }
  }
  const items1 = [tmp18];
  ColorPickerActionComponentTsx1.__closure = items1;
  ColorPickerActionComponentTsx1.__workletHash = 12602369515886;
  ColorPickerActionComponentTsx1.__initData = tmp17;
  const animatedStyle = tmpResult6.useAnimatedStyle(ColorPickerActionComponentTsx1);
  const items2 = [iter.field, , ];
  let fieldError = null;
  const View = _modDef1659.View;
  if (tmp7) {
    fieldError = iter.fieldError;
  }
  const obj3 = { style: items2, children: items5 };
  items2[1] = fieldError;
  items2[2] = animatedStyle;
  let formatToPlainStringResult;
  if (null != tmp11) {
    const intl2 = tmp(1113).intl;
    const obj4 = { label: tmp11.label, value: stringResult };
    formatToPlainStringResult = intl2.formatToPlainString(tmp(1113).t.IprHdI, obj4);
  }
  function handlePressIn() {
    set = sharedValue.set;
    obj = timing_timing;
    const result = set(obj.withTiming(0.2, obj));
  }
  function handlePressOut() {
    set = sharedValue.set;
    obj = timing_timing;
    const result = set(obj.withTiming(1, obj2));
  }
  function handlePress() {
    obj = KeyboardManagerUtils;
    const result = obj.dismissGlobalKeyboard();
    let num = dependencyMap;
    const tmp2 = showCustomColorPickerActionSheetDefault;
    if (dependencyMap == null) {
      num = 0;
    }
    obj2 = {
      color: num,
      actionButtonVariant: "primary",
      onSelect(value) {
        obj = { type, value };
        return closure_1_1(obj);
      },
      onDismiss() {

      }
    };
    tmp2(obj2);
  }
  const items3 = [iter.swatch, ];
  const obj5 = { accessibilityRole: "button", accessibilityLabel: formatToPlainStringResult, style: iter.trigger, onPress: handlePress, onPressIn: handlePressIn, onPressOut: handlePressOut, children: items4 };
  if (null != formatted) {
    emptySwatch = { backgroundColor: formatted };
    const obj6 = { backgroundColor: formatted };
  } else {
    emptySwatch = iter.emptySwatch;
  }
  const obj7 = { importantForAccessibility: "no-hide-descendants", accessibilityElementsHidden: true, style: items3, children: tmp24Result };
  items3[1] = emptySwatch;
  tmp24Result = null;
  if (null == formatted) {
    const obj8 = { style: iter.emptySwatchSlash };
    tmp24Result = tmp24(tmp25, obj8);
  }
  items4 = [closure_5(closure_4, obj7), ];
  let str2 = "text-subtle";
  const Text = tmp(5725).Text;
  if (null != formatted) {
    str2 = "text-default";
  }
  const obj9 = { variant: "body-md/normal", color: str2, style: iter.value, children: stringResult };
  items4[1] = closure_5(Text, obj9);
  items5 = [closure_6(sharedValue, obj5), , ];
  let tmp24Result2 = null;
  if (!required) {
    tmp24Result2 = null;
    if (null != formatted) {
      const obj10 = {
        size: "sm",
        variant: "tertiary",
        icon: closure_5(type(6901).XSmallIcon, { size: "sm" }),
        accessibilityLabel: formatToPlainStringResult1,
        onPress() {
              obj = { type, value: null };
              return importDefault(obj);
            }
      };
      const IconButton = tmp(8059).IconButton;
      if (null != tmp11) {
        const intl4 = tmp(1113).intl;
        const obj11 = { label: tmp11.label };
        formatToPlainStringResult1 = intl4.formatToPlainString(tmp(1113).t.xVq7HE, obj11);
      } else {
        const intl3 = tmp(1113).intl;
        formatToPlainStringResult1 = intl3.string(tmp(1113).t.VkKicb);
      }
      tmp24Result2 = tmp24(IconButton, obj10);
    }
  }
  items5[1] = tmp24Result2;
  const obj12 = { accessible: false, importantForAccessibility: "no-hide-descendants", accessibilityElementsHidden: true, onPress: handlePress, onPressIn: handlePressIn, onPressOut: handlePressOut, children: closure_5(type(6830).TableRowArrow, {}) };
  items5[2] = closure_5(sharedValue, obj12);
  return closure_6(View, obj3);
});
size = size_mod;
let result = size.fileFinishedImporting("modules/interaction_components/native/actions/ColorPickerActionComponent.tsx");

export default memoResult;
