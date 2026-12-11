// Module ID: 13982
// Function ID: 13983
// Name: useGiftingPromotionState
// Dependencies: [19, 8346, 9629, 504, 10503, 10492, 13983, 10490, 8801, 13984, 2]
// Exports: useGiftingPromotionState

// Module 13982 (useGiftingPromotionState)
import maybeFetchUserProfileDefault from "maybeFetchUserProfile" /* 8801 */;
import react from "react" /* 19 */;
import CollectiblesCategoryStore from "CollectiblesCategoryStore" /* 8346 */;
import PromotionsStore from "PromotionsStore" /* 9629 */;
import size from "module_2" /* 2 */;

let set;

const result = size.fileFinishedImporting("modules/premium/gifting/hooks/useGiftingPromotionState.tsx");

export function useGiftingPromotionState(claimedRewardSkuIds) {
  let items6;
  claimedRewardSkuIds = claimedRewardSkuIds.claimedRewardSkuIds;
  const currentUserId = claimedRewardSkuIds.currentUserId;
  let stateFromStoresArray;
  let memo;
  let equippedCollectibleSkuIds;
  let obj = claimedRewardSkuIds(stateFromStoresArray[3]);
  let items = [equippedCollectibleSkuIds];
  stateFromStoresArray = obj.useStateFromStoresArray(items, () => equippedCollectibleSkuIds.getGiftPromotionRewardSkuIds());
  const items1 = [equippedCollectibleSkuIds];
  const obj2 = claimedRewardSkuIds(stateFromStoresArray[3]);
  const stateFromStores = obj2.useStateFromStores(items1, () => {
    const giftPromotion = equippedCollectibleSkuIds.getGiftPromotion();
    let endDate;
    if (giftPromotion != null) {
      endDate = giftPromotion.endDate;
    }
    return endDate;
  });
  const obj3 = claimedRewardSkuIds(stateFromStoresArray[4]);
  const isLimitedOfferExpired = obj3.useIsLimitedOfferExpired(stateFromStores);
  const GiftPromotionReminderExperiment = claimedRewardSkuIds(stateFromStoresArray[5]).GiftPromotionReminderExperiment;
  const enabled = GiftPromotionReminderExperiment.useConfig({ location: "GiftingPostPurchasePromoSection" }).enabled;
  const items2 = [stateFromStoresArray, claimedRewardSkuIds];
  const obj4 = claimedRewardSkuIds(stateFromStoresArray[4]);
  const tickingFormattedLimitedOfferTimeLeft = obj4.useTickingFormattedLimitedOfferTimeLeft(stateFromStores, enabled);
  memo = memo.useMemo(() => {
    const items = [...claimedRewardSkuIds];
    set = new Set(items);
    return from(set);
  }, items2);
  const obj5 = claimedRewardSkuIds(stateFromStoresArray[6]);
  const fetchCollectiblesProducts = obj5.useFetchCollectiblesProducts(memo);
  const obj6 = claimedRewardSkuIds(stateFromStoresArray[7]);
  const purchases = obj6.useFetchPurchases(true).purchases;
  const items3 = [currentUserId];
  const effect = memo.useEffect(() => {
    maybeFetchUserProfileDefault(currentUserId);
  }, items3);
  const obj7 = claimedRewardSkuIds(stateFromStoresArray[9]);
  equippedCollectibleSkuIds = obj7.useEquippedCollectibleSkuIds(currentUserId, undefined);
  const items4 = [purchases];
  const items5 = [memo];
  const obj8 = claimedRewardSkuIds(stateFromStoresArray[3]);
  const stateFromStoresArray1 = obj8.useStateFromStoresArray(items4, () => {
    let product;
    const mapped = memo.map((item) => product.getProduct(item));
    return mapped.filter((item) => null != item);
  }, items5);
  const obj9 = {
    rewards: memo.useMemo(() => {
      const mapped = stateFromStoresArray1.map((product) => {
        let tmp = null != purchases.get(product.skuId);
        let hasItem = tmp || claimedRewardSkuIds.includes(product.skuId);
        let hasItem1 = equippedCollectibleSkuIds.includes(product.skuId);
        if (!hasItem1) {
          let everyResult = product.items.length > 0;
          if (everyResult) {
            const items = product.items;
            everyResult = items.every((skuId) => closure_1_5.includes(skuId.skuId));
          }
          hasItem1 = everyResult;
        }
        const obj = { product, isUnlocked: hasItem, isPending: hasItem, isEquipped: tmp };
        if (hasItem) {
          hasItem = !tmp;
        }
        if (tmp) {
          tmp = hasItem1;
        }
        return obj;
      });
      return mapped.sort((isUnlocked, isUnlocked2) => {
        const NumberResult = Number(isUnlocked2.isUnlocked);
        return NumberResult - Number(isUnlocked.isUnlocked);
      });
    }, items6),
    earnedCount: memo.filter((item) => {
      const hasItem = claimedRewardSkuIds.includes(item) || null != purchases.get(item);
      return hasItem;
    }).length,
    totalCount: memo.length,
    isPromotionActive: null != stateFromStores && !isLimitedOfferExpired,
    timeRemaining: tickingFormattedLimitedOfferTimeLeft
  };
  items6 = [stateFromStoresArray1, claimedRewardSkuIds, purchases, equippedCollectibleSkuIds];
  return obj9;
}
