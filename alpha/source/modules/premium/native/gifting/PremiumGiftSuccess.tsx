// Module ID: 13886
// Function ID: 13887
// Name: PremiumGiftSuccess
// Dependencies: [19, 17, 9567, 5035, 21, 5189, 575, 1633, 10415, 38, 13887, 13889, 10443, 10432, 504, 5022, 5021, 13890, 2179, 13904, 13905, 13906, 2]
// Exports: default

// Module 13886 (PremiumGiftSuccess)
import react_native from "react-native" /* 17 */;
import _modDef38 from "module_38" /* 38 */;
import nativeDefault from "native" /* 575 */;
import useSafeAreaInsetsDefault from "useSafeAreaInsets" /* 1633 */;
import dismissible_content from "dismissible_content" /* 5021 */;
import DismissibleContentUtils from "DismissibleContentUtils" /* 5022 */;
import DismissibleContentConstants from "DismissibleContentConstants" /* 5035 */;
import react from "react" /* 19 */;
import PromotionsStore from "PromotionsStore" /* 9567 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5189 */;
import size from "module_2" /* 2 */;

let dependencyMap, giftPromotion, importDefault;

let c9;
let metroImportAll;
let metroImportDefault;
let tmp;
const useShouldShowGiftingPromotionDecoDefault = tmp(10443);
const useGiftingPromotionConfigDefault = tmp(13889);
const GiftingPostPurchaseStepDefault = tmp(13890);
const PremiumGiftPurchaseSuccessDefault = tmp(13904);
const PremiumGiftDMPurchaseSuccessDefault = tmp(13905);
const PremiumGiftingPromotionSuccessActionsDefault = tmp(13906);
const View = react_native.View;
const ContentDismissActionType = DismissibleContentConstants.ContentDismissActionType;
({ jsx: metroImportDefault, Fragment: metroImportAll, jsxs: c9 } = Fragment);
let closure_10 = createStyles.createStyles((arg0) => {
  let obj3;
  const obj = { bodyContainer: { backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOW, paddingHorizontal: nativeDefault.space.PX_16, flex: 1, alignContent: "center", justifyContent: "center", flexGrow: 1 }, actionContainer: obj3 };
  ({ backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOW, paddingHorizontal: nativeDefault.space.PX_16, flex: 1, alignContent: "center", justifyContent: "center", flexGrow: 1 });
  obj3 = { backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOW, paddingTop: nativeDefault.space.PX_16, paddingBottom: arg0 + nativeDefault.space.PX_16, paddingHorizontal: nativeDefault.space.PX_16, gap: nativeDefault.space.PX_8 };
  const merged = Object.assign(nativeDefault.shadows.SHADOW_TOP_LOW);
  return obj;
});
let result = size.fileFinishedImporting("modules/premium/native/gifting/PremiumGiftSuccess.tsx");

