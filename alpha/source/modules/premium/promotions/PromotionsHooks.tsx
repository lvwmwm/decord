// Module ID: 9826
// Function ID: 9827
// Name: PromotionsHooks
// Dependencies: [19, 1392, 9827, 1394, 504, 9890, 2183, 9891, 2]
// Exports: useHasActiveBogoPromotion, useOutboundPromotions, useUnseenOutboundPromotions

// Module 9826 (PromotionsHooks)
import get_initialized from "get initialized" /* 504 */;
import PremiumConstants from "PremiumConstants" /* 1394 */;
import PromotionUtils from "PromotionUtils" /* 9890 */;
import PromotionsActionCreators from "PromotionsActionCreators" /* 9891 */;
import react from "react" /* 19 */;
import UserStore from "UserStore" /* 1392 */;
import PromotionsStore from "PromotionsStore" /* 9827 */;
import size from "module_2" /* 2 */;

const PromotionsActionCreatorsDefault = PromotionsActionCreators;
let dependencyMap, promotion, set;

function useEligibleActiveOutboundPromotions(arg0) {
  let obj = arg0;
  if (arg0 === undefined) {
    obj = {};
  }
  let flag = obj.includeClaimedPromotions;
  if (flag === undefined) {
    flag = false;
  }
  let stateFromStores;
  const items = [PromotionsStore];
  const obj2 = flag(stateFromStores[4]);
  const stateFromStoresArray = obj2.useStateFromStoresArray(items, () => PromotionsStore.outboundPromotions);
  let obj3 = flag(stateFromStores[4]);
  const items1 = [PromotionsStore];
  stateFromStores = obj3.useStateFromStores(items1, () => PromotionsStore.consumedInboundPromotionId);
  const items2 = [PromotionsStore];
  const obj4 = flag(stateFromStores[4]);
  const stateFromStores1 = obj4.useStateFromStores(items2, () => PromotionsStore.claimedOutboundPromotionCodes);
  const items3 = [stateFromStoresArray, stateFromStores, stateFromStores1, flag];
  return stateFromStores1.useMemo(function() {
    set = null;
    if (set) {
      let tmp2 = globalThis;
      const _Set = Set;
      const self = this;
      const self2 = this;
      set = new Set(stateFromStores1.map((promotion) => promotion.promotion.id));
    }
    return stateFromStoresArray.filter((id) => {
      let tmp = id.id !== stateFromStores;
      if (tmp) {
        const obj = PromotionUtils;
        let result1 = obj.shouldShowOutboundPromotionOnPlatform(id);
        const tmp2 = require;
        if (result1) {
          const tmp2Result = tmp2(9890);
          const result = tmp2Result.isDedicatedSurfacePromotion(id);
          flag = !result;
          if (flag) {
            flag = true;
            const obj3 = set;
            if (set != null) {
              const hasItem = obj3.has(id.id);
              flag = true;
            }
          }
          result1 = flag;
        }
        tmp = result1;
      }
      return tmp;
    });
  }, items3);
}
const PremiumTypes = PremiumConstants.PremiumTypes;
let result = size.fileFinishedImporting("modules/premium/promotions/PromotionsHooks.tsx");

