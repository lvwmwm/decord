// Module ID: 13924
// Function ID: 13925
// Name: GiftingPostPurchasePromoSection
// Dependencies: [19, 17, 21, 5204, 575, 10387, 12, 7596, 5725, 1113, 2979, 5739, 10459, 8317, 13925, 13916, 2]
// Exports: default

// Module 13924 (GiftingPostPurchasePromoSection)
import _modDef12 from "module_12" /* 12 */;
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import intl3 from "intl" /* 1113 */;
import _modDef2979 from "module_2979" /* 2979 */;
import CollectiblesUtils from "CollectiblesUtils" /* 8317 */;
import useHandleUseNow from "useHandleUseNow" /* 10387 */;
import PremiumGiftPromotionDetails from "PremiumGiftPromotionDetails" /* 10459 */;
import GiftingPostPurchaseSectionDefault from "GiftingPostPurchaseSection" /* 13916 */;
import react from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5204 */;
import size from "module_2" /* 2 */;

let importDefault;

let closure_4;
let hasOwnProperty;
let obj2;
let obj3;
let obj4;
let obj5;
function UnlockedRewardAction(isPending) {
  let intl;
  let intl2;
  let isEquipped;
  let items;
  let product;
  let tmp9Result;
  isPending = isPending.isPending;
  ({ product, isEquipped } = isPending);
  const tmp = closure_6();
  const obj = useHandleUseNow;
  const obj2 = { product, onSuccess: _modDef12.noop };
  const handleUseNow = obj.useHandleUseNow(obj2);
  let isApplying = handleUseNow.isApplying;
  if (isEquipped) {
    const obj3 = { style: tmp.equipped, children: items };
    const obj4 = { size: "refresh_sm", color: nativeDefault.colors.ICON_FEEDBACK_POSITIVE };
    const CheckmarkSmallIcon = tmp2(7596).CheckmarkSmallIcon;
    items = [React3(CheckmarkSmallIcon, obj4), ];
    const obj5 = { variant: "body-md/medium", color: "text-feedback-positive", children: intl2.string(_modDef2979.tWnL3X) };
    const Text = tmp2(5725).Text;
    intl2 = tmp2(1113).intl;
    items[1] = React3(Text, obj5);
    tmp9Result = hasOwnProperty(View, obj3);
  } else {
    tmp9Result = null;
    if (tmp7) {
      const obj6 = { variant: "primary", text: intl.string(intl3.t.MAS7uK), loading: isApplying, disabled: isPending, onPress: tmp6 };
      const Button = tmp2(5739).Button;
      intl = tmp2(1113).intl;
      const tmp9 = React3;
      if (!isApplying) {
        isApplying = isPending;
      }
      tmp9Result = tmp9(Button, obj6);
    }
  }
  return tmp9Result;
}
function GiftingPromoRewardRow(arg0) {
  let intl;
  let isEquipped;
  let isPending;
  let isUnlocked;
  let items;
  let obj3;
  let onUnlock;
  let product;
  let tmp4Result;
  ({ product, isUnlocked, onUnlock } = arg0);
  ({ isPending, isEquipped } = arg0);
  const tmp = closure_6();
  const obj = { style: tmp.reward, children: items };
  const obj2 = { style: tmp.rewardDetails, product, previewSize: 50, isLocked: !isUnlocked, title: product.name, titleVariant: "body-sm/semibold", subtitle: obj3.getCollectibleTypeLabel(product.type), subtitleColor: "text-muted" };
  const PremiumGiftPromotionCollectibleRewardDetails = PremiumGiftPromotionDetails.PremiumGiftPromotionCollectibleRewardDetails;
  obj3 = CollectiblesUtils;
  items = [React3(PremiumGiftPromotionCollectibleRewardDetails, obj2), ];
  const obj4 = { style: tmp.rewardAction, children: tmp4Result };
  const tmp2 = hasOwnProperty;
  if (isUnlocked) {
    const obj5 = { product, isPending, isEquipped };
    tmp4Result = tmp4(UnlockedRewardAction, obj5);
  } else {
    tmp4Result = null;
    if (null != onUnlock) {
      const obj6 = { variant: "secondary", text: intl.string(intl3.t.zA9d1J), onPress: onUnlock };
      const Button = tmp5(5739).Button;
      intl = tmp5(1113).intl;
      tmp4Result = tmp4(Button, obj6);
    }
  }
  items[1] = React3(View, obj4);
  return tmp2(View, obj);
}
const View = react_native.View;
({ jsx: closure_4, jsxs: hasOwnProperty } = Fragment);
let createStyles = createStyles_mod;
let obj = { rewards: obj2, reward: obj3, rewardDetails: { flex: 1, alignItems: "center" }, rewardAction: obj4, equipped: obj5 };
obj2 = { gap: nativeDefault.space.PX_8, padding: nativeDefault.space.PX_12 };
createStyles = createStyles.createStyles;
obj3 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_12 };
obj4 = { minWidth: nativeDefault.space.PX_96 };
obj5 = { flexDirection: "row", alignItems: "center", justifyContent: "flex-end", gap: nativeDefault.space.PX_4 };
let closure_6 = createStyles(obj);
const result = size.fileFinishedImporting("modules/premium/gifting/native/views/post_purchase/GiftingPostPurchasePromoSection.tsx");

export default function GiftingPostPurchasePromoSection(onUnlock) {
  let c1;
  let claimedRewardSkuIds;
  let currentUserId;
  let earnedCount;
  let intl;
  let isExpanded;
  let obj3;
  let onToggle;
  let rewards;
  let timeRemaining;
  let totalCount;
  onUnlock = onUnlock.onUnlock;
  importDefault = undefined;
  ({ claimedRewardSkuIds, currentUserId, isExpanded, onToggle } = onUnlock);
  let tmp = closure_6();
  let obj = onUnlock(13925);
  const giftingPromotionState = obj.useGiftingPromotionState({ claimedRewardSkuIds, currentUserId });
  ({ rewards, isPromotionActive: c1 } = giftingPromotionState);
  ({ earnedCount, totalCount, timeRemaining } = giftingPromotionState);
  const obj2 = { id: onUnlock(13916).GiftingPostPurchaseSectionKey.PROMO, isExpanded, onToggle, title: intl.formatToPlainString(_modDef2979.J8HTtz, { earnedCount, totalCount }), timeRemaining, children: closure_4(View, obj3) };
  let tmp3 = GiftingPostPurchaseSectionDefault;
  intl = onUnlock(1113).intl;
  obj3 = {
    style: tmp.rewards,
    children: rewards.map((isUnlocked) => {
      let tmp3;
      const product = isUnlocked.product;
      const obj = { product, isUnlocked: isUnlocked.isUnlocked, isPending: isUnlocked.isPending, isEquipped: isUnlocked.isEquipped, onUnlock: tmp3 };
      tmp3 = null;
      const tmp = React3;
      const tmp2 = GiftingPromoRewardRow;
      if (c1) {
        tmp3 = onUnlock;
      }
      return tmp(tmp2, obj, product.skuId);
    })
  };
  return closure_4(tmp3, obj2);
};
