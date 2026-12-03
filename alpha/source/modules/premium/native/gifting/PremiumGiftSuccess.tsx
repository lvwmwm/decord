// Module ID: 13703
// Function ID: 13704
// Name: PremiumGiftSuccess
// Dependencies: [19, 17, 9523, 5000, 21, 5154, 575, 1632, 10251, 38, 13704, 2177, 13706, 10279, 10268, 504, 4988, 4987, 13707, 13720, 13721, 13722, 2]
// Exports: default

// Module 13703 (PremiumGiftSuccess)
import react_native from "react-native" /* 17 */;
import _modDef38 from "module_38" /* 38 */;
import nativeDefault from "native" /* 575 */;
import useSafeAreaInsetsDefault from "useSafeAreaInsets" /* 1632 */;
import dismissible_content from "dismissible_content" /* 4987 */;
import DismissibleContentUtils from "DismissibleContentUtils" /* 4988 */;
import DismissibleContentConstants from "DismissibleContentConstants" /* 5000 */;
import react from "react" /* 19 */;
import PromotionsStore from "PromotionsStore" /* 9523 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5154 */;
import size from "module_2" /* 2 */;

let dependencyMap, giftPromotion, importDefault;

let c9;
let metroImportAll;
let metroImportDefault;
let tmp;
const useShouldShowGiftingPromotionDecoDefault = tmp(10279);
const useGiftingPromotionConfigDefault = tmp(13706);
const GiftingPostPurchaseStepDefault = tmp(13707);
const PremiumGiftPurchaseSuccessDefault = tmp(13720);
const PremiumGiftDMPurchaseSuccessDefault = tmp(13721);
const PremiumGiftingPromotionSuccessActionsDefault = tmp(13722);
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
  let obj4;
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
  let tmp = importDefault;
  const tmp3 = closure_10(useSafeAreaInsetsDefault().bottom);
  let obj = selectedGiftingPromotionReward(10251);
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
  const obj3 = { location: "PremiumGiftSuccess", isDMGift: null != recipientUserId, planId: obj4.getPlanIdForPremiumType(premiumType, planInterval), selectedRewardSkuIds: memo, prePurchaseGiftingBadgeProgress, quantity: 1, hasOrbsReward: someResult };
  const useGiftingPostPurchaseState = selectedGiftingPromotionReward(13704).useGiftingPostPurchaseState;
  selectedGiftingPromotionReward(13704);
  someResult = undefined;
  obj4 = selectedGiftingPromotionReward(2177);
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
  const giftingPostPurchaseState = useGiftingPostPurchaseState(obj3);
  const tmp11 = useGiftingPromotionConfigDefault();
  importDefault = tmp11;
  const tmp12 = useShouldShowGiftingPromotionDecoDefault();
  dependencyMap = tmp12;
  const tmp4Result = selectedGiftingPromotionReward(10268);
  const getOrFetchPurchase = tmp4Result.useGetOrFetchPurchase(selectedGiftingPromotionReward, false);
  let items1 = [PromotionsStore];
  const tmp4Result2 = selectedGiftingPromotionReward(504);
  stateFromStores = tmp4Result2.useStateFromStores(items1, () => {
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
  if (null != giftingPostPurchaseState) {
    const obj5 = { state: giftingPostPurchaseState };
    return closure_7(GiftingPostPurchaseStepDefault, obj5);
  } else {
    let tmp17;
    let tmp18;
    let tmp18Result;
    if (null == recipientUser) {
      const obj6 = { giftCodeRecord };
      tmp17 = closure_7(PremiumGiftPurchaseSuccessDefault, obj6);
      tmp18 = closure_7;
    } else {
      tmp17 = closure_7(PremiumGiftDMPurchaseSuccessDefault, {});
      tmp18 = closure_7;
    }
    if (null != getOrFetchPurchase) {
      const obj7 = { purchase: getOrFetchPurchase };
      tmp18Result = tmp18(PremiumGiftingPromotionSuccessActionsDefault, obj7);
    } else if (null == recipientUser) {
      const obj8 = { giftCodeRecord };
      tmp18Result = tmp18(tmp4(13720).PremiumGiftSuccessActions, obj8);
    } else {
      tmp18Result = tmp18(tmp4(13721).PremiumGiftDMSuccessActions, {});
    }
    const obj10 = { style: tmp3.bodyContainer, children: tmp17 };
    const obj9 = { children: items3 };
    items3 = [tmp18(View, obj10), ];
    const obj11 = { style: tmp3.actionContainer, children: tmp18Result };
    items3[1] = tmp18(View, obj11);
    return closure_9(closure_8, obj9);
  }
};
