// Module ID: 9740
// Function ID: 9741
// Name: QuestDataUtils
// Dependencies: [9730, 2196, 9731, 9696, 6106, 6109, 1407, 9703, 6113, 9713, 1244, 2]
// Exports: captureQuestsException, earnedDecisionIsValid, findQuestOrReplacement, getAdContext, getAdDecisionData, getAdMetadataSealed, getAdProvenanceMetadataSealed, getAdTrafficMetadataSealed, getBountyByPlacementAndId, getIsQuestExpiredButWithinThirtyDayLookback, getQuestFormattedDate, getQuestPlacementFromQuestContent, hasUnclaimedReward, isBillableQuestContent, isBountyQuestHomePlacement, isDismissed, isDismissible

// Module 9740 (QuestDataUtils)
import SentryUtilsDefault from "SentryUtils" /* 1244 */;
import FlagUtils from "FlagUtils" /* 1407 */;
import QuestTypes from "QuestTypes" /* 6109 */;
import AdCreativeType from "AdCreativeType" /* 6113 */;
import QuestExpirationUtils from "QuestExpirationUtils" /* 9703 */;
import AdDecisionUtils from "AdDecisionUtils" /* 9713 */;
import AdDeliveryStore from "AdDeliveryStore" /* 9730 */;
import LocaleStore from "LocaleStore" /* 2196 */;
import BountyStore from "BountyStore" /* 9731 */;
import QuestStore from "QuestStore" /* 9696 */;
import QuestConstants from "QuestConstants" /* 6106 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, map, map1;

let c10;
let c9;
let metroImportAll;
let metroImportDefault;
function getQuestDeliveryDataForPlacement(QUEST_HOME_BANNER_DESKTOP, item) {
  let obj3;
  let obj4;
  let obj6;
  let obj7;
  _require = item;
  let tmp = null;
  obj = set1;
  if (set1.has(QUEST_HOME_BANNER_DESKTOP)) {
    tmp = null;
    if (null != item) {
      let tmp2 = BountyStore;
      const adDecisionByPlacementAndAdCreativeId = BountyStore.getAdDecisionByPlacementAndAdCreativeId(QUEST_HOME_BANNER_DESKTOP, item);
      let tmp4 = null;
      if (null != adDecisionByPlacementAndAdCreativeId) {
        const obj9 = { questId: obj3.getDeliveredQuestId(adDecisionByPlacementAndAdCreativeId.creative), adCreativeId: obj4.getDeliveredAdCreativeId(adDecisionByPlacementAndAdCreativeId.creative), adDecisionData: null, adContext: null, metadataSealed: null, trafficMetadataSealed: null, provenanceMetadataSealed: null };
        obj3 = require("AdDecisionUtils");
        ({ adDecisionData: obj2.adDecisionData, adContext: obj2.adContext, metadataSealed: obj2.metadataSealed, trafficMetadataSealed: obj2.trafficMetadataSealed, provenanceMetadataSealed: obj2.provenanceMetadataSealed } = adDecisionByPlacementAndAdCreativeId);
        tmp4 = obj9;
        obj4 = require("AdDecisionUtils");
      }
      tmp = tmp4;
    }
  }
  if (null != tmp) {
    return tmp;
  } else {
    let found;
    const adDecisionsForPlacement = AdDeliveryStore.getAdDecisionsForPlacement(QUEST_HOME_BANNER_DESKTOP);
    if (obj.has(QUEST_HOME_BANNER_DESKTOP)) {
      found = adDecisionsForPlacement.find((creative) => {
        creative = creative.creative;
        let type;
        if (creative != null) {
          type = creative.type;
        }
        const tmp2 = type === AdCreativeType.AdCreativeType.BOUNTY && creative.creative.bounty.id === item;
        return tmp2;
      });
    } else {
      found = adDecisionsForPlacement[0];
    }
    let tmp8 = null;
    if (null != found) {
      const obj10 = { questId: obj6.getDeliveredQuestId(found.creative), adCreativeId: obj7.getDeliveredAdCreativeId(found.creative), adDecisionData: null, adContext: null, metadataSealed: null, trafficMetadataSealed: null, provenanceMetadataSealed: null };
      obj6 = require("AdDecisionUtils");
      ({ adDecisionData: obj5.adDecisionData, adContext: obj5.adContext, metadataSealed: obj5.metadataSealed, trafficMetadataSealed: obj5.trafficMetadataSealed, provenanceMetadataSealed: obj5.provenanceMetadataSealed } = found);
      tmp8 = obj10;
      obj7 = require("AdDecisionUtils");
    }
    return tmp8;
  }
}
({ DismissibleQuestContentFlags: metroImportDefault, BILLABLE_PLACEMENTS: metroImportAll, NON_BILLABLE_CREATIVE_TYPES: c9, EMPTY_AD_DECISION_DATA: c10 } = QuestConstants);
let c11 = 2592000000;
let obj = {};
obj[QuestTypes.QuestContent.QUEST_BAR] = QuestTypes.AdPlacement.DESKTOP_ACCOUNT_PANEL_AREA;
obj[QuestTypes.QuestContent.QUEST_BAR_V2] = QuestTypes.AdPlacement.DESKTOP_ACCOUNT_PANEL_AREA;
obj[QuestTypes.QuestContent.QUEST_BAR_MOBILE] = QuestTypes.AdPlacement.MOBILE_HOME_DOCK_AREA;
obj[QuestTypes.QuestContent.QUEST_HOME_HERO] = QuestTypes.AdPlacement.QUEST_HOME_BANNER_DESKTOP;
obj[QuestTypes.QuestContent.QUEST_HOME_HERO_SHELF] = QuestTypes.AdPlacement.QUEST_HOME_BANNER_DESKTOP;
obj[QuestTypes.QuestContent.QUEST_HOME_HERO_BANNER] = QuestTypes.AdPlacement.QUEST_HOME_BANNER_DESKTOP;
obj[QuestTypes.QuestContent.VIDEO_MODAL_MOBILE] = QuestTypes.AdPlacement.VIDEO_MODAL_MOBILE;
let items = [QuestTypes.QuestContent.QUEST_HOME_HERO_SHELF];
new Set(items);
const items1 = [QuestTypes.AdPlacement.VIDEO_MODAL_MOBILE];
const set1 = new Set(items1);
const result = size.fileFinishedImporting("modules/quests/utils/QuestDataUtils.tsx");

export const THIRTY_DAYS_MS = 2592000000;
export function earnedDecisionIsValid(value) {
  let tmp = null != value;
  if (tmp) {
    const _Date = Date;
    const sum = value.fetchedAt + value.ttlMillis;
    tmp = sum >= Date.now();
  }
  return tmp;
}
export function findQuestOrReplacement(questId, quests, excludedQuests) {
  map = quests;
  if (Array.isArray(quests)) {
    const _Map = Map;
    const self = this;
    const self2 = this;
    map = new Map(quests.map((id) => {
      const items = [id.id, id];
      return items;
    }));
  }
  map1 = excludedQuests;
  if (Array.isArray(excludedQuests)) {
    const _Map2 = Map;
    const self3 = this;
    const self4 = this;
    map1 = new Map(excludedQuests.map((id) => {
      const items = [id.id, id];
      return items;
    }));
  }
  const value = map.get(questId);
  if (null != value) {
    return value;
  } else {
    const value3 = map1.get(questId);
    let replacementId;
    if (value3 != null) {
      replacementId = value3.replacementId;
    }
    let value4;
    if (null != replacementId) {
      value4 = map.get(replacementId);
    }
    return value4;
  }
}
export function isDismissible(arg0) {
  const keys = Object.keys(metroImportDefault);
  return keys.includes(QuestTypes.QuestContent[arg0]);
}
export function isDismissed(dismissedQuestContent, arg1) {
  const keys = Object.keys(metroImportDefault);
  const tmp = metroImportDefault;
  if (keys.includes(QuestTypes.QuestContent[arg1])) {
    const tmp5 = QuestTypes.QuestContent[arg1];
    const tmp2Result = FlagUtils;
    return tmp2Result.hasFlag(dismissedQuestContent.dismissedQuestContent, tmp[tmp5]);
  } else {
    return false;
  }
}
export function getIsQuestExpiredButWithinThirtyDayLookback(quest) {
  obj = QuestExpirationUtils;
  if (obj.isQuestExpired(quest)) {
    const _Date = Date;
    const _Date2 = Date;
    const self = this;
    const self2 = this;
    const diff = Date.now() - c11;
    const date = new Date(quest.config.expiresAt);
    const tmp6 = null != quest.config.expiresAt && date.valueOf() > diff;
    return tmp6;
  } else {
    return false;
  }
}
export function hasUnclaimedReward(userStatus) {
  return null != userStatus && null != userStatus.completedAt && null == userStatus.claimedAt;
}
export function getQuestFormattedDate(expiresAtPremium) {
  obj = arg1;
  if (arg1 === undefined) {
    obj = { dateStyle: "short" };
  }
  let str = "";
  if (null != expiresAtPremium) {
    const _Date = Date;
    const self = this;
    const self2 = this;
    const date = new Date(expiresAtPremium);
    str = date.toLocaleDateString(LocaleStore.locale, obj);
  }
  return str;
}
export function getQuestPlacementFromQuestContent(questContent) {
  return obj[questContent];
}
export function isBillableQuestContent(questContent, adCreativeType) {
  if (null != adCreativeType) {
    if (set2.has(adCreativeType)) {
      return false;
    }
  }
  if (adCreativeType === AdCreativeType.AdCreativeType.QUEST) {
    if (metroImportAll.has(questContent)) {
      return false;
    }
  }
  const hasItem = null != tmp3 && metroImportAll.has(tmp3);
  return hasItem;
}
export function isBountyQuestHomePlacement(arg0) {
  return set1.has(arg0);
}
export function getBountyByPlacementAndId(questPlacementFromQuestContent, bountyId) {
  if (set1.has(questPlacementFromQuestContent)) {
    const adDecisionByPlacementAndAdCreativeId = BountyStore.getAdDecisionByPlacementAndAdCreativeId(questPlacementFromQuestContent, bountyId);
    let creative;
    const getDeliveredBounty = AdDecisionUtils.getDeliveredBounty;
    AdDecisionUtils;
    if (adDecisionByPlacementAndAdCreativeId != null) {
      creative = adDecisionByPlacementAndAdCreativeId.creative;
    }
    if (creative == null) {
      creative = null;
    }
    const deliveredBounty = getDeliveredBounty(creative);
    if (null != deliveredBounty) {
      return deliveredBounty;
    }
  }
  const getDeliveredBounty2 = AdDecisionUtils.getDeliveredBounty;
  AdDecisionUtils;
  const first = AdDeliveryStore.getAdDecisionsForPlacement(questPlacementFromQuestContent)[0];
  let creative1;
  if (first != null) {
    creative1 = first.creative;
  }
  if (creative1 == null) {
    creative1 = null;
  }
  const deliveredBounty2 = getDeliveredBounty2(creative1);
  let tmp13 = null;
  if (null != deliveredBounty2) {
    tmp13 = null;
    if (deliveredBounty2.id === bountyId) {
      tmp13 = deliveredBounty2;
    }
  }
  return tmp13;
}
export function getAdDecisionData(adCreativeId, questContent) {
  if (null == obj[questContent]) {
    return authStore;
  } else {
    let tmp6;
    obj = getQuestDeliveryDataForPlacement(tmp, adCreativeId);
    if (obj == null) {
      obj = {};
    }
    const adDecisionData = obj.adDecisionData;
    if (null == adDecisionData) {
      tmp6 = authStore;
    } else {
      tmp6 = adDecisionData;
      if (tmp4 !== adCreativeId) {
        tmp6 = adDecisionData;
        if (tmp5 !== adCreativeId) {
          tmp6 = adDecisionData;
        }
      }
    }
    return tmp6;
  }
}
export function getAdMetadataSealed(sourceQuestContent, adCreativeId) {
  if (null != obj[sourceQuestContent]) {
    const tmp4 = getQuestDeliveryDataForPlacement(obj[sourceQuestContent], adCreativeId);
    let metadataSealed;
    if (tmp4 != null) {
      metadataSealed = tmp4.metadataSealed;
    }
    return metadataSealed;
  }
}
export function getAdProvenanceMetadataSealed(sourceQuestContent, item) {
  if (null != obj[sourceQuestContent]) {
    const tmp4 = getQuestDeliveryDataForPlacement(obj[sourceQuestContent], item);
    let prop;
    if (tmp4 != null) {
      prop = tmp4.provenanceMetadataSealed;
    }
    return prop;
  }
}
export function getAdTrafficMetadataSealed(sourceQuestContent, adCreativeId, adContentId) {
  if (null != obj[sourceQuestContent]) {
    obj = getQuestDeliveryDataForPlacement(tmp, adContentId);
    if (obj == null) {
      obj = {};
    }
    const trafficMetadataSealed = obj.trafficMetadataSealed;
    if (null != trafficMetadataSealed) {
      return trafficMetadataSealed;
    }
  }
  if (null != adCreativeId) {
    const quest = QuestStore.getQuest(adCreativeId);
    let prop;
    if (quest != null) {
      prop = quest.trafficMetadataSealed;
    }
    return prop;
  }
}
export function getAdContext(sourceQuestContent, item) {
  if (null != obj[sourceQuestContent]) {
    const tmp4 = getQuestDeliveryDataForPlacement(obj[sourceQuestContent], item);
    let adContext;
    if (tmp4 != null) {
      adContext = tmp4.adContext;
    }
    return adContext;
  }
}
export function captureQuestsException(error, tags) {
  let obj2;
  obj = { tags: obj2 };
  const captureException = SentryUtilsDefault.captureException;
  SentryUtilsDefault;
  const merged = Object.assign(tags);
  tags = undefined;
  if (tags != null) {
    tags = tags.tags;
  }
  obj2 = { app_context: "quests" };
  const merged1 = Object.assign(tags);
  captureException(error, obj);
}
