// Module ID: 9827
// Function ID: 9828
// Name: PromotionsStore
// Dependencies: [2199, 1234, 9828, 1392, 1393, 9829, 9877, 2170, 9878, 12, 504, 9830, 9831, 9888, 9889, 572, 2]

// Module 9827 (PromotionsStore)
import _modDef12 from "module_12" /* 12 */;
import get_initializedDefault from "get initialized" /* 504 */;
import DispatcherDefault from "Dispatcher" /* 572 */;
import MarketingSurfaceTypeUtils from "MarketingSurfaceTypeUtils" /* 9830 */;
import CampaignDevToolsUtils from "CampaignDevToolsUtils" /* 9878 */;
import selectActiveMarketingComponentDefault from "selectActiveMarketingComponent" /* 9888 */;
import filterActiveMarketingComponentsUnprioritizedDefault from "filterActiveMarketingComponentsUnprioritized" /* 9889 */;
import LocaleStore from "LocaleStore" /* 2199 */;
import UserSettingsProtoStore from "UserSettingsProtoStore" /* 1234 */;
import PromotionRecord from "PromotionRecord" /* 9828 */;
import UserStore from "UserStore" /* 1392 */;
import OverridePremiumTypeStore from "OverridePremiumTypeStore" /* 1393 */;
import MarketingComponentRecord from "MarketingComponentRecord" /* 9829 */;
import FunctionUtils from "FunctionUtils" /* 2170 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _null2, closure_22, hasBogoReward;

let tmp;
const MarketingSurfaceType = tmp(9831);
function createEmptyPromotionsByType() {
  return { [closure_1_0(closure_1_2[6]).PromotionTypes.THIRD_PARTY]: {}, [closure_1_0(closure_1_2[6]).PromotionTypes.BOGO]: {}, [closure_1_0(closure_1_2[6]).PromotionTypes.THIRD_PARTY_DIRECT_FULFILLMENT]: {}, [closure_1_0(closure_1_2[6]).PromotionTypes.MARKETING_MOMENT]: {}, [closure_1_0(closure_1_2[6]).PromotionTypes.THIRD_PARTY_INBOUND]: {}, [closure_1_0(closure_1_2[6]).PromotionTypes.THIRD_PARTY_OUTBOUND]: {}, [closure_1_0(closure_1_2[6]).PromotionTypes.GIFT_PROMOTION]: {}, [closure_1_0(closure_1_2[6]).PromotionTypes.THIRD_PARTY_OUTBOUND_RECURRING]: {} };
}
function syncCampaignOverrideComponents() {
  let tmp = null != c18;
  if (tmp) {
    const currentUser = UserStore.getCurrentUser();
    const items = [];
    let tmp5 = items;
    if (null != c18) {
      tmp5 = items;
      if (null != currentUser) {
        let premiumTypeOverride;
        const obj = OverridePremiumTypeStore;
        if (OverridePremiumTypeStore.hasPremiumTypeOverride(currentUser)) {
          premiumTypeOverride = obj.getPremiumTypeOverride();
        }
        tmp5 = closure_20(c18, currentUser, LocaleStore.locale, premiumTypeOverride);
      }
    }
    const obj2 = _modDef12;
    let flag = !obj2.isEqual(tmp5, closure_19);
    obj2.isEqual(tmp5, closure_19);
    if (flag) {
      closure_19 = tmp5;
      flag = true;
    }
    tmp = flag;
  }
  return tmp;
}
function getLatestActiveOutboundPromotionStartDate() {
  let startDate = null;
  const values = Object.values(closure_15[require("promotions/constants").PromotionTypes.THIRD_PARTY_OUTBOUND]);
  for (const item10019 of values) {
    let tmp3 = item10019;
    let tmp5 = null == startDate;
    if (!tmp5) {
      tmp5 = tmp3.startDate > startDate;
    }
    if (tmp5) {
      startDate = tmp3.startDate;
    }
    continue;
  }
  let toISOStringResult;
  if (startDate != null) {
    toISOStringResult = startDate.toISOString();
  }
  if (toISOStringResult == null) {
    toISOStringResult = null;
  }
  return toISOStringResult;
}
function initializeFromUserSettings() {
  const userContent = UserSettingsProtoStore.settings.userContent;
  let value;
  if (userContent != null) {
    if (userContent.lastDismissedOutboundPromotionStartDate != null) {
      value = iter.value;
    }
  }
  if (value == null) {
    value = null;
  }
  closure_16 = value;
}
let closure_9 = { hasFetchedConsumedInboundPromotionId: false, consumedInboundPromotionId: null, lastSeenOutboundPromotionStartDate: null };
let c11 = false;
let c12 = false;
let c13 = null;
let locale = null;
let closure_15 = createEmptyPromotionsByType();
let closure_16 = null;
let map = new Map();
let c18 = null;
let closure_19 = [];
let closure_20 = FunctionUtils.cachedFunction((components, arg1, arg2, arg3) => CampaignDevToolsUtils.resolveCampaignComponents(components.components, arg1, arg2, components.endDate, arg3));
const authStore5 = null;
let c23 = null;
let c24 = null;
let closure_25 = [];
let c26 = false;
let c27 = false;
const PersistedStore = get_initializedDefault.PersistedStore;
class PromotionsStore extends PersistedStore {
  initialize(arg0) {
    if (null != arg0) {
      closure_9 = arg0;
    }
    this.waitFor(UserSettingsProtoStore, UserStore, LocaleStore, OverridePremiumTypeStore);
    const items = [UserStore, LocaleStore, OverridePremiumTypeStore];
    this.syncWith(items, syncCampaignOverrideComponents);
    const items1 = [UserSettingsProtoStore];
    this.syncWith(items1, initializeFromUserSettings);
  }
  getPromotionByTypeAndId(MARKETING_MOMENT, promotionId) {
    let tmp2;
    if (closure_15[MARKETING_MOMENT] != null) {
      tmp2 = tmp[promotionId];
    }
    return tmp2;
  }
  getMarketingPromotionForEligibility(promotionId) {
    const self = this;
    let promotionByTypeAndId = null;
    if (this.campaignOverrideId !== promotionId) {
      promotionByTypeAndId = self.getPromotionByTypeAndId(require("promotions/constants").PromotionTypes.MARKETING_MOMENT, promotionId);
    }
    return promotionByTypeAndId;
  }
  getPromotionByTypeAndKey(arg0, arg1) {
    let closure_0 = arg1;
    const values = Object.values(closure_15[arg0]);
    return values.find((promotionKey) => promotionKey.promotionKey === closure_0);
  }
  getState() {
    return closure_9;
  }
  getMarketingComponentsBySurfaceAcrossPromotions(items) {
    const obj = MarketingSurfaceTypeUtils;
    if (obj.isMarketingSurfaceType(items)) {
      let found;
      const tmp3 = MarketingSurfaceType.MarketingSurfaceKindByType[items];
      let closure_0 = tmp3;
      if (null != c18) {
        found = closure_19.filter((properties) => properties.properties.properties.oneofKind === closure_0);
      } else {
        let oneofKind;
        if (closure_22 != null) {
          oneofKind = closure_22.properties.properties.oneofKind;
        }
        found = null;
        if (oneofKind === tmp3) {
          items = [closure_22];
          found = items;
        }
      }
      if (null == found) {
        let items1 = map.get(tmp3);
        if (items1 == null) {
          items1 = [];
        }
        found = items1;
      }
      return found;
    } else {
      return [];
    }
  }
  getMarketingComponentBySurface(GIFT_CUSTOMIZATION_BANNER) {
    let marketingComponentByKind = null;
    const obj = MarketingSurfaceTypeUtils;
    if (obj.isMarketingSurfaceType(GIFT_CUSTOMIZATION_BANNER)) {
      const self = this;
      marketingComponentByKind = this.getMarketingComponentByKind(MarketingSurfaceType.MarketingSurfaceKindByType[GIFT_CUSTOMIZATION_BANNER]);
    }
    return marketingComponentByKind;
  }
  getMarketingComponentByKind(arg0) {
    let found;
    let tmp7Result;
    let currentUser = arg0;
    if (null != c18) {
      found = closure_19.filter((properties) => properties.properties.properties.oneofKind === closure_0);
    } else {
      let oneofKind;
      if (closure_22 != null) {
        oneofKind = closure_22.properties.properties.oneofKind;
      }
      found = null;
      if (oneofKind === arg0) {
        const items = [closure_22];
        found = items;
      }
    }
    if (null != found) {
      let first = found[0];
      if (first == null) {
        first = null;
      }
      tmp7Result = first;
    } else {
      const tmp7 = selectActiveMarketingComponentDefault;
      currentUser = UserStore.getCurrentUser();
      const _Date = Date;
      const self = this;
      const self2 = this;
      const date = new Date();
      let items1 = map.get(arg0);
      if (items1 == null) {
        items1 = [];
      }
      tmp7Result = tmp7(items1, date, (isIncludedInRollout) => {
        const isIncludedInRolloutResult = null != closure_0 && isIncludedInRollout.isIncludedInRollout(tmp.id, date);
        return isIncludedInRolloutResult;
      });
    }
    return tmp7Result;
  }
  getActiveMarketingComponentsBySurfaceUnprioritized(items) {
    const tmp = require;
    const obj = MarketingSurfaceTypeUtils;
    if (obj.isMarketingSurfaceType(items)) {
      let found;
      const tmp3 = MarketingSurfaceType.MarketingSurfaceKindByType[items];
      let currentUser = tmp3;
      if (null != c18) {
        found = closure_19.filter((properties) => properties.properties.properties.oneofKind === closure_0);
      } else {
        let oneofKind;
        if (closure_22 != null) {
          oneofKind = closure_22.properties.properties.oneofKind;
        }
        found = null;
        if (oneofKind === tmp3) {
          items = [closure_22];
          found = items;
        }
      }
      if (found == null) {
        const tmp11 = filterActiveMarketingComponentsUnprioritizedDefault;
        currentUser = UserStore.getCurrentUser();
        const _Date = Date;
        const self = this;
        const self2 = this;
        const date = new Date();
        let items1 = map.get(tmp3);
        if (items1 == null) {
          items1 = [];
        }
        found = tmp11(items1, date, (isIncludedInRollout) => {
          const isIncludedInRolloutResult = null != closure_0 && isIncludedInRollout.isIncludedInRollout(tmp.id, date);
          return isIncludedInRolloutResult;
        });
      }
      return found;
    } else {
      return [];
    }
  }
  getPromotionsByPartner(arg0) {
    let values;
    let values2;
    let closure_0 = arg0;
    const obj = { oneTime: values.filter((partnerId) => partnerId.partnerId === closure_0), recurring: values2.filter((partnerId) => partnerId.partnerId === closure_0) };
    values = Object.values(closure_15[require("promotions/constants").PromotionTypes.THIRD_PARTY_OUTBOUND]);
    values2 = Object.values(closure_15[require("promotions/constants").PromotionTypes.THIRD_PARTY_OUTBOUND_RECURRING]);
    return obj;
  }
  getGiftPromotion() {
    const tmp = closure_15[require("promotions/constants").PromotionTypes.GIFT_PROMOTION];
    const keys = Object.keys(tmp);
    let tmp2 = null;
    if (0 !== keys.length) {
      tmp2 = tmp[keys[0]];
    }
    return tmp2;
  }
  getGiftPromotionRewardSkuIds() {
    const giftPromotion = this.getGiftPromotion();
    let rewardSkuIds;
    if (giftPromotion != null) {
      rewardSkuIds = giftPromotion.rewardSkuIds;
    }
    if (rewardSkuIds == null) {
      rewardSkuIds = [];
    }
    return rewardSkuIds;
  }
  getMarketingMomentPromotion() {
    const tmp = closure_15[require("promotions/constants").PromotionTypes.MARKETING_MOMENT];
    const keys = Object.keys(tmp);
    if (0 === keys.length) {
      return null;
    } else {
      const _Date = Date;
      const self = this;
      const self2 = this;
      const endDate = tmp2.endDate;
      let tmp5 = null;
      const date = new Date();
      if (endDate >= date) {
        tmp5 = tmp2;
      }
      return tmp5;
    }
  }
  getMarketingMomentRewardSkuIds() {
    const marketingMomentPromotion = this.getMarketingMomentPromotion();
    let rewardSkuIds;
    if (marketingMomentPromotion != null) {
      rewardSkuIds = marketingMomentPromotion.rewardSkuIds;
    }
    if (rewardSkuIds == null) {
      rewardSkuIds = [];
    }
    return rewardSkuIds;
  }
  getActiveBogoRewardPromotion() {
    const date = new Date();
    const values = Object.values(closure_15[require("promotions/constants").PromotionTypes.MARKETING_MOMENT]);
    let found = values.find((hasBogoReward) => {
      hasBogoReward = hasBogoReward.hasBogoReward && hasBogoReward.endDate >= date;
      return hasBogoReward;
    });
    if (found == null) {
      found = null;
    }
    return found;
  }
  hasActiveBogoRewardPromotion() {
    return null !== this.getActiveBogoRewardPromotion();
  }
}
const prototype = PromotionsStore.prototype;
Object.defineProperty(prototype, "outboundPromotions", {
  get: function outboundPromotions() {
    return Object.values(closure_15[require("promotions/constants").PromotionTypes.THIRD_PARTY_OUTBOUND]);
  },
  set: undefined
});
Object.defineProperty(prototype, "outboundRecurringPromotions", {
  get: function outboundRecurringPromotions() {
    return Object.values(closure_15[require("promotions/constants").PromotionTypes.THIRD_PARTY_OUTBOUND_RECURRING]);
  },
  set: undefined
});
Object.defineProperty(prototype, "lastSeenOutboundPromotionStartDate", {
  get: function lastSeenOutboundPromotionStartDate() {
    return closure_9.lastSeenOutboundPromotionStartDate;
  },
  set: undefined
});
Object.defineProperty(prototype, "lastDismissedOutboundPromotionStartDate", {
  get: function lastDismissedOutboundPromotionStartDate() {
    return closure_16;
  },
  set: undefined
});
Object.defineProperty(prototype, "lastFetchedActivePromotions", {
  get: function lastFetchedActivePromotions() {
    return c13;
  },
  set: undefined
});
Object.defineProperty(prototype, "lastFetchedActivePromotionsLocale", {
  get: function lastFetchedActivePromotionsLocale() {
    return locale;
  },
  set: undefined
});
Object.defineProperty(prototype, "isFetchingActivePromotions", {
  get: function isFetchingActivePromotions() {
    return c11;
  },
  set: undefined
});
Object.defineProperty(prototype, "lastActivePromotionsFetchFailed", {
  get: function lastActivePromotionsFetchFailed() {
    return c12;
  },
  set: undefined
});
Object.defineProperty(prototype, "hasFetchedConsumedInboundPromotionId", {
  get: function hasFetchedConsumedInboundPromotionId() {
    return closure_9.hasFetchedConsumedInboundPromotionId;
  },
  set: undefined
});
Object.defineProperty(prototype, "consumedInboundPromotionId", {
  get: function consumedInboundPromotionId() {
    return closure_9.consumedInboundPromotionId;
  },
  set: undefined
});
Object.defineProperty(prototype, "promotionsByType", {
  get: function promotionsByType() {
    return closure_15;
  },
  set: undefined
});
Object.defineProperty(prototype, "campaignOverrideId", {
  get: function campaignOverrideId() {
    let promotionId;
    if (_null != null) {
      promotionId = _null.promotionId;
    }
    if (promotionId == null) {
      promotionId = null;
    }
    return promotionId;
  },
  set: undefined
});
Object.defineProperty(prototype, "campaignOverrideRows", {
  get: function campaignOverrideRows() {
    let components;
    if (_null != null) {
      components = _null.components;
    }
    if (components == null) {
      components = [];
    }
    return components;
  },
  set: undefined
});
Object.defineProperty(prototype, "campaignOverrideComponents", {
  get: function campaignOverrideComponents() {
    return closure_19;
  },
  set: undefined
});
Object.defineProperty(prototype, "lastSuccessfulRecurringOutboundPromotions", {
  get: function lastSuccessfulRecurringOutboundPromotions() {
    return c23;
  },
  set: undefined
});
Object.defineProperty(prototype, "lastSuccessfulClaimedOutboundPromotionCodes", {
  get: function lastSuccessfulClaimedOutboundPromotionCodes() {
    return c24;
  },
  set: undefined
});
Object.defineProperty(prototype, "claimedOutboundPromotionCodes", {
  get: function claimedOutboundPromotionCodes() {
    return closure_25;
  },
  set: undefined
});
Object.defineProperty(prototype, "claimedOutboundPromotionCodesFetchFailed", {
  get: function claimedOutboundPromotionCodesFetchFailed() {
    return c27;
  },
  set: undefined
});
Object.defineProperty(prototype, "claimedOutboundPromotionCodesLoaded", {
  get: function claimedOutboundPromotionCodesLoaded() {
    return c26;
  },
  set: undefined
});
PromotionsStore.displayName = "PromotionsStore";
PromotionsStore.persistKey = "PromotionsPersistedStore";
let obj = {
  CAMPAIGN_OVERRIDE_SET: function handleCampaignOverride(promotionId) {
    let tmp = null;
    if (null != promotionId.promotionId) {
      tmp = promotionId;
    }
    let c18 = tmp;
    const currentUser = UserStore.getCurrentUser();
    const items = [];
    let tmp3 = items;
    if (null != c18) {
      tmp3 = items;
      if (null != currentUser) {
        let premiumTypeOverride;
        const obj = OverridePremiumTypeStore;
        if (OverridePremiumTypeStore.hasPremiumTypeOverride(currentUser)) {
          premiumTypeOverride = obj.getPremiumTypeOverride();
        }
        tmp3 = closure_20(c18, currentUser, LocaleStore.locale, premiumTypeOverride);
      }
    }
    const obj2 = _modDef12;
    const tmp11 = !obj2.isEqual(tmp3, closure_19);
    if (tmp11) {
      closure_19 = tmp3;
    }
    return true;
  },
  ACTIVE_PROMOTIONS_FETCH_SUCCESS: function handleActivePromotionsFetchSuccess(promotions) {
    promotions = promotions.promotions;
    const consumedInboundPromotionId = promotions.consumedInboundPromotionId;
    closure_15 = createEmptyPromotionsByType();
    map = new Map();
    closure_22 = null;
    let item = promotions.forEach((id) => {
      let fromServer = closure_5.createFromServer(id);
      closure_15[id.promotion_type][id.id] = fromServer;
      const marketing_components = id.marketing_components;
      if (marketing_components != null) {
        const item = marketing_components.forEach((item) => {
          fromServer = MarketingComponentRecord.createFromServer(item, fromServer);
          const oneofKind = fromServer.properties.properties.oneofKind;
          if (null != oneofKind) {
            let items = map.get(oneofKind);
            if (items == null) {
              items = [];
            }
            items.push(fromServer);
            const result = map.set(oneofKind, items);
          }
        });
      }
    });
    c23 = closure_15[require("promotions/constants").PromotionTypes.THIRD_PARTY_OUTBOUND_RECURRING];
    c13 = Date.now();
    c11 = false;
    c12 = false;
    if (!closure_9.hasFetchedConsumedInboundPromotionId) {
      closure_9.hasFetchedConsumedInboundPromotionId = true;
      closure_9.consumedInboundPromotionId = consumedInboundPromotionId;
    }
  },
  ACTIVE_PROMOTIONS_FETCH: function handleActivePromotionsFetchStart(locale) {
    c11 = true;
    locale = locale.locale;
  },
  ACTIVE_PROMOTIONS_FETCH_FAIL: function handleActivePromotionsFetchFail() {
    closure_15 = createEmptyPromotionsByType();
    map = new Map();
    closure_22 = null;
    c11 = false;
    c12 = true;
  },
  ACTIVE_PROMOTIONS_CLEAR: function handleActivePromotionsClear() {
    c23 = null;
    closure_15 = createEmptyPromotionsByType();
    map = new Map();
    closure_22 = null;
    c11 = false;
    c12 = false;
    c13 = Date.now();
  },
  OUTBOUND_PROMOTION_NOTICE_DISMISS: function handleDismissOutboundPromotionNotice() {
    if (0 === Object.values(closure_15[require("promotions/constants").PromotionTypes.THIRD_PARTY_OUTBOUND]).length) {
      return false;
    } else {
      const tmp2 = getLatestActiveOutboundPromotionStartDate();
      if (null != tmp2) {
        closure_16 = tmp2;
      }
    }
  },
  OUTBOUND_PROMOTIONS_SEEN: function handleOutboundPromotionsSeen() {
    if (0 === Object.values(closure_15[require("promotions/constants").PromotionTypes.THIRD_PARTY_OUTBOUND]).length) {
      return false;
    } else {
      const tmp2 = getLatestActiveOutboundPromotionStartDate();
      if (null != tmp2) {
        closure_16 = tmp2;
        closure_9.lastSeenOutboundPromotionStartDate = tmp2;
      }
    }
  },
  CLAIMED_OUTBOUND_PROMOTION_CODES_FETCH_SUCCESS: function handleClaimedOutboundPromotionCodesFetchSuccess(claimedOutboundPromotionCodes) {
    claimedOutboundPromotionCodes = claimedOutboundPromotionCodes.claimedOutboundPromotionCodes;
    closure_25 = claimedOutboundPromotionCodes;
    let c24 = claimedOutboundPromotionCodes;
    c27 = false;
    c26 = true;
  },
  CLAIMED_OUTBOUND_PROMOTION_CODES_FETCH_FAIL: function handleClaimedOutboundPromotionCodesFetchFail() {
    c27 = true;
    closure_25 = [];
    c26 = true;
  },
  CLAIMED_OUTBOUND_PROMOTION_CODE_ADD: function handleClaimedOutboundPromotionCodeAdd(claimedOutboundPromotionCode) {
    claimedOutboundPromotionCode = claimedOutboundPromotionCode.claimedOutboundPromotionCode;
    if (closure_25.some((promotion) => promotion.promotion.id === claimedOutboundPromotionCode.promotion.id)) {
      return false;
    } else {
      const items = [];
      items[HermesBuiltin.arraySpread(items, closure_25, 0)] = claimedOutboundPromotionCode;
      closure_25 = items;
      if (null != _null2) {
        const items1 = [];
        items1[HermesBuiltin.arraySpread(items1, _null2.filter((promotion) => promotion.promotion.id !== id.promotion.id), 0)] = claimedOutboundPromotionCode;
        _null2 = items1;
      }
    }
  },
  LOGOUT: function handleLogout() {
    c23 = null;
    let c24 = null;
    let c18 = null;
    closure_19 = [];
    closure_9 = { hasFetchedConsumedInboundPromotionId: false, consumedInboundPromotionId: null, lastSeenOutboundPromotionStartDate: null };
    c11 = false;
    c12 = false;
    c13 = null;
    closure_15 = createEmptyPromotionsByType();
    map.clear();
    closure_22 = null;
    closure_25 = [];
    c26 = false;
    c27 = false;
  },
  PREMIUM_MARKETING_PREVIEW: function handlePremiumMarketingPreview(data) {
    data = data.data;
    let fromServer = null;
    if (null != data.promotion) {
      fromServer = PromotionRecord.createFromServer(data.promotion);
    }
    closure_22 = MarketingComponentRecord.createFromServer(data, fromServer);
    if (null != fromServer) {
      closure_15[fromServer.promotionType][fromServer.id] = fromServer;
    }
  }
};
const promotionsStore = new PromotionsStore(DispatcherDefault, obj);
let result = size.fileFinishedImporting("modules/premium/promotions/PromotionsStore.tsx");

export default promotionsStore;
