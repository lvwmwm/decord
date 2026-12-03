// Module ID: 13722
// Function ID: 13723
// Name: PremiumGiftingPromotionSuccessActions
// Dependencies: [19, 17, 21, 5154, 575, 10251, 1504, 11597, 10249, 10201, 10282, 1112, 2967, 5686, 2]
// Exports: default

// Module 13722 (PremiumGiftingPromotionSuccessActions)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import ProductPurchaseSuccessActionCreatorsDefault from "ProductPurchaseSuccessActionCreators" /* 10201 */;
import PremiumGiftModal from "PremiumGiftModal" /* 10249 */;
import react_mod from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5154 */;
import size from "module_2" /* 2 */;

let navigation;

let hasOwnProperty;
let metroRequire;
let obj2;
let obj3;
let react = react_mod;
const View = react_native.View;
({ jsx: hasOwnProperty, jsxs: metroRequire } = Fragment);
let createStyles = createStyles_mod;
let obj = { container: obj2, promoDetails: obj3 };
obj2 = { flexDirection: "column", alignItems: "center", gap: nativeDefault.space.PX_16 };
createStyles = createStyles.createStyles;
obj3 = { alignSelf: "stretch", paddingVertical: nativeDefault.space.PX_12, paddingHorizontal: nativeDefault.space.PX_16, borderRadius: nativeDefault.radii.md, backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE };
let closure_7 = createStyles(obj);
const result = size.fileFinishedImporting("modules/premium/native/gifting/PremiumGiftingPromotionSuccessActions.tsx");

export default function PremiumGiftingPromotionSuccessActions(purchase) {
  let c3;
  let intl;
  let intl2;
  let items2;
  let name;
  let onClose;
  navigation = undefined;
  react = undefined;
  let onCancel;
  purchase = purchase.purchase;
  const tmp = closure_7();
  const tmp2 = onClose;
  let obj = onClose(navigation[5]);
  const nativeGiftContext = obj.useNativeGiftContext();
  onClose = nativeGiftContext.onClose;
  let prop = null;
  if (nativeGiftContext.canShowGiftingBadgePostPurchase) {
    prop = nativeGiftContext.prePurchaseGiftingBadgeProgress;
  }
  const tmp2Result = tmp2(navigation[6]);
  navigation = tmp2Result.useNavigation();
  const tmp2Result2 = tmp2(navigation[7]);
  const fetchCollectiblesProduct = tmp2Result2.useFetchCollectiblesProduct(purchase.skuId);
  const product = fetchCollectiblesProduct.product;
  react = product;
  let tmp13Result = null != product;
  const isFetching = fetchCollectiblesProduct.isFetching;
  if (tmp13Result) {
    tmp13Result = product.items.length > 0;
  }
  const items = [prop, navigation];
  onCancel = react.useCallback(() => {
    if (null != prop) {
      const obj = { currentProgress: tmp };
      navigation.navigate(PremiumGiftModal.PremiumGiftScreens.GIFTING_BADGE, obj);
    }
  }, items);
  const items1 = [product, onClose, onCancel, prop, navigation];
  let obj2 = { style: tmp.container, children: items2 };
  const callback1 = react.useCallback(() => {
    if (null != c3) {
      const obj3 = { product: tmp, onCancel };
      const obj2 = ProductPurchaseSuccessActionCreatorsDefault;
      obj2.open(obj3);
    } else if (null != prop) {
      const obj = { currentProgress: tmp2 };
      navigation.navigate(PremiumGiftModal.PremiumGiftScreens.GIFTING_BADGE, obj);
    } else {
      onClose();
    }
  }, items1);
  const tmp11 = closure_6;
  const tmp12 = onCancel;
  if (tmp13Result) {
    let obj3 = { style: tmp.promoDetails, product, title: intl.string(prop(tmp3[12]).XeLTZl), subtitle: name };
    const PremiumGiftPromotionCollectibleRewardDetails = tmp2(tmp3[10]).PremiumGiftPromotionCollectibleRewardDetails;
    intl = tmp2(tmp3[11]).intl;
    name = undefined;
    const tmp13 = closure_5;
    if (product != null) {
      name = product.name;
    }
    tmp13Result = tmp13(PremiumGiftPromotionCollectibleRewardDetails, obj3);
  }
  items2 = [tmp13Result, ];
  const obj4 = { grow: true, text: intl2.string(tmp2(navigation[11]).t.kMYVwv), loading: isFetching, onPress: callback1 };
  const Button = tmp2(tmp3[13]).Button;
  intl2 = tmp2(tmp3[11]).intl;
  items2[1] = closure_5(Button, obj4);
  return tmp11(tmp12, obj2);
};
