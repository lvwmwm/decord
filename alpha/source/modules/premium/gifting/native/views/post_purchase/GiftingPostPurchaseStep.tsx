// Module ID: 13773
// Function ID: 13774
// Name: GiftingPostPurchaseStep
// Dependencies: [32, 19, 17, 1389, 21, 5218, 575, 6859, 1633, 1505, 10318, 7634, 7661, 504, 13774, 1113, 3006, 10315, 8013, 13776, 13780, 13782, 5750, 8606, 2]
// Exports: default

// Module 13773 (GiftingPostPurchaseStep)
import nativeDefault from "native" /* 575 */;
import intl2 from "intl" /* 1113 */;
import _modDef3006 from "module_3006" /* 3006 */;
import utils_openGiftModal from "utils/openGiftModal" /* 10315 */;
import _slicedToArray_mod from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import UserStore from "UserStore" /* 1389 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5218 */;
import size from "module_2" /* 2 */;

let currentUser, navigation;

let c9;
let hasOwnProperty;
let metroImportAll;
let metroRequire;
let _slicedToArray = _slicedToArray_mod;
({ ScrollView: hasOwnProperty, View: metroRequire } = react_native);
({ jsx: metroImportAll, jsxs: c9 } = Fragment);
let closure_10 = createStyles.createStyles((arg0, arg1) => {
  const obj = { container: { flex: 1, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOW }, content: { alignItems: "center", gap: nativeDefault.space.PX_30, paddingTop: arg0 + nativeDefault.space.PX_20, paddingHorizontal: nativeDefault.space.PX_16, paddingBottom: nativeDefault.space.PX_16 + arg1 }, sections: { alignSelf: "stretch", gap: nativeDefault.space.PX_12 }, footer: { paddingTop: nativeDefault.space.PX_16, paddingBottom: nativeDefault.space.PX_16 + arg1, paddingHorizontal: nativeDefault.space.PX_16 } };
  ({ flex: 1, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOW });
  ({ alignItems: "center", gap: nativeDefault.space.PX_30, paddingTop: arg0 + nativeDefault.space.PX_20, paddingHorizontal: nativeDefault.space.PX_16, paddingBottom: nativeDefault.space.PX_16 + arg1 });
  ({ alignSelf: "stretch", gap: nativeDefault.space.PX_12 });
  ({ paddingTop: nativeDefault.space.PX_16, paddingBottom: nativeDefault.space.PX_16 + arg1, paddingHorizontal: nativeDefault.space.PX_16 });
  return obj;
});
let closure_11 = { backgroundColor: "transparent", shadowColor: "transparent" };
const result = size.fileFinishedImporting("modules/premium/gifting/native/views/post_purchase/GiftingPostPurchaseStep.tsx");