export default function PremiumGiftSuccess() {
  let closure_2;
  let giftCodeRecord;
  let items3;
  let order;
  let planInterval;
  let prePurchaseGiftingBadgeProgress;
  let premiumType;
  let recipientUser;
  let recipientUserId;
  let reminderNotice;
  let selectedGiftingPromotionReward;
  let someResult;
  let stateFromStores;
  let tmp4Result4;
  let tmp = importDefault;
  const tmp3 = closure_10(useSafeAreaInsetsDefault().bottom);
  let obj = selectedGiftingPromotionReward(10415);
  const nativeGiftContext = obj.useNativeGiftContext();
  ({ recipientUser, giftCodeRecord, selectedGiftingPromotionReward } = nativeGiftContext);
  ({ order, recipientUserId, premiumType, planInterval, prePurchaseGiftingBadgeProgress } = nativeGiftContext);
  _modDef38(null != giftCodeRecord, "Gift code record cannot be null on success screen");
  let obj2 = stateFromStores;
  let items = [selectedGiftingPromotionReward];
  const memo = stateFromStores.useMemo(() => {
    let items1;
    if (null != selectedGiftingPromotionReward) {
      const items = [tmp];
      items1 = items;
    } else {
      items1 = [];
    }
    return items1;
  }, items);
  const obj3 = { location: "PremiumGiftSuccess", isDMGift: null != recipientUserId, hasOrbsReward: someResult };
  someResult = undefined;
  const useIsEligibleForGiftingPostPurchaseStep = selectedGiftingPromotionReward(13887).useIsEligibleForGiftingPostPurchaseStep;
  selectedGiftingPromotionReward(13887);
  if (order != null) {
    const billing_facet = order.billing_facet;
    if (billing_facet != null) {
      const invoice_preview = billing_facet.invoice_preview;
      if (invoice_preview != null) {
        const line_items = invoice_preview.line_items;
        someResult = line_items.some((orbs_reward) => null != orbs_reward.orbs_reward && orbs_reward.orbs_reward > 0);
      }
    }
  }
  const isEligibleForGiftingPostPurchaseStep = useIsEligibleForGiftingPostPurchaseStep(obj3);
  const tmp11 = useGiftingPromotionConfigDefault();
  importDefault = tmp11;
  const tmp12 = useShouldShowGiftingPromotionDecoDefault();
  dependencyMap = tmp12;
  const tmp4Result = selectedGiftingPromotionReward(10432);
  const getOrFetchPurchase = tmp4Result.useGetOrFetchPurchase(selectedGiftingPromotionReward, false);
  let items1 = [PromotionsStore];
  const tmp4Result3 = selectedGiftingPromotionReward(504);
  stateFromStores = tmp4Result3.useStateFromStores(items1, () => {
    giftPromotion = giftPromotion.getGiftPromotion();
    let id;
    if (giftPromotion != null) {
      id = giftPromotion.id;
    }
    return id;
  });
  const items2 = [tmp12, tmp11, stateFromStores];
  const effect = obj2.useEffect(() => {
    const tmp = null != reminderNotice && null != reminderNotice.reminderNotice && closure_2 && null != stateFromStores;
    if (tmp) {
      const obj2 = { dismissAction: ContentDismissActionType.INDIRECT_ACTION };
      const obj = DismissibleContentUtils;
      const result = obj.markSnowflakeBoundDismissibleContentAsDismissed(dismissible_content.DismissibleContent.GIFTING_PROMOTION_REMINDER, stateFromStores, obj2);
    }
  }, items2);
  if (isEligibleForGiftingPostPurchaseStep) {
    const obj4 = { planId: tmp4Result4.getPlanIdForPremiumType(premiumType, planInterval), selectedRewardSkuIds: memo, prePurchaseGiftingBadgeProgress, quantity: 1 };
    const tmpResult = GiftingPostPurchaseStepDefault;
    tmp4Result4 = selectedGiftingPromotionReward(2179);
    return closure_7(tmpResult, obj4);
  } else {
    let tmp18;
    let tmp17;
    let tmp17Result;
    if (null == recipientUser) {
      const obj5 = { giftCodeRecord };
      tmp18 = closure_7(PremiumGiftPurchaseSuccessDefault, obj5);
      tmp17 = closure_7;
    } else {
      tmp17 = closure_7;
      tmp18 = closure_7(PremiumGiftDMPurchaseSuccessDefault, {});
    }
    if (null != getOrFetchPurchase) {
      const obj6 = { purchase: getOrFetchPurchase };
      tmp17Result = tmp17(PremiumGiftingPromotionSuccessActionsDefault, obj6);
    } else if (null == recipientUser) {
      const obj7 = { giftCodeRecord };
      tmp17Result = tmp17(tmp4(13904).PremiumGiftSuccessActions, obj7);
    } else {
      tmp17Result = tmp17(tmp4(13905).PremiumGiftDMSuccessActions, {});
    }
    const obj8 = { children: items3 };
    const obj9 = { style: tmp3.bodyContainer, children: tmp18 };
    items3 = [tmp17(View, obj9), ];
    const obj10 = { style: tmp3.actionContainer, children: tmp17Result };
    items3[1] = tmp17(View, obj10);
    return closure_9(closure_8, obj8);
  }
};
