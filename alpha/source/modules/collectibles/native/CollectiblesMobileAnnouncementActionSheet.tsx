// Module ID: 20209
// Function ID: 20210
// Name: CollectiblesMobileAnnouncementActionSheet
// Dependencies: [19, 17, 1073, 7749, 5176, 21, 5327, 575, 1502, 7091, 1636, 1661, 6051, 20210, 5855, 8449, 7789, 7748, 20211, 1114, 13941, 13929, 20212, 5869, 2]
// Exports: default

// Module 20209 (CollectiblesMobileAnnouncementActionSheet)
import nativeDefault from "native" /* 575 */;
import CollectiblesShopConstants from "CollectiblesShopConstants" /* 1073 */;
import useWindowDimensionsDefault from "useWindowDimensions" /* 1502 */;
import useSafeAreaInsetsDefault from "useSafeAreaInsets" /* 1636 */;
import _mod1661 from "module_1661" /* 1661 */;
import DismissibleContentConstants from "DismissibleContentConstants" /* 5176 */;
import Text_Text from "Text/Text" /* 5855 */;
import FastImageDefault from "FastImage" /* 6051 */;
import BottomSheetModal from "BottomSheetModal" /* 7091 */;
import ActionSheetConstants from "ActionSheetConstants" /* 7749 */;
import AnalyticsLocationDefault from "AnalyticsLocation" /* 7789 */;
import CollectiblesActionCreators from "CollectiblesActionCreators" /* 8449 */;
import _modDef20210 from "module_20210" /* 20210 */;
import _modDef20211 from "module_20211" /* 20211 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5327 */;
import size from "module_2" /* 2 */;

let dependencyMap, importDefault, obj1;

let StyleSheet;
let c9;
let closure_4;
let metroImportAll;
let obj2;
let obj3;
let obj4;
let obj5;
let obj6;
function CatEarsBackdrop() {
  let items2;
  let items3;
  let obj4;
  let obj5;
  let obj6;
  let tmp10;
  let tmp2Result;
  let tmp7;
  let tmp8;
  let tmp9;
  const tmp = closure_10();
  const width = useWindowDimensionsDefault().width;
  let obj = BottomSheetModal;
  const animatedPosition = obj.useBottomSheet().animatedPosition;
  const top = useSafeAreaInsetsDefault().top;
  const bound = Math.min(width, ACTION_SHEET_MAX_WIDTH);
  const result = (width - bound) / 2;
  const result1 = bound / 1200;
  const obj2 = _mod1661;
  let items = [closure_11, animatedPosition, top, 60];
  let c0;
  let c1;
  let c2;
  [tmp7, tmp8, tmp9, tmp10] = items;
  class CollectiblesMobileAnnouncementActionSheetTsx1 {
    constructor() {
      obj = { transform: null };
      obj1 = { translateY: closure_0.get() + closure_1 - closure_2 };
      items = [];
      items[0] = obj1;
      obj.transform = items;
      return obj;
    }
  }
  const items1 = [tmp8, tmp9, tmp10];
  CollectiblesMobileAnnouncementActionSheetTsx1.__closure = items1;
  CollectiblesMobileAnnouncementActionSheetTsx1.__workletHash = 11096597775309;
  CollectiblesMobileAnnouncementActionSheetTsx1.__initData = tmp7;
  const result2 = 56 * result1;
  const animatedStyle = obj2.useAnimatedStyle(CollectiblesMobileAnnouncementActionSheetTsx1);
  const obj3 = { style: items2, children: metroImportAll(React3, obj4) };
  items2 = [tmp.mascotContainer, { left: result, right: result }, animatedStyle];
  obj4 = { style: items3, children: metroImportAll(tmp2Result, obj5) };
  items3 = [tmp.mascotLayer, ];
  const rect = { top: -138 * result1, left: -result2, right: -result2 };
  items3[1] = rect;
  const View = tmp2(1661).View;
  obj5 = { source: obj6, style: tmp.mascotImage, accessibilityElementsHidden: true, importantForAccessibility: "no-hide-descendants" };
  obj6 = { uri: _modDef20210 };
  tmp2Result = FastImageDefault;
  return metroImportAll(View, obj3);
}
function FeatureRow(arg0) {
  let icon;
  let items;
  let text;
  ({ icon, text } = arg0);
  const tmp = closure_10();
  const obj = { style: tmp.featureRow, children: items };
  items = [icon, ];
  const obj2 = { variant: "body-sm/medium", color: "text-subtle", style: tmp.featureText, children: text };
  items[1] = metroImportAll(Text_Text.Text, obj2);
  return React4(React3, obj);
}
({ StyleSheet, View: closure_4 } = react_native);
let closure_5 = CollectiblesShopConstants.CollectiblesMobileShopScreen;
const ACTION_SHEET_MAX_WIDTH = ActionSheetConstants.ACTION_SHEET_MAX_WIDTH;
const ContentDismissActionType = DismissibleContentConstants.ContentDismissActionType;
({ jsx: metroImportAll, jsxs: c9 } = Fragment);
let createStyles = createStyles_mod;
let obj = { mascotContainer: obj2, mascotLayer: obj3, mascotImage: { width: "100%", aspectRatio: 1.8324022346368716 }, framePreviewImage: { width: "100%", aspectRatio: 3.25, resizeMode: "contain" }, container: obj4, headerText: { textAlign: "center" }, featureRow: obj5, featureText: { flex: 1 }, featureRows: obj6 };
obj2 = { pointerEvents: "none" };
createStyles = createStyles.createStyles;
const merged = Object.assign(StyleSheet.absoluteFillObject);
obj3 = {};
const merged1 = Object.assign(StyleSheet.absoluteFillObject);
obj4 = { padding: nativeDefault.space.PX_16, paddingTop: nativeDefault.space.PX_24, gap: nativeDefault.space.PX_16 };
obj5 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_16 };
obj6 = { gap: nativeDefault.space.PX_32 };
let closure_10 = createStyles(obj);
let closure_11 = { code: "(function CollectiblesMobileAnnouncementActionSheetTsx1(){let[animatedPosition,safeAreaTop,MASCOT_SAFE_AREA_NUDGE]=this.__closure;return{transform:[{translateY:animatedPosition.get()+safeAreaTop-MASCOT_SAFE_AREA_NUDGE}]};})" };
let result = size.fileFinishedImporting("modules/collectibles/native/CollectiblesMobileAnnouncementActionSheet.tsx");

