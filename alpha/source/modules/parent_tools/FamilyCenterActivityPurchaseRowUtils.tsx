// Module ID: 17286
// Function ID: 17287
// Name: FamilyCenterActivityPurchaseRowUtils
// Dependencies: [8427, 8428, 1393, 2120, 1114, 2870, 1418, 2182, 2]
// Exports: getAvatarDecorationPreviewUrl, getProfileEffectPreviewUrl, getPurchaseDisplayInfo, isGuildBoostSubscription

// Module 17286 (FamilyCenterActivityPurchaseRowUtils)
import AvatarUtils from "AvatarUtils" /* 1418 */;
import CollectiblesItemType from "CollectiblesItemType" /* 2120 */;
import PremiumUtils from "PremiumUtils" /* 2182 */;
import _modDef2870 from "module_2870" /* 2870 */;
import AvatarDecorationRecord from "AvatarDecorationRecord" /* 8427 */;
import ProfileEffectRecord from "ProfileEffectRecord" /* 8428 */;
import PremiumConstants from "PremiumConstants" /* 1393 */;
import size from "module_2" /* 2 */;

let hasOwnProperty;
let metroImportAll;
let metroImportDefault;
let metroRequire;
function getCollectibleTypeName(type) {
  if (CollectiblesItemType.CollectiblesItemType.AVATAR_DECORATION === type) {
    const intl5 = tmp(1114).intl;
    return intl5.string(_modDef2870.obi47v);
  } else if (CollectiblesItemType.CollectiblesItemType.PROFILE_EFFECT === type) {
    const intl4 = tmp(1114).intl;
    return intl4.string(_modDef2870.RX8BMR);
  } else if (CollectiblesItemType.CollectiblesItemType.NAMEPLATE === type) {
    const intl3 = tmp(1114).intl;
    return intl3.string(_modDef2870.nNGEHk);
  } else if (CollectiblesItemType.CollectiblesItemType.BUNDLE === type) {
    const intl2 = tmp(1114).intl;
    return intl2.string(_modDef2870.VS1fKo);
  } else if (CollectiblesItemType.CollectiblesItemType.PROFILE_FRAME === type) {
    const intl = tmp(1114).intl;
    return intl.string(_modDef2870.JiIY1l);
  } else {
    return "";
  }
}
const isAvatarDecorationRecord = AvatarDecorationRecord.isAvatarDecorationRecord;
const isProfileEffectRecord = ProfileEffectRecord.isProfileEffectRecord;
({ PREMIUM_GUILD_SUBSCRIPTION_PLANS: hasOwnProperty, PREMIUM_PLANS: metroRequire, PremiumSubscriptionSKUs: metroImportDefault, SubscriptionPlanInfo: metroImportAll } = PremiumConstants);
const result = size.fileFinishedImporting("modules/parent_tools/FamilyCenterActivityPurchaseRowUtils.tsx");

export const PREVIEW_SIZE = 40;
export const NAMEPLATE_ASPECT_RATIO = 5.333333333333333;
export { getCollectibleTypeName };
export function getAvatarDecorationPreviewUrl(product) {
  let obj3;
  if (0 === product.items.length) {
    return null;
  } else {
    const first = product.items[0];
    let avatarDecorationURL = null;
    if (isAvatarDecorationRecord(first)) {
      const obj2 = { avatarDecoration: obj3, size: 40, canAnimate: true };
      obj3 = { asset: first.asset };
      const obj = AvatarUtils;
      avatarDecorationURL = obj.getAvatarDecorationURL(obj2);
    }
    return avatarDecorationURL;
  }
}
export function getProfileEffectPreviewUrl(product) {
  if (0 === product.items.length) {
    return null;
  } else {
    const first = product.items[0];
    let thumbnailPreviewSrc = null;
    if (isProfileEffectRecord(first)) {
      thumbnailPreviewSrc = first.thumbnailPreviewSrc;
    }
    return thumbnailPreviewSrc;
  }
}
export function isGuildBoostSubscription(subscriptionPlanId) {
  if (null == subscriptionPlanId) {
    return false;
  } else {
    let skuId;
    if (metroImportAll[subscriptionPlanId] != null) {
      skuId = tmp2.skuId;
    }
    return skuId === metroImportDefault.GUILD;
  }
}
export function getPurchaseDisplayInfo(name, subscriptionPlanId) {
  let displayName2;
  let typeName;
  const isSubscription = null != subscriptionPlanId;
  if (null != name) {
    displayName2 = name.name;
    typeName = getCollectibleTypeName(name.type);
  } else {
    const tmp2 = isSubscription && null != subscriptionPlanId;
    if (tmp2) {
      if (metroRequire.has(subscriptionPlanId)) {
        const obj = PremiumUtils;
        let displayName = obj.getDisplayName(subscriptionPlanId);
        displayName2 = displayName;
      }
      let name1;
      if (metroImportAll[subscriptionPlanId] != null) {
        name1 = tmp10.name;
      }
      displayName = name1;
    }
  }
  return { displayName: displayName2, typeName, isSubscription };
}