export { useEligibleActiveOutboundPromotions };
export function useOutboundPromotions() {
  let _undefined;
  let obj = arg0;
  if (arg0 === undefined) {
    obj = {};
  }
  let flag = obj.retainSuccessfulCodes;
  if (flag === undefined) {
    flag = false;
  }
  dependencyMap = undefined;
  let stateFromStores2;
  let activeOutboundPromotions;
  let tmp = flag;
  let obj2 = flag(504);
  const items = [PromotionsStore];
  const stateFromStores = obj2.useStateFromStores(items, () => PromotionsStore.lastFetchedActivePromotions);
  let obj3 = flag(504);
  const items1 = [activeOutboundPromotions];
  const stateFromStores1 = obj3.useStateFromStores(items1, () => activeOutboundPromotions.getCurrentUser());
  let obj4 = stateFromStores(2183);
  const isPremiumExactlyResult = obj4.isPremiumExactly(stateFromStores1, PremiumTypes.TIER_2);
  const obj5 = stateFromStores(2183);
  const isPremiumResult = obj5.isPremium(stateFromStores1);
  let tmp8 = !isPremiumResult;
  if (isPremiumResult) {
    tmp8 = isPremiumExactlyResult;
  }
  dependencyMap = tmp8;
  const items2 = [tmp3];
  const items3 = [flag];
  const tmpResult = tmp(504);
  stateFromStores2 = tmpResult.useStateFromStores(items2, () => {
    let prop = null;
    if (flag) {
      prop = PromotionsStore.lastSuccessfulClaimedOutboundPromotionCodes;
    }
    if (prop == null) {
      prop = PromotionsStore.claimedOutboundPromotionCodes;
    }
    return prop;
  }, items3);
  const items4 = [tmp3];
  const tmpResult2 = tmp(504);
  let promotionsLoaded = tmpResult2.useStateFromStores(items4, () => PromotionsStore.claimedOutboundPromotionCodesLoaded);
  const items5 = [stateFromStores];
  const effect = stateFromStores2.useEffect(() => {
    if (null != stateFromStores) {
      const obj = PromotionsActionCreatorsDefault;
      const result = obj.markOutboundPromotionsSeen();
    }
  }, items5);
  const items6 = [stateFromStores, tmp8];
  const effect1 = stateFromStores2.useEffect(() => {
    const tmp = c2 && null == stateFromStores;
    if (tmp) {
      const obj = PromotionsActionCreatorsDefault;
      const activePromotions = obj.fetchActivePromotions();
    }
  }, items6);
  const effect2 = stateFromStores2.useEffect(() => {
    const obj = stateFromStores(_undefined[7]);
    const claimedOutboundPromotionCodes = obj.fetchClaimedOutboundPromotionCodes();
  }, []);
  const items7 = [stateFromStores2];
  const claimedOutboundPromotionCodeMap = stateFromStores2.useMemo(() => {
    const obj = PromotionUtils;
    return obj.getClaimedOutboundPromotionCodeMap(stateFromStores2);
  }, items7);
  activeOutboundPromotions = useEligibleActiveOutboundPromotions({ includeClaimedPromotions: true });
  const items8 = [activeOutboundPromotions, stateFromStores2];
  const claimedEndedOutboundPromotions = stateFromStores2.useMemo(() => {
    set = new Set(activeOutboundPromotions.map((id) => id.id));
    return stateFromStores2.filter((promotion) => {
      promotion = promotion.promotion;
      const hasItem = set.has(promotion.id);
      let result = !hasItem;
      if (result) {
        const obj2 = { promotionType: promotion.promotionType };
        const obj = flag(_undefined[5]);
        result = false === obj.isRecurringPromotion(obj2);
      }
      if (result) {
        const obj3 = flag(_undefined[5]);
        result = !obj3.isDedicatedSurfacePromotion(promotion);
      }
      if (result) {
        const obj4 = flag(_undefined[5]);
        result = obj4.shouldShowOutboundPromotionOnPlatform(promotion);
      }
      return result;
    });
  }, items8);
  if (promotionsLoaded) {
    let tmp17 = !tmp8;
    if (tmp8) {
      tmp17 = null != stateFromStores;
    }
    promotionsLoaded = tmp17;
  }
  return { promotionsLoaded, activeOutboundPromotions, claimedEndedOutboundPromotions, claimedOutboundPromotionCodeMap };
}
export function useUnseenOutboundPromotions() {
  let stateFromStores;
  let obj = stateFromStores(504);
  const items = [PromotionsStore];
  stateFromStores = obj.useStateFromStores(items, () => PromotionsStore.lastSeenOutboundPromotionStartDate);
  const tmp2 = useEligibleActiveOutboundPromotions();
  let closure_1 = tmp2;
  const items1 = [tmp2, stateFromStores];
  const memo = react.useMemo(() => {
    let found;
    if (null == stateFromStores) {
      found = closure_1;
    } else {
      found = closure_1.filter((startDate) => {
        const date = new Date(startDate.startDate);
        const date1 = new Date(stateFromStores);
        return date > date1;
      });
    }
    return found;
  }, items1);
  return memo.filter((item) => {
    const obj = stateFromStores(dependencyMap[5]);
    return obj.shouldShowOutboundPromotionOnPlatform(item);
  });
}
export function useHasActiveBogoPromotion() {
  const effect = react.useEffect(() => {
    const obj = PromotionsActionCreators;
    const result = obj.maybeFetchActivePromotions();
  }, []);
  let obj = get_initialized;
  const items = [PromotionsStore];
  return obj.useStateFromStores(items, () => PromotionsStore.hasActiveBogoRewardPromotion());
}
