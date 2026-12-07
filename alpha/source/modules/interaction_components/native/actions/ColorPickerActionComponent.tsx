// Module ID: 12383
// Function ID: 12384
// Name: ColorPickerActionComponent
// Dependencies: [19, 17, 21, 575, 5186, 8608, 38, 2122, 1089, 1113, 2023, 12384, 5708, 8039, 6884, 7662, 2]

// Module 12383 (ColorPickerActionComponent)
import _modDef38 from "module_38" /* 38 */;
import nativeDefault from "native" /* 575 */;
import KeyboardManagerUtils from "KeyboardManagerUtils" /* 2023 */;
import showCustomColorPickerActionSheetDefault from "showCustomColorPickerActionSheet" /* 12384 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5186 */;
import size_mod from "module_2" /* 2 */;

let dependencyMap;

let c3;
let closure_4;
let hasOwnProperty;
let items;
let metroRequire;
let obj2;
let obj3;
let obj4;
let obj5;
let size;
let size1;
({ Pressable: c3, View: closure_4 } = react_native);
({ jsx: hasOwnProperty, jsxs: metroRequire } = Fragment);
const PX_24 = nativeDefault.space.PX_24;
let createStyles = createStyles_mod;
let obj = { field: obj2, fieldError: obj3, swatch: size, emptySwatch: obj4, emptySwatchSlash: size1, trigger: obj5, value: { flex: 1 } };
obj2 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8, minHeight: nativeDefault.space.PX_48, paddingEnd: nativeDefault.space.PX_12, borderRadius: nativeDefault.radii.md, borderWidth: 1, borderColor: nativeDefault.colors.BORDER_NORMAL, backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE };
createStyles = createStyles.createStyles;
obj3 = { borderColor: nativeDefault.colors.BORDER_FEEDBACK_CRITICAL, backgroundColor: nativeDefault.colors.BACKGROUND_FEEDBACK_MOD_CRITICAL };
size = { width: PX_24, height: PX_24, borderRadius: nativeDefault.radii.xs, borderWidth: 1, borderColor: nativeDefault.colors.BORDER_SUBTLE };
obj4 = { borderWidth: 1.5, borderColor: nativeDefault.colors.ICON_MUTED, alignItems: "center", justifyContent: "center", overflow: "hidden" };
size1 = { width: 1.5, height: PX_24 * Math.SQRT2, backgroundColor: nativeDefault.colors.ICON_MUTED, transform: items };
items = [{ rotate: "45deg" }];
obj5 = { flex: 1, flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_10, alignSelf: "stretch", paddingStart: nativeDefault.space.PX_12 };
let closure_7 = createStyles(obj);
const memoResult = react.memo(function ColorPickerActionComponent(type) {
  let ChevronSmallRightIcon;
  let emptySwatch;
  let formatToPlainStringResult1;
  let items2;
  let items3;
  let obj13;
  let state;
  let tmp21Result;
  type = type.type;
  const required = type.required;
  const iter = closure_7();
  let tmp2 = dependencyMap;
  let obj = type(8608);
  const componentStateContext = obj.useComponentStateContext();
  _modDef38(null != componentStateContext, "ColorPickerActionComponent must be rendered inside a ComponentStateContext");
  let tmp5;
  const useComponentState = componentStateContext.useComponentState;
  if (null != type.default) {
    let obj2 = { type, value: type.default };
    tmp5 = obj2;
  }
  const componentState = useComponentState(type, tmp5);
  ({ state, executeStateUpdate: importDefault } = componentState);
  const tmpResult = type(8608);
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
  if (type1 === type(2122).ComponentType.LABEL) {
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
    const tmpResult2 = type(1089);
    const str = tmpResult2.int2hex(value);
    formatted = str.toUpperCase();
  }
  let stringResult = formatted;
  if (formatted == null) {
    const intl = tmp(1113).intl;
    stringResult = intl.string(tmp(1113).t["c+eVbX"]);
  }
  const items = [iter.field, ];
  let fieldError = null;
  if (tmp7) {
    fieldError = iter.fieldError;
  }
  const obj3 = { style: items, children: items3 };
  items[1] = fieldError;
  let formatToPlainStringResult;
  if (null != tmp11) {
    const intl2 = tmp(1113).intl;
    const obj4 = { label: tmp11.label, value: stringResult };
    formatToPlainStringResult = intl2.formatToPlainString(tmp(1113).t.IprHdI, obj4);
  }
  function handlePress() {
    let obj = KeyboardManagerUtils;
    const result = obj.dismissGlobalKeyboard();
    let num = dependencyMap;
    const tmp2 = showCustomColorPickerActionSheetDefault;
    if (dependencyMap == null) {
      num = 0;
    }
    const obj2 = {
      color: num,
      onSelect(value) {
        const obj = { type, value };
        return closure_1_1(obj);
      },
      onDismiss() {

      }
    };
    tmp2(obj2);
  }
  const items1 = [iter.swatch, ];
  const obj5 = { accessibilityRole: "button", accessibilityLabel: formatToPlainStringResult, style: iter.trigger, onPress: handlePress, children: items2 };
  if (null != formatted) {
    emptySwatch = { backgroundColor: formatted };
    const obj6 = { backgroundColor: formatted };
  } else {
    emptySwatch = iter.emptySwatch;
  }
  const obj7 = { importantForAccessibility: "no-hide-descendants", accessibilityElementsHidden: true, style: items1, children: tmp21Result };
  items1[1] = emptySwatch;
  tmp21Result = null;
  if (null == formatted) {
    const obj8 = { style: iter.emptySwatchSlash };
    tmp21Result = tmp21(tmp17, obj8);
  }
  items2 = [closure_5(closure_4, obj7), ];
  let str2 = "text-muted";
  const Text = tmp(5708).Text;
  if (null != formatted) {
    str2 = "text-default";
  }
  const obj9 = { variant: "body-md/normal", color: str2, style: iter.value, children: stringResult };
  items2[1] = closure_5(Text, obj9);
  items3 = [closure_6(closure_3, obj5), , ];
  let tmp21Result2 = null;
  if (!required) {
    tmp21Result2 = null;
    if (null != formatted) {
      const obj10 = {
        size: "sm",
        variant: "secondary",
        icon: closure_5(type(6884).XSmallIcon, { size: "sm" }),
        accessibilityLabel: formatToPlainStringResult1,
        onPress() {
              const obj = { type, value: null };
              return importDefault(obj);
            }
      };
      const IconButton = tmp(8039).IconButton;
      if (null != tmp11) {
        const intl4 = tmp(1113).intl;
        const obj11 = { label: tmp11.label };
        formatToPlainStringResult1 = intl4.formatToPlainString(tmp(1113).t.xVq7HE, obj11);
      } else {
        const intl3 = tmp(1113).intl;
        formatToPlainStringResult1 = intl3.string(tmp(1113).t.VkKicb);
      }
      tmp21Result2 = tmp21(IconButton, obj10);
    }
  }
  items3[1] = tmp21Result2;
  const obj12 = { accessible: false, importantForAccessibility: "no-hide-descendants", accessibilityElementsHidden: true, onPress: handlePress, children: closure_5(ChevronSmallRightIcon, obj13) };
  obj13 = { size: "sm", color: nativeDefault.colors.ICON_MUTED };
  ChevronSmallRightIcon = tmp(7662).ChevronSmallRightIcon;
  items3[2] = closure_5(closure_3, obj12);
  return closure_6(closure_4, obj3);
});
size = size_mod;
let result = size.fileFinishedImporting("modules/interaction_components/native/actions/ColorPickerActionComponent.tsx");

export default memoResult;
