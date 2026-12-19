// Module ID: 9711
// Function ID: 9712
// Name: PromotionsStore
// Dependencies: [2198, 1234, 9712, 1391, 1392, 9713, 9761, 2169, 9762, 12, 504, 9714, 9715, 9772, 9773, 572, 2]

// Module 9711 (PromotionsStore)
import _modDef12 from "module_12" /* 12 */;
import get_initializedDefault from "get initialized" /* 504 */;
import DispatcherDefault from "Dispatcher" /* 572 */;
import MarketingSurfaceTypeUtils from "MarketingSurfaceTypeUtils" /* 9714 */;
import CampaignDevToolsUtils from "CampaignDevToolsUtils" /* 9762 */;
import selectActiveMarketingComponentDefault from "selectActiveMarketingComponent" /* 9772 */;
import filterActiveMarketingComponentsUnprioritizedDefault from "filterActiveMarketingComponentsUnprioritized" /* 9773 */;
import LocaleStore from "LocaleStore" /* 2198 */;
import UserSettingsProtoStore from "UserSettingsProtoStore" /* 1234 */;
import PromotionRecord from "PromotionRecord" /* 9712 */;
import UserStore from "UserStore" /* 1391 */;
import OverridePremiumTypeStore from "OverridePremiumTypeStore" /* 1392 */;
import MarketingComponentRecord from "MarketingComponentRecord" /* 9713 */;
import FunctionUtils from "FunctionUtils" /* 2169 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _null2, closure_22, hasBogoReward;

let tmp;
const MarketingSurfaceType = tmp(9715);
function createEmptyPromotionsByType() {
  return { [closure_1_0(closure_1_2[6]).PromotionTypes.THIRD_PARTY]: {}, [closure_1_0(closure_1_2[6]).PromotionTypes.BOGO]: {}, [closure_1_0(closure_1_2[6]).PromotionTypes.THIRD_PARTY_DIRECT_FULFILLMENT]: {}, [closure_1_0(closure_1_2[6]).PromotionTypes.MARKETING_MOMENT]: {}, [closure_1_0(closure_1_2[6]).PromotionTypes.THIRD_PARTY_INBOUND]: {}, [closure_1_0(closure_1_2[6]).PromotionTypes.THIRD_PARTY_OUTBOUND]: {}, [closure_1_0(closure_1_2[6]).PromotionTypes.GIFT_PROMOTION]: {}, [closure_1_0(closure_1_2[6]).PromotionTypes.THIRD_PARTY_OUTBOUND_RECURRING]: {} };
}
function syncCampaignOverrideComponents() {
  let tmp = null != c18;
  if (tmp) {
    const currentUser = UserStore.getCurrentUser();
    const items = [];
    let tmp4 = items;
    if (null != c18) {
      let isStaffResult;
      if (currentUser != null) {
        isStaffResult = currentUser.isStaff();
      }
      tmp4 = items;
      if (true === isStaffResult) {
        let premiumTypeOverride;
        const obj2 = OverridePremiumTypeStore;
        if (OverridePremiumTypeStore.hasPremiumTypeOverride(currentUser)) {
          premiumTypeOverride = obj2.getPremiumTypeOverride();
        }
        tmp4 = closure_20(c18, currentUser, LocaleStore.locale, premiumTypeOverride);
      }
    }
    const obj3 = _modDef12;
    let flag2 = !obj3.isEqual(tmp4, closure_19);
    obj3.isEqual(tmp4, closure_19);
    if (flag2) {
      closure_19 = tmp4;
      flag2 = true;
    }
    tmp = flag2;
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
        const currentUser = UserStore.getCurrentUser();
        let isStaffResult;
        if (currentUser != null) {
          isStaffResult = currentUser.isStaff();
        }
        if (true === isStaffResult) {
          found = closure_19.filter((properties) => properties.properties.properties.oneofKind === closure_0);
        }
        if (null == found) {
          let items1 = map.get(tmp3);
          if (items1 == null) {
            items1 = [];
          }
          found = items1;
        }
        return found;
      }
      let oneofKind;
      if (closure_22 != null) {
        oneofKind = closure_22.properties.properties.oneofKind;
      }
      found = null;
      if (oneofKind === tmp3) {
        items = [closure_22];
        found = items;
      }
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
    let currentUser2 = arg0;
    if (null != c18) {
      let tmp9Result;
      const currentUser = UserStore.getCurrentUser();
      let isStaffResult;
      if (currentUser != null) {
        isStaffResult = currentUser.isStaff();
      }
      if (true === isStaffResult) {
        found = closure_19.filter((properties) => properties.properties.properties.oneofKind === closure_0);
      }
      if (null != found) {
        let first = found[0];
        if (first == null) {
          first = null;
        }
        tmp9Result = first;
      } else {
        const tmp9 = selectActiveMarketingComponentDefault;
        currentUser2 = UserStore.getCurrentUser();
        const _Date = Date;
        const self = this;
        const self2 = this;
        const date = new Date();
        let items1 = map.get(arg0);
        if (items1 == null) {
          items1 = [];
        }
        tmp9Result = tmp9(items1, date, (isIncludedInRollout) => {
          const isIncludedInRolloutResult = null != closure_0 && isIncludedInRollout.isIncludedInRollout(tmp.id, date);
          return isIncludedInRolloutResult;
        });
      }
      return tmp9Result;
    }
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
  getActiveMarketingComponentsBySurfaceUnprioritized(items) {
    const tmp = require;
    const obj = MarketingSurfaceTypeUtils;
    if (obj.isMarketingSurfaceType(items)) {
      let found;
      const tmp3 = MarketingSurfaceType.MarketingSurfaceKindByType[items];
      let currentUser2 = tmp3;
      if (null != c18) {
        const currentUser = UserStore.getCurrentUser();
        let isStaffResult;
        if (currentUser != null) {
          isStaffResult = currentUser.isStaff();
        }
        if (true === isStaffResult) {
          found = closure_19.filter((properties) => properties.properties.properties.oneofKind === closure_0);
        }
        if (found == null) {
          const tmp13 = filterActiveMarketingComponentsUnprioritizedDefault;
          currentUser2 = UserStore.getCurrentUser();
          const _Date = Date;
          const self = this;
          const self2 = this;
          const date = new Date();
          let items1 = map.get(tmp3);
          if (items1 == null) {
            items1 = [];
          }
          found = tmp13(items1, date, (isIncludedInRollout) => {
            const isIncludedInRolloutResult = null != closure_0 && isIncludedInRollout.isIncludedInRollout(tmp.id, date);
            return isIncludedInRolloutResult;
          });
        }
        return found;
      }
      let oneofKind;
      if (closure_22 != null) {
        oneofKind = closure_22.properties.properties.oneofKind;
      }
      found = null;
      if (oneofKind === tmp3) {
        items = [closure_22];
        found = items;
      }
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
    const currentUser = UserStore.getCurrentUser();
    let isStaffResult;
    if (currentUser != null) {
      isStaffResult = currentUser.isStaff();
    }
    let tmp2 = null;
    if (true === isStaffResult) {
      let promotionId;
      if (_null != null) {
        promotionId = _null.promotionId;
      }
      if (promotionId == null) {
        promotionId = null;
      }
      tmp2 = promotionId;
    }
    return tmp2;
  },
  set: undefined
});
Object.defineProperty(prototype, "campaignOverrideRows", {
  get: function campaignOverrideRows() {
    let items;
    const currentUser = UserStore.getCurrentUser();
    let isStaffResult;
    if (currentUser != null) {
      isStaffResult = currentUser.isStaff();
    }
    if (true !== isStaffResult) {
      items = [];
    } else {
      items = undefined;
      if (_null != null) {
        items = _null.components;
      }
      if (items == null) {
        items = [];
      }
    }
    return items;
  },
  set: undefined
});
Object.defineProperty(prototype, "campaignOverrideComponents", {
  get: function campaignOverrideComponents() {
    const currentUser = UserStore.getCurrentUser();
    let isStaffResult;
    if (currentUser != null) {
      isStaffResult = currentUser.isStaff();
    }
    return true !== isStaffResult ? [] : closure_19;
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
    const currentUser = UserStore.getCurrentUser();
    let isStaffResult;
    const obj = UserStore;
    if (currentUser != null) {
      isStaffResult = currentUser.isStaff();
    }
    let flag = true === isStaffResult;
    if (flag) {
      let tmp3 = null;
      if (null != promotionId.promotionId) {
        tmp3 = promotionId;
      }
      let c18 = tmp3;
      const currentUser1 = obj.getCurrentUser();
      const items = [];
      let tmp5 = items;
      if (null != c18) {
        let isStaffResult1;
        if (currentUser1 != null) {
          isStaffResult1 = currentUser1.isStaff();
        }
        tmp5 = items;
        if (true === isStaffResult1) {
          let premiumTypeOverride;
          const obj4 = OverridePremiumTypeStore;
          if (OverridePremiumTypeStore.hasPremiumTypeOverride(currentUser1)) {
            premiumTypeOverride = obj4.getPremiumTypeOverride();
          }
          tmp5 = closure_20(c18, currentUser1, LocaleStore.locale, premiumTypeOverride);
        }
      }
      const obj5 = _modDef12;
      flag = true;
      const isEqualResult = obj5.isEqual(tmp5, closure_19);
      if (!isEqualResult) {
        closure_19 = tmp5;
        flag = true;
      }
    }
    return flag;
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
