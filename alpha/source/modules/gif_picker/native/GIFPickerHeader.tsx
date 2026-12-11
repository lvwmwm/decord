// Module ID: 11192
// Function ID: 11193
// Name: GIFPickerHeader
// Dependencies: [32, 19, 17, 1071, 21, 5242, 575, 11187, 6990, 1659, 5788, 6695, 8100, 7422, 1113, 7420, 11183, 6865, 11193, 5762, 2]

// Module 11192 (GIFPickerHeader)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import Constants from "Constants" /* 1071 */;
import intl6 from "intl" /* 1113 */;
import Text_Text from "Text/Text" /* 5762 */;
import timing_timing from "timing/timing" /* 5788 */;
import InputTypes from "InputTypes" /* 6990 */;
import GifProvider from "GifProvider" /* 11183 */;
import gif_picker_GIFPickerUtils from "gif_picker/GIFPickerUtils" /* 11187 */;
import _slicedToArray_mod from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5242 */;
import size from "module_2" /* 2 */;

let set;

let c9;
let metroImportAll;
let metroImportDefault;
let obj2;
let obj3;
let obj4;
let tmp2;
const timingPresets = tmp2(6695);
function FavoritesSearch(onQueryChange) {
  let IconButton;
  let accessibilityElementsHidden;
  let closure_3;
  let intl;
  let items6;
  let obj5;
  let obj8;
  let str;
  let str2;
  let str3;
  let str4;
  let tmp10;
  let tmp12;
  let tmp13;
  let tmp14;
  let tmp9;
  onQueryChange = onQueryChange.onQueryChange;
  accessibilityElementsHidden = undefined;
  _slicedToArray = undefined;
  let sharedValue;
  const columnWidth = onQueryChange.columnWidth;
  let obj = sharedValue;
  const tmp = closure_10();
  const ref = sharedValue.useRef(null);
  [accessibilityElementsHidden, _slicedToArray] = sharedValue.useState(false);
  const obj2 = onQueryChange(accessibilityElementsHidden[9]);
  sharedValue = obj2.useSharedValue(0);
  const items = [accessibilityElementsHidden, sharedValue];
  const effect = sharedValue.useEffect(() => {
    let num = 0;
    set = sharedValue.set;
    const withTiming = timing_timing.withTiming;
    timing_timing;
    if (first) {
      num = 1;
    }
    const result = set(withTiming(num, timingPresets.timingFast));
    if (first) {
      const current = ref.current;
      if (current != null) {
        current.focus();
      }
    }
  }, items);
  const items1 = [closure_11, sharedValue];
  let c0;
  [tmp9, tmp10] = items1;
  const obj3 = onQueryChange(accessibilityElementsHidden[9]);
  class GIFPickerHeaderTsx1 {
    constructor() {
      const obj = { opacity: 1 - _undefined.get() };
      return obj;
    }
  }
  const items2 = [tmp10];
  GIFPickerHeaderTsx1.__closure = items2;
  GIFPickerHeaderTsx1.__workletHash = 5713132018825;
  GIFPickerHeaderTsx1.__initData = tmp9;
  const animatedStyle = obj3.useAnimatedStyle(GIFPickerHeaderTsx1);
  const items3 = [closure_12, sharedValue, columnWidth];
  c0 = undefined;
  let c1;
  [tmp12, tmp13, tmp14] = items3;
  const tmp5Result = onQueryChange(accessibilityElementsHidden[9]);
  class GIFPickerHeaderTsx2 {
    constructor() {
      const obj = { width: _undefined.get() * c1, opacity: _undefined.get() };
      return obj;
    }
  }
  const items4 = [tmp13, tmp14];
  GIFPickerHeaderTsx2.__closure = items4;
  GIFPickerHeaderTsx2.__workletHash = 10695856898244;
  GIFPickerHeaderTsx2.__initData = tmp12;
  const animatedStyle1 = tmp5Result.useAnimatedStyle(GIFPickerHeaderTsx2);
  const callback = obj.useCallback(() => closure_3(true), []);
  const callback1 = obj.useCallback(() => {
    const current = ref.current;
    let text;
    if (current != null) {
      text = current.getText();
    }
    if ("" === text) {
      closure_3(false);
    }
  }, []);
  const obj4 = { style: animatedStyle, pointerEvents: str, accessibilityElementsHidden, importantForAccessibility: str2, children: closure_7(IconButton, obj5) };
  str = "auto";
  View = ref(tmp6[9]).View;
  const tmp18 = closure_9;
  const tmp19 = closure_8;
  if (accessibilityElementsHidden) {
    str = "none";
  }
  str2 = "auto";
  if (accessibilityElementsHidden) {
    str2 = "no-hide-descendants";
  }
  obj5 = { variant: "icon-only", size: "md", icon: ref(accessibilityElementsHidden[13]), accessibilityLabel: intl.string(onQueryChange(accessibilityElementsHidden[14]).t["+Kakw+"]), onPress: callback };
  IconButton = tmp5(tmp6[12]).IconButton;
  intl = tmp5(tmp6[14]).intl;
  const items5 = [closure_7(View, obj4), ];
  const obj6 = { style: items6, pointerEvents: str3, accessibilityElementsHidden: !accessibilityElementsHidden, importantForAccessibility: str4, children: closure_7(onQueryChange(accessibilityElementsHidden[15]).SearchBar, obj8) };
  items6 = [tmp.favoritesSearch, animatedStyle1];
  str3 = "none";
  const View2 = tmp21(tmp6[9]).View;
  if (accessibilityElementsHidden) {
    str3 = "auto";
  }
  str4 = "no-hide-descendants";
  if (accessibilityElementsHidden) {
    str4 = "auto";
  }
  const obj7 = { children: items5 };
  obj8 = {
    ref,
    size: "md",
    onChange: onQueryChange,
    onClear() {
      let tmpResult;
      if (onQueryChange != null) {
        tmpResult = tmp("");
      }
      return tmpResult;
    },
    onBlur: callback1
  };
  items5[1] = closure_7(View2, obj6);
  return tmp18(tmp19, obj7);
}
let _slicedToArray = _slicedToArray_mod;
let View = react_native.View;
const GIFPickerResultTypes = Constants.GIFPickerResultTypes;
({ jsx: metroImportDefault, Fragment: metroImportAll, jsxs: c9 } = Fragment);
let createStyles = createStyles_mod;
let obj = { container: obj2, headerContainer: obj3, header: obj4, favoritesSearch: { position: "absolute", top: 0, end: 0, overflow: "hidden" } };
obj2 = { paddingVertical: nativeDefault.space.PX_8 };
createStyles = createStyles.createStyles;
obj3 = { flexDirection: "row", justifyContent: "space-between", gap: gif_picker_GIFPickerUtils.GIF_PICKER_GUTTER_SPACING };
obj4 = { borderWidth: 1, borderColor: "transparent", paddingHorizontal: nativeDefault.space.PX_8, height: InputTypes.InputHeights.MD, flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8 };
let closure_10 = createStyles(obj);
let closure_11 = { code: "(function GIFPickerHeaderTsx1(){let[progress]=this.__closure;return{opacity:1-progress.get()};})" };
let closure_12 = { code: "(function GIFPickerHeaderTsx2(){let[progress,columnWidth]=this.__closure;return{width:progress.get()*columnWidth,opacity:progress.get()};})" };
const memoResult = react.memo(function GIFPickerHeader(arg0) {
  let UTypEu;
  let categoryType;
  let columnWidth;
  let formatToPlainString;
  let intl5;
  let items;
  let items1;
  let obj6;
  let onFavoritesQueryChange;
  let onQueryChange;
  let onQueryClear;
  let searchInputRef;
  let stringResult;
  let tmp12Result;
  ({ categoryType, onQueryClear } = arg0);
  ({ columnWidth, onQueryChange, onFavoritesQueryChange, searchInputRef } = arg0);
  const tmp = closure_10();
  const obj = GifProvider;
  const searchPlaceholder = obj.getSearchPlaceholder();
  if (categoryType === GIFPickerResultTypes.TRENDING_GIFS) {
    const intl3 = tmp2(1113).intl;
    stringResult = intl3.string(tmp2(1113).t.TsWCdW);
  } else if (categoryType === GIFPickerResultTypes.FAVORITES) {
    const intl2 = tmp2(1113).intl;
    stringResult = intl2.string(tmp2(1113).t.k8fFjp);
  } else {
    const intl = tmp2(1113).intl;
    stringResult = intl.string(tmp2(1113).t["5h0QOP"]);
  }
  const obj2 = { style: tmp.container, children: tmp12Result };
  if (categoryType === GIFPickerResultTypes.SEARCH) {
    const obj3 = { size: "md", onChange: onQueryChange, placeholder: searchPlaceholder, onClear: onQueryClear, ref: searchInputRef, round: true };
    tmp12Result = tmp7(tmp2(7420).SearchBar, obj3);
  } else {
    const obj4 = { style: tmp.headerContainer, children: items1 };
    const obj5 = { style: tmp.header, accessibilityRole: "button", onPress: onQueryClear, accessibilityLabel: "" + stringResult + ", " + formatToPlainString(UTypEu, obj6), children: items };
    const PressableOpacity = tmp2(6865).PressableOpacity;
    const intl4 = tmp2(1113).intl;
    formatToPlainString = intl4.formatToPlainString;
    obj6 = { destination: intl5.string(intl6.t.ffgJrs) };
    UTypEu = tmp2(1113).t.UTypEu;
    intl5 = tmp2(1113).intl;
    const _HermesInternal = HermesInternal;
    const obj7 = { color: nativeDefault.colors.INTERACTIVE_TEXT_ACTIVE, size: "sm" };
    const ChevronLargeLeftIcon = tmp2(11193).ChevronLargeLeftIcon;
    items = [metroImportDefault(ChevronLargeLeftIcon, obj7), ];
    const obj8 = { variant: "body-sm/semibold", color: "text-default", maxFontSizeMultiplier: 2, children: stringResult };
    items[1] = metroImportDefault(Text_Text.Text, obj8);
    items1 = [React4(PressableOpacity, obj5), ];
    let tmp7Result2 = categoryType === tmp5.FAVORITES;
    const tmp12 = React4;
    if (tmp7Result2) {
      const obj9 = { columnWidth, onQueryChange: onFavoritesQueryChange };
      tmp7Result2 = tmp7(FavoritesSearch, obj9);
    }
    items1[1] = tmp7Result2;
    tmp12Result = tmp12(tmp8, obj4);
  }
  return metroImportDefault(View, obj2);
});
let result = size.fileFinishedImporting("modules/gif_picker/native/GIFPickerHeader.tsx");

export default memoResult;
