// Module ID: 18204
// Function ID: 18205
// Name: CollectiblesShopSearch
// Dependencies: [19, 17, 21, 5310, 575, 1507, 1635, 18205, 8178, 1114, 6959, 18209, 2]
// Exports: default

// Module 18204 (CollectiblesShopSearch)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import intl2 from "intl" /* 1114 */;
import useNavigation from "useNavigation" /* 1507 */;
import useSafeAreaInsetsDefault from "useSafeAreaInsets" /* 1635 */;
import ArrowLargeLeftIcon from "ArrowLargeLeftIcon" /* 6959 */;
import IconButton2 from "IconButton" /* 8178 */;
import useCollectiblesShopSearchRequests from "useCollectiblesShopSearchRequests" /* 18205 */;
import CollectiblesShopSearchResultsDefault from "CollectiblesShopSearchResults" /* 18209 */;
import react from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5310 */;
import size from "module_2" /* 2 */;

let hasOwnProperty;
let metroRequire;
const View = react_native.View;
({ jsx: hasOwnProperty, jsxs: metroRequire } = Fragment);
let closure_7 = createStyles.createStyles((paddingTop) => {
  const obj = { container: { flex: 1 }, topRow: { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8, paddingTop, paddingBottom: nativeDefault.space.PX_8, paddingHorizontal: nativeDefault.space.PX_16 } };
  ({ flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8, paddingTop, paddingBottom: nativeDefault.space.PX_8, paddingHorizontal: nativeDefault.space.PX_16 });
  return obj;
});
const result = size.fileFinishedImporting("modules/collectibles/native/CollectiblesShopSearch.tsx");

export default function _default() {
  let IconButton;
  let intl;
  let items1;
  let obj5;
  const obj = useNavigation;
  const stackNavigation = obj.useStackNavigation();
  const tmp2 = closure_7(useSafeAreaInsetsDefault().top);
  const obj2 = useCollectiblesShopSearchRequests;
  const collectiblesShopSearchRequests = obj2.useCollectiblesShopSearchRequests();
  const items = [stackNavigation];
  const obj3 = { style: tmp2.container, children: items1 };
  const obj4 = { style: tmp2.topRow, children: hasOwnProperty(IconButton, obj5) };
  const callback = react.useCallback(() => {
    stackNavigation.goBack();
  }, items);
  obj5 = { variant: "tertiary", size: "md", accessibilityLabel: intl.string(intl2.t["13/7kX"]), icon: hasOwnProperty(ArrowLargeLeftIcon.ArrowLargeLeftIcon, { size: "md", color: "redesign-button-tertiary-text" }), onPress: callback };
  IconButton = IconButton2.IconButton;
  intl = intl2.intl;
  items1 = [hasOwnProperty(View, obj4), hasOwnProperty(CollectiblesShopSearchResultsDefault, {})];
  return metroRequire(View, obj3);
};
