// Module ID: 17423
// Function ID: 17424
// Name: FamilyCenterActivityPurchaseRowUtils
// Dependencies: [8529, 8530, 1394, 2121, 1114, 2935, 1419, 2183, 2]
// Exports: getAvatarDecorationPreviewUrl, getProfileEffectPreviewUrl, getPurchaseDisplayInfo, isGuildBoostSubscription

// Module 17423 (FamilyCenterActivityPurchaseRowUtils)
import AvatarUtils from "AvatarUtils" /* 1419 */;
import CollectiblesItemType from "CollectiblesItemType" /* 2121 */;
import PremiumUtils from "PremiumUtils" /* 2183 */;
import _modDef2935 from "module_2935" /* 2935 */;
import AvatarDecorationRecord from "AvatarDecorationRecord" /* 8529 */;
import ProfileEffectRecord from "ProfileEffectRecord" /* 8530 */;
import PremiumConstants from "PremiumConstants" /* 1394 */;
import size from "module_2" /* 2 */;

let hasOwnProperty;
let metroImportAll;
let metroImportDefault;
let metroRequire;
function getCollectibleTypeName(type) {
  if (CollectiblesItemType.CollectiblesItemType.AVATAR_DECORATION === type) {
    const intl5 = tmp(1114).intl;
    return intl5.string(_modDef2935.obi47v);
  } else if (CollectiblesItemType.CollectiblesItemType.PROFILE_EFFECT === type) {
    const intl4 = tmp(1114).intl;
    return intl4.string(_modDef2935.RX8BMR);
  } else if (CollectiblesItemType.CollectiblesItemType.NAMEPLATE === type) {
    const intl3 = tmp(1114).intl;
    return intl3.string(_modDef2935.nNGEHk);
  } else if (CollectiblesItemType.CollectiblesItemType.BUNDLE === type) {
    const intl2 = tmp(1114).intl;
    return intl2.string(_modDef2935.VS1fKo);
  } else if (CollectiblesItemType.CollectiblesItemType.PROFILE_FRAME === type) {
    const intl = tmp(1114).intl;
    return intl.string(_modDef2935.JiIY1l);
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
