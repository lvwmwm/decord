// Module ID: 16329
// Function ID: 16330
// Name: WishlistUtils
// Dependencies: [32, 2176, 8991, 8992, 8993, 1071, 1394, 1114, 7924, 2]
// Exports: buildReorderedWishlistData, createNitroSuggestedSku, getRemoveFromWishlistAccessibilityLabel, getWishlistItemAccessibilityLabel, isEligibleWishlistItemOnMobile

// Module 16329 (WishlistUtils)
import Constants from "Constants" /* 1071 */;
import intl3 from "intl" /* 1114 */;
import PremiumConstants from "PremiumConstants" /* 1394 */;
import StorefrontUtils from "StorefrontUtils" /* 7924 */;
import CollectiblesWishlistItemRecord from "CollectiblesWishlistItemRecord" /* 8991 */;
import PremiumWishlistItemRecord from "PremiumWishlistItemRecord" /* 8992 */;
import SKUWishlistItemRecord from "SKUWishlistItemRecord" /* 8993 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import SKURecord from "SKURecord" /* 2176 */;
import size from "module_2" /* 2 */;

let closure_4 = CollectiblesWishlistItemRecord.isCollectiblesWishlistItemRecord;
let closure_5 = PremiumWishlistItemRecord.isPremiumWishlistItemRecord;
const isSKUWishlistItemRecord = SKUWishlistItemRecord.isSKUWishlistItemRecord;
const SKUProductLines = Constants.SKUProductLines;
const PremiumSubscriptionSKUs = PremiumConstants.PremiumSubscriptionSKUs;
const result = size.fileFinishedImporting("modules/wishlists/WishlistUtils.tsx");

export function createNitroSuggestedSku() {
  let intl;
  const obj = { id: PremiumSubscriptionSKUs.TIER_2, productLine: SKUProductLines.PREMIUM, name: intl.string(intl3.t.lG6a5x), features: new Set(), genres: new Set(), manifests: [], availableRegions: [], locales: [], bundledSkuIds: [], selectedOptions: [], eligibleOffers: [], prices: {} };
  intl = intl3.intl;
  new Set();
  new Set();
  const tmp3 = new SKURecord(obj);
  return tmp3;
}
export function isEligibleWishlistItemOnMobile(sku, isWishlistOwner) {
  isWishlistOwner = isWishlistOwner.isWishlistOwner;
  if (isSKUWishlistItemRecord(sku)) {
    let tmp2;
    if (sku.sku.productLine === SKUProductLines.SOCIAL_LAYER_GAME_ITEM) {
      if (!isWishlistOwner) {
        const obj = StorefrontUtils;
        isWishlistOwner = obj.isSlayerSkuAvailableOnThisPlatform(sku.sku);
      }
      tmp2 = isWishlistOwner;
    }
    return tmp2;
  }
  tmp2 = closure_4(sku) || closure_5(sku);
}
export function getWishlistItemAccessibilityLabel(value) {
  let combined;
  const skuName = value.skuName;
  if (value.isOwned) {
    const intl = intl3.intl;
    const _HermesInternal = HermesInternal;
    combined = "" + skuName + ", " + intl.string(intl3.t["6cfuDj"]);
  } else {
    combined = skuName;
  }
  return combined;
}
export function getRemoveFromWishlistAccessibilityLabel(value) {
  const intl = intl3.intl;
  const obj = { productName: value.skuName };
  const formatToPlainStringResult = intl.formatToPlainString(intl3.t["IBBF8/"], obj);
  let combined = formatToPlainStringResult;
  if (value.isOwned) {
    const intl2 = tmp(1114).intl;
    const _HermesInternal = HermesInternal;
    combined = "" + formatToPlainStringResult + ", " + intl2.string(tmp(1114).t["6cfuDj"]);
  }
  return combined;
}
export function buildReorderedWishlistData(wishlist, items, findIndexResult, findIndexResult1) {
  let skuId2;
  let skuId3;
  if (findIndexResult < findIndexResult1) {
    let skuId;
    if (items[findIndexResult1] != null) {
      skuId = tmp6.skuId;
    }
    if (skuId == null) {
      skuId = null;
    }
    let skuId1;
    if (items[findIndexResult1 + 1] != null) {
      skuId1 = tmp9.skuId;
    }
    if (skuId1 == null) {
      skuId1 = null;
    }
    skuId3 = skuId1;
    skuId2 = skuId;
  } else {
    skuId2 = undefined;
    if (items[findIndexResult1 - 1] != null) {
      skuId2 = tmp.skuId;
    }
    if (skuId2 == null) {
      skuId2 = null;
    }
    skuId3 = undefined;
    if (items[findIndexResult1] != null) {
      skuId3 = tmp4.skuId;
    }
    if (skuId3 == null) {
      skuId3 = null;
    }
  }
  items = [...items];
  items.splice(findIndexResult1, 0, _slicedToArray(items.splice(findIndexResult, 1), 1)[0]);
  const obj = { newWishlistData: wishlist.set("items", items), previousSkuId: skuId2, nextSkuId: skuId3 };
  return obj;
}