export default function GiftingPostPurchaseStep(state) {
  let Button;
  let _undefined;
  let badgeProgress;
  let c3;
  let claimedRewardSkuIds;
  let headerStyle;
  let intl;
  let items3;
  let items4;
  let items5;
  let obj13;
  let obj6;
  let tmp10;
  let tmp23;
  let tmp25;
  ({ badgeProgress, claimedRewardSkuIds } = state.state);
  navigation = undefined;
  let onClose;
  let analyticsLocations;
  _slicedToArray = undefined;
  let tmp = navigation;
  let obj = navigation(analyticsLocations[7]);
  const headerHeight = obj.useHeaderHeight();
  const tmp5 = closure_10(headerHeight, onClose(analyticsLocations[8])().bottom);
  let obj2 = navigation(analyticsLocations[9]);
  navigation = obj2.useNavigation();
  const obj3 = navigation(analyticsLocations[10]);
  onClose = obj3.useNativeGiftContext().onClose;
  const tmp7 = onClose(analyticsLocations[11]);
  analyticsLocations = tmp7(onClose(analyticsLocations[12]).GIFTING_POST_PURCHASE_MODAL).analyticsLocations;
  const items = [UserStore];
  const obj4 = navigation(analyticsLocations[13]);
  const stateFromStores = obj4.useStateFromStores(items, () => {
    currentUser = currentUser.getCurrentUser();
    let id;
    if (currentUser != null) {
      id = currentUser.id;
    }
    return id;
  });
  [tmp10, c3] = react.useState(navigation(analyticsLocations[14]).GiftingPostPurchaseSectionKey.PROMO);
  const items1 = [navigation];
  _slicedToArray(react.useState(navigation(analyticsLocations[14]).GiftingPostPurchaseSectionKey.PROMO), 2);
  const layoutEffect = react.useLayoutEffect(() => {
    let intl;
    const setOptions = navigation.setOptions;
    const obj = { title: intl.formatToPlainString(_modDef3006.qDxWRO, { count: 1 }), headerTransparent: true, headerStyle };
    intl = intl2.intl;
    setOptions(obj);
  }, items1);
  const callback = react.useCallback((arg0) => {
    let closure_0 = arg0;
    let tmp = _undefined((arg0) => {
      let tmp = null;
      if (arg0 !== closure_0) {
        tmp = closure_0;
      }
      return tmp;
    });
  }, []);
  const items2 = [onClose, analyticsLocations];
  const callback1 = react.useCallback(() => {
    onClose();
    const obj = utils_openGiftModal;
    const obj2 = { analyticsLocations };
    obj.openGiftModal(obj2);
  }, items2);
  let tmp17Result4 = null != badgeProgress;
  let tmp17Result3 = claimedRewardSkuIds.length > 0 && null != stateFromStores;
  const obj5 = { value: analyticsLocations, children: closure_9(closure_6, obj6) };
  obj6 = { style: tmp5.container, children: items3 };
  const AnalyticsLocationProvider = tmp(tmp2[11]).AnalyticsLocationProvider;
  const obj7 = { color: "blue", backgroundColor: onClose(analyticsLocations[6]).colors.BACKGROUND_BASE_LOW };
  const ExpressiveGradient = tmp(tmp2[18]).ExpressiveGradient;
  items3 = [closure_8(ExpressiveGradient, obj7), , ];
  const obj8 = { contentContainerStyle: tmp5.content, children: items4 };
  items4 = [closure_8(tmp(analyticsLocations[19]).GiftBoxSpotIllustration, { height: 138, accessible: false }), ];
  let tmp17Result = null != badgeProgress;
  const obj9 = { style: tmp5.sections, children: items5 };
  const tmp20 = closure_5;
  if (tmp17Result) {
    const obj10 = { badgeProgress, isExpanded: tmp23, onToggle: callback, onSendGift: callback1 };
    tmp23 = null;
    const tmp4Result = onClose(analyticsLocations[20]);
    if (tmp17Result4 && tmp17Result3) {
      tmp23 = tmp10 === tmp(tmp2[14]).GiftingPostPurchaseSectionKey.BADGE;
    }
    tmp17Result = tmp17(tmp4Result, obj10);
  }
  items5 = [tmp17Result, ];
  if (tmp17Result3) {
    const obj11 = { claimedRewardSkuIds, currentUserId: stateFromStores, isExpanded: tmp25, onToggle: callback, onUnlock: callback1 };
    tmp25 = null;
    const tmp4Result2 = onClose(analyticsLocations[21]);
    if (tmp17Result4 && tmp17Result3) {
      tmp25 = tmp10 === tmp(tmp2[14]).GiftingPostPurchaseSectionKey.PROMO;
    }
    tmp17Result3 = tmp17(tmp4Result2, obj11);
  }
  items5[1] = tmp17Result3;
  items4[1] = closure_9(closure_6, obj9);
  items3[1] = closure_9(tmp20, obj8);
  if (tmp17Result4) {
    tmp17Result4 = !tmp16;
  }
  if (tmp17Result4) {
    const obj12 = { style: tmp5.footer, children: closure_8(Button, obj13) };
    obj13 = { variant: "primary", grow: true, icon: onClose(analyticsLocations[23]), text: intl.string(onClose(analyticsLocations[16]).pDCIPB), onPress: callback1 };
    Button = tmp(tmp2[22]).Button;
    intl = tmp(tmp2[15]).intl;
    tmp17Result4 = tmp17(tmp19, obj12);
  }
  items3[2] = tmp17Result4;
  return closure_8(AnalyticsLocationProvider, obj5);
};
