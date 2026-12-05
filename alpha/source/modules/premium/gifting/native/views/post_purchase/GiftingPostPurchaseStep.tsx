// Module ID: 13836
// Function ID: 13837
// Name: GiftingPostPurchaseStep
// Dependencies: [32, 19, 17, 1389, 21, 5186, 575, 13837, 6834, 1633, 1505, 10369, 7609, 7636, 504, 13838, 1113, 2976, 10366, 7983, 13840, 13844, 13846, 5721, 8578, 2]
// Exports: default

// Module 13836 (GiftingPostPurchaseStep)
import nativeDefault from "native" /* 575 */;
import intl2 from "intl" /* 1113 */;
import _modDef2976 from "module_2976" /* 2976 */;
import utils_openGiftModal from "utils/openGiftModal" /* 10366 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import UserStore from "UserStore" /* 1389 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5186 */;
import size from "module_2" /* 2 */;

let currentUser, navigation;

let c9;
let hasOwnProperty;
let metroImportAll;
let metroRequire;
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

export default function GiftingPostPurchaseStep(quantity) {
  let Button;
  let analyticsLocations;
  let badgeProgress;
  let claimedRewardSkuIds;
  let headerStyle;
  let intl;
  let items3;
  let items4;
  let items5;
  let obj14;
  let obj7;
  let onClose;
  let tmp11;
  let tmp24;
  let tmp26;
  let tmp = navigation;
  let obj = navigation(analyticsLocations[7]);
  const giftingPostPurchaseState = obj.useGiftingPostPurchaseState(quantity);
  ({ badgeProgress, claimedRewardSkuIds } = giftingPostPurchaseState);
  let obj2 = navigation(analyticsLocations[8]);
  const headerHeight = obj2.useHeaderHeight();
  const tmp6 = closure_10(headerHeight, onClose(analyticsLocations[9])().bottom);
  const obj3 = navigation(analyticsLocations[10]);
  navigation = obj3.useNavigation();
  const obj4 = navigation(analyticsLocations[11]);
  onClose = obj4.useNativeGiftContext().onClose;
  const tmp8 = onClose(analyticsLocations[12]);
  analyticsLocations = tmp8(onClose(analyticsLocations[13]).GIFTING_POST_PURCHASE_MODAL).analyticsLocations;
  const items = [UserStore];
  const obj5 = navigation(analyticsLocations[14]);
  const stateFromStores = obj5.useStateFromStores(items, () => {
    currentUser = currentUser.getCurrentUser();
    let id;
    if (currentUser != null) {
      id = currentUser.id;
    }
    return id;
  });
  const tmp10 = _slicedToArray(react.useState(navigation(analyticsLocations[15]).GiftingPostPurchaseSectionKey.PROMO), 2);
  [tmp11, _slicedToArray] = tmp10;
  const items1 = [navigation];
  const layoutEffect = react.useLayoutEffect(() => {
    let intl;
    const setOptions = navigation.setOptions;
    const obj = { title: intl.formatToPlainString(_modDef2976.qDxWRO, { count: 1 }), headerTransparent: true, headerStyle };
    intl = intl2.intl;
    setOptions(obj);
  }, items1);
  const callback = react.useCallback((arg0) => {
    let closure_0 = arg0;
    let tmp = _slicedToArray((arg0) => {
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
  let tmp18Result4 = null != badgeProgress;
  let tmp18Result3 = claimedRewardSkuIds.length > 0 && null != stateFromStores;
  const obj6 = { value: analyticsLocations, children: closure_9(closure_6, obj7) };
  obj7 = { style: tmp6.container, children: items3 };
  const AnalyticsLocationProvider = tmp(tmp2[12]).AnalyticsLocationProvider;
  const obj8 = { color: "blue", backgroundColor: onClose(analyticsLocations[6]).colors.BACKGROUND_BASE_LOW };
  const ExpressiveGradient = tmp(tmp2[19]).ExpressiveGradient;
  items3 = [closure_8(ExpressiveGradient, obj8), , ];
  const obj9 = { contentContainerStyle: tmp6.content, children: items4 };
  items4 = [closure_8(tmp(analyticsLocations[20]).GiftBoxSpotIllustration, { height: 138, accessible: false }), ];
  let tmp18Result = null != badgeProgress;
  const obj10 = { style: tmp6.sections, children: items5 };
  const tmp21 = closure_5;
  if (tmp18Result) {
    const obj11 = { badgeProgress, isExpanded: tmp24, onToggle: callback, onSendGift: callback1 };
    tmp24 = null;
    const tmp5Result = onClose(analyticsLocations[21]);
    if (tmp18Result4 && tmp18Result3) {
      tmp24 = tmp11 === tmp(tmp2[15]).GiftingPostPurchaseSectionKey.BADGE;
    }
    tmp18Result = tmp18(tmp5Result, obj11);
  }
  items5 = [tmp18Result, ];
  if (tmp18Result3) {
    const obj12 = { claimedRewardSkuIds, currentUserId: stateFromStores, isExpanded: tmp26, onToggle: callback, onUnlock: callback1 };
    tmp26 = null;
    const tmp5Result2 = onClose(analyticsLocations[22]);
    if (tmp18Result4 && tmp18Result3) {
      tmp26 = tmp11 === tmp(tmp2[15]).GiftingPostPurchaseSectionKey.PROMO;
    }
    tmp18Result3 = tmp18(tmp5Result2, obj12);
  }
  items5[1] = tmp18Result3;
  items4[1] = closure_9(closure_6, obj10);
  items3[1] = closure_9(tmp21, obj9);
  if (tmp18Result4) {
    tmp18Result4 = !tmp17;
  }
  if (tmp18Result4) {
    const obj13 = { style: tmp6.footer, children: closure_8(Button, obj14) };
    obj14 = { variant: "primary", grow: true, icon: onClose(analyticsLocations[24]), text: intl.string(onClose(analyticsLocations[17]).pDCIPB), onPress: callback1 };
    Button = tmp(tmp2[23]).Button;
    intl = tmp(tmp2[16]).intl;
    tmp18Result4 = tmp18(tmp20, obj13);
  }
  items3[2] = tmp18Result4;
  return closure_8(AnalyticsLocationProvider, obj6);
};
