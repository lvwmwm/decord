// Module ID: 18560
// Function ID: 18561
// Name: CollectiblesShopViewAllCategoryItemsHeader
// Dependencies: [19, 17, 21, 5396, 1509, 14497, 9280, 9291, 1114, 6119, 2]
// Exports: default

// Module 18560 (CollectiblesShopViewAllCategoryItemsHeader)
import react_native from "react-native" /* 17 */;
import intl3 from "intl" /* 1114 */;
import useNavigation from "useNavigation" /* 1509 */;
import FastImageDefault from "FastImage" /* 6119 */;
import HeaderShared from "HeaderShared" /* 9280 */;
import AssetRegistryDefault from "AssetRegistry" /* 9291 */;
import useYouBarSettingsSafeArea from "useYouBarSettingsSafeArea" /* 14497 */;
import react from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5396 */;
import size from "module_2" /* 2 */;

let closure_4;
let hasOwnProperty;
const View = react_native.View;
({ jsx: closure_4, jsxs: hasOwnProperty } = Fragment);
let closure_6 = createStyles.createStyles({ headerContainer: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", paddingBottom: 12, paddingLeft: 8 }, backButton: { flex: 1 }, logo: { flex: 2 }, logoImage: { height: 36 }, dummyRightButton: { flex: 1 } });
const result = size.fileFinishedImporting("modules/collectibles/native/CollectiblesShopViewAllCategoryItemsHeader.tsx");

export default function CollectiblesShopViewAllCategoryItemsHeader(arg0) {
  let HeaderIconButton;
  let buttonColor;
  let categoryName;
  let intl;
  let intl2;
  let items;
  let logoUrl;
  let obj4;
  let obj6;
  let obj8;
  let youBarSettingsCustomHeaderPaddingTop;
  ({ logoUrl, buttonColor, categoryName } = arg0);
  const obj = useNavigation;
  let closure_0 = obj.useStackNavigation();
  const tmp = closure_6();
  const obj3 = { style: obj4, children: items };
  obj4 = { paddingTop: youBarSettingsCustomHeaderPaddingTop };
  const obj2 = useYouBarSettingsSafeArea;
  youBarSettingsCustomHeaderPaddingTop = obj2.useYouBarSettingsCustomHeaderPaddingTop();
  const merged = Object.assign(tmp.headerContainer);
  const obj5 = { style: tmp.backButton, children: React3(HeaderIconButton, obj6) };
  obj6 = {
    source: AssetRegistryDefault,
    color: buttonColor,
    accessibilityLabel: intl.string(intl3.t["13/7kX"]),
    onPress() {
      navigation.goBack();
    }
  };
  HeaderIconButton = HeaderShared.HeaderIconButton;
  intl = intl3.intl;
  items = [React3(View, obj5), , ];
  const obj7 = { style: tmp.logo, accessible: true, accessibilityRole: "header", accessibilityLabel: intl2.formatToPlainString(intl3.t.FNtLb3, { category: categoryName }), children: React3(FastImageDefault, obj8) };
  intl2 = intl3.intl;
  obj8 = { resizeMode: "contain", style: tmp.logoImage, source: { uri: logoUrl }, accessibilityElementsHidden: true, importantForAccessibility: "no" };
  items[1] = React3(View, obj7);
  const obj9 = { style: tmp.dummyRightButton };
  items[2] = React3(View, obj9);
  return hasOwnProperty(View, obj3);
};