export default function CollectiblesMobileAnnouncementActionSheet(markAsDismissed) {
  let closure_1;
  let closure_2;
  let constants;
  let constants2;
  let intl;
  let intl2;
  let intl3;
  let intl4;
  let intl5;
  let items3;
  let items4;
  let obj2;
  let obj4;
  markAsDismissed = markAsDismissed.markAsDismissed;
  const tmp = closure_10();
  importDefault = react.useRef(false);
  dependencyMap = react.useRef(markAsDismissed);
  const items = [markAsDismissed];
  const effect = react.useEffect(() => {
    closure_2.current = markAsDismissed;
  }, items);
  const effect1 = react.useEffect(() => {
    let ref;
    let ref2;
    return () => {
      if (!ref.current) {
        ref2.current(constants2.AUTO_DISMISS);
      }
    };
  }, []);
  const items1 = [markAsDismissed];
  const items2 = [markAsDismissed];
  const callback = react.useCallback(() => {
    closure_1.current = true;
    markAsDismissed(ContentDismissActionType.PRIMARY);
    const obj = CollectiblesActionCreators;
    const obj2 = { screen: constants.FEATURED_PAGE, analyticsLocations: [], analyticsSource: AnalyticsLocationDefault.ACTION_SHEET };
    const result = obj.openCollectiblesShopMobile(obj2);
  }, items1);
  const callback1 = react.useCallback(() => {
    closure_1.current = true;
    markAsDismissed(ContentDismissActionType.USER_DISMISS);
  }, items2);
  const memo = react.useMemo(() => closure_1_8(CatEarsBackdrop, {}), []);
  let obj = { onDismiss: callback1, backdropChildren: memo, children: closure_9(closure_4, obj2) };
  obj2 = { style: tmp.container, children: items3 };
  const BottomSheet = markAsDismissed(7748).BottomSheet;
  const obj3 = { source: obj4, style: tmp.framePreviewImage, accessibilityElementsHidden: true, importantForAccessibility: "no-hide-descendants" };
  obj4 = { uri: _modDef20211 };
  const tmp7 = FastImageDefault;
  items3 = [closure_8(tmp7, obj3), , , ];
  const obj5 = { variant: "heading-xl/semibold", color: "text-strong", accessibilityRole: "header", style: tmp.headerText, children: intl.string(markAsDismissed(1114).t.vRCvqo) };
  const Text = markAsDismissed(5855).Text;
  intl = markAsDismissed(1114).intl;
  items3[1] = closure_8(Text, obj5);
  const obj6 = { style: tmp.featureRows, children: items4 };
  const obj7 = { icon: closure_8(markAsDismissed(13941).PaintIllocon, { size: 32 }), text: intl2.string(markAsDismissed(1114).t["6ZWB0C"]) };
  intl2 = markAsDismissed(1114).intl;
  items4 = [closure_8(FeatureRow, obj7), , ];
  const obj8 = { icon: closure_8(markAsDismissed(13929).HeartIllocon, { size: 32 }), text: intl3.string(markAsDismissed(1114).t.MkVbBY) };
  intl3 = markAsDismissed(1114).intl;
  items4[1] = closure_8(FeatureRow, obj8);
  const obj9 = { icon: closure_8(markAsDismissed(20212).ShopIllocon, { size: 32 }), text: intl4.string(markAsDismissed(1114).t["/4bQuG"]) };
  intl4 = markAsDismissed(1114).intl;
  items4[2] = closure_8(FeatureRow, obj9);
  items3[2] = closure_9(closure_4, obj6);
  const obj10 = { size: "lg", text: intl5.string(markAsDismissed(1114).t.S9hXPI), onPress: callback };
  const Button = markAsDismissed(5869).Button;
  intl5 = markAsDismissed(1114).intl;
  items3[3] = closure_8(Button, obj10);
  return closure_8(BottomSheet, obj);
};
