// Module ID: 19328
// Function ID: 19329
// Name: ConjureNativeCollapsibleSection
// Dependencies: [19, 17, 21, 575, 5238, 5759, 12921, 7714, 9152, 2]
// Exports: ConjureNativeCollapsibleMeta, default

// Module 19328 (ConjureNativeCollapsibleSection)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import Text_Text from "Text/Text" /* 5759 */;
import react from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5238 */;
import size from "module_2" /* 2 */;

let closure_4;
let hasOwnProperty;
let metroRequire;
let obj2;
let obj3;
let obj4;
const View = react_native.View;
({ jsx: closure_4, jsxs: hasOwnProperty, Fragment: metroRequire } = Fragment);
const PX_12 = nativeDefault.space.PX_12;
const PX_8 = nativeDefault.space.PX_8;
let createStyles = createStyles_mod;
let obj = { root: { gap: PX_8 }, header: obj2, headerTrailing: obj3, headerToggle: obj4, headerToggleExpanded: { marginBottom: PX_12 - PX_8 } };
obj2 = { flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: nativeDefault.space.PX_8 };
createStyles = createStyles.createStyles;
obj3 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_4 };
obj4 = { minHeight: 44 - 2 * PX_12 };
let closure_8 = createStyles(obj);
const result = size.fileFinishedImporting("modules/conjure/shared/native/ConjureNativeCollapsibleSection.tsx");

export default function ConjureNativeCollapsibleSection(showHeader) {
  let ChevronSmallRightIcon;
  let items1;
  let items3;
  let meta;
  let obj6;
  let title;
  let tmp5;
  let flag = showHeader.showHeader;
  ({ title, meta } = showHeader);
  if (flag === undefined) {
    flag = true;
  }
  let flag2 = showHeader.superseded;
  if (flag2 === undefined) {
    flag2 = false;
  }
  let flag3 = showHeader.expanded;
  if (flag3 === undefined) {
    flag3 = true;
  }
  const onToggleExpanded = showHeader.onToggleExpanded;
  const children = showHeader.children;
  const tmp = closure_8();
  if (flag3) {
    ChevronSmallRightIcon = tmp2(12921).ChevronSmallDownIcon;
    tmp5 = tmp2;
  } else {
    ChevronSmallRightIcon = tmp2(7714).ChevronSmallRightIcon;
    tmp5 = tmp2;
  }
  if (flag2) {
    flag2 = null != onToggleExpanded;
  }
  const items = [React3(tmp5(5759).Text, { variant: "body-sm/medium", color: "text-subtle", children: title }), ];
  const obj = { style: tmp.headerTrailing, children: items1 };
  items1 = [meta, ];
  let tmp9Result = null;
  const tmp8 = metroRequire;
  if (flag2) {
    const obj2 = { size: "xs", color: nativeDefault.colors.ICON_MUTED };
    tmp9Result = tmp9(ChevronSmallRightIcon, obj2);
  }
  const obj3 = { children: items };
  items1[1] = tmp9Result;
  items[1] = hasOwnProperty(View, obj);
  const tmp7Result = hasOwnProperty(tmp8, obj3);
  let tmp14 = null;
  const obj4 = { style: tmp.root, children: items3 };
  if (flag) {
    let tmp9Result2;
    if (flag2) {
      const items2 = [, , ];
      ({ header: arr3[0], headerToggle: arr3[1] } = tmp);
      let headerToggleExpanded = flag3;
      const PressableScale = tmp5(9152).PressableScale;
      if (flag3) {
        headerToggleExpanded = tmp.headerToggleExpanded;
      }
      const obj5 = { scaleAmountInPx: 4, style: items2, hitSlop: PX_12, accessibilityState: obj6, onPress: onToggleExpanded, children: tmp7Result };
      items2[2] = headerToggleExpanded;
      obj6 = { expanded: flag3 };
      tmp9Result2 = tmp9(PressableScale, obj5);
    } else {
      const obj7 = { style: tmp.header, children: tmp7Result };
      tmp9Result2 = tmp9(tmp10, obj7);
    }
    tmp14 = tmp9Result2;
  }
  items3 = [tmp14, ];
  let tmp17 = null;
  if (flag3) {
    tmp17 = children;
  }
  items3[1] = tmp17;
  return hasOwnProperty(View, obj4);
};
export function ConjureNativeCollapsibleMeta(arg0) {
  let accessibilityLabel;
  let accessibilityLiveRegion;
  let children;
  ({ children, accessibilityLabel, accessibilityLiveRegion } = arg0);
  return React3(Text_Text.Text, { variant: "body-sm/medium", color: "text-muted", accessibilityLabel, accessibilityLiveRegion, children });
}
