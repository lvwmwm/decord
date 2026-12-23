// Module ID: 15284
// Function ID: 15285
// Name: CollectiblesSelectionBottomSheet
// Dependencies: [19, 17, 21, 575, 5398, 1503, 5925, 8273, 13596, 1114, 7818, 2]
// Exports: CollectiblesSelectionBottomSheet

// Module 15284 (CollectiblesSelectionBottomSheet)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import intl2 from "intl" /* 1114 */;
import useWindowDimensionsDefault from "useWindowDimensions" /* 1503 */;
import Text_Text from "Text/Text" /* 5925 */;
import Sheet_BottomSheet from "Sheet/BottomSheet" /* 7818 */;
import IconButton2 from "IconButton" /* 8273 */;
import ShopIcon2 from "ShopIcon" /* 13596 */;
import react from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5398 */;
import size from "module_2" /* 2 */;

let closure_4;
let hasOwnProperty;
let obj2;
const View = react_native.View;
({ jsx: closure_4, jsxs: hasOwnProperty } = Fragment);
const PX_16 = nativeDefault.space.PX_16;
const sum = PX_16 + 24;
let obj = { title: obj2, shopButton: { position: "absolute", top: 0, bottom: 0, right: PX_16 - 8, justifyContent: "center" } };
obj2 = { paddingHorizontal: sum + 8, textAlign: "center" };
let closure_6 = createStyles.createStyles(obj);
let result = size.fileFinishedImporting("modules/user_settings/profiles/native/profile_editor_v2/CollectiblesSelectionBottomSheet.tsx");

export function CollectiblesSelectionBottomSheet(arg0) {
  let IconButton;
  let ShopIcon;
  let intl;
  let items;
  let obj4;
  let obj5;
  let onPressShop;
  let title;
  let tmp4;
  ({ title, onPressShop } = arg0);
  const merged = Object.assign(arg0, Object.assign({ title: 0, onPressShop: 0 }));
  const tmp2 = closure_6();
  const result = 0.6 * useWindowDimensionsDefault().height;
  const obj = { children: items };
  items = [, ];
  const obj2 = { variant: "heading-md/semibold", color: "mobile-text-heading-primary", lineClamp: 2, style: tmp2.title, children: title };
  items[0] = React3(Text_Text.Heading, obj2);
  const obj3 = { style: tmp2.shopButton, children: React3(IconButton, obj4) };
  obj4 = { variant: "icon-only", size: "sm", icon: React3(ShopIcon, obj5), accessibilityLabel: intl.string(intl2.t.fYfGgK), onPress: onPressShop };
  IconButton = IconButton2.IconButton;
  obj5 = { size: "md", color: nativeDefault.colors.ICON_DEFAULT };
  ShopIcon = ShopIcon2.ShopIcon;
  intl = intl2.intl;
  items[1] = React3(View, obj3);
  const obj6 = { header: tmp4, scrollable: true, startExpanded: false, startHeight: result, maxHeight: result, backdropOpacity: 0.02 };
  tmp4 = hasOwnProperty(View, obj);
  const BottomSheet = Sheet_BottomSheet.BottomSheet;
  const merged1 = Object.assign(merged);
  return React3(BottomSheet, obj6);
}
