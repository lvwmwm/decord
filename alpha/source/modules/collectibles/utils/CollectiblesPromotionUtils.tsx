// Module ID: 8729
// Function ID: 8730
// Name: CollectiblesPromotionUtils
// Dependencies: [8694, 8730, 8732, 8733, 8727, 8728, 2]
// Exports: getCheckoutAppliedCollectiblesPromotion, getPromotionForCollectiblesProduct, hasFiatDiscountPromotion, isPromotionInInvoicePreview

// Module 8729 (CollectiblesPromotionUtils)
import StorefrontCollectiblesTypes from "StorefrontCollectiblesTypes" /* 8694 */;
import CollectiblesSequencedOfferPromotionUtils from "CollectiblesSequencedOfferPromotionUtils" /* 8727 */;
import CollectiblesPromotionDiscountUtils from "CollectiblesPromotionDiscountUtils" /* 8728 */;
import CollectiblesCollectAndClaimPromotionUtils from "CollectiblesCollectAndClaimPromotionUtils" /* 8730 */;
import CollectiblesTargetedOfferPromotionUtils from "CollectiblesTargetedOfferPromotionUtils" /* 8732 */;
import CollectiblesCollectionSalePromotionUtils from "CollectiblesCollectionSalePromotionUtils" /* 8733 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/collectibles/utils/CollectiblesPromotionUtils.tsx");

export function getPromotionForCollectiblesProduct(selectedProduct, tenantMetadata, arg2) {
  let tmp = arg2;
  if (arg2 === undefined) {
    tmp = null;
  }
  if (null != tmp) {
    return tmp;
  } else {
    let type;
    if (tenantMetadata != null) {
      tenantMetadata = tenantMetadata.tenantMetadata;
      if (tenantMetadata != null) {
        const collectibles = tenantMetadata.collectibles;
        if (collectibles != null) {
          type = collectibles.type;
        }
      }
    }
    if (StorefrontCollectiblesTypes.StorefrontPromotionCollectiblesType.COLLECT_AND_CLAIM === type) {
      const tmp4Result = CollectiblesCollectAndClaimPromotionUtils;
      return tmp4Result.getCollectAndClaimPromotionForCollectiblesProduct(selectedProduct, tenantMetadata);
    } else if (StorefrontCollectiblesTypes.StorefrontPromotionCollectiblesType.TARGETED_OFFER === type) {
      const tmp4Result4 = CollectiblesTargetedOfferPromotionUtils;
      return tmp4Result4.getTargetedOfferPromotionForCollectiblesProduct(selectedProduct, tenantMetadata);
    } else if (StorefrontCollectiblesTypes.StorefrontPromotionCollectiblesType.COLLECTION_SALE === type) {
      const tmp4Result5 = CollectiblesCollectionSalePromotionUtils;
      return tmp4Result5.getCollectionSalePromotionForCollectiblesProduct(selectedProduct, tenantMetadata);
    } else if (StorefrontCollectiblesTypes.StorefrontPromotionCollectiblesType.COLLECTION_SEQUENCED_OFFER === type) {
      const tmp4Result6 = CollectiblesSequencedOfferPromotionUtils;
      return tmp4Result6.getSequencedOfferPromotionForCollectiblesProduct(selectedProduct, tenantMetadata);
    } else {
      return null;
    }
  }
}
export function isPromotionInInvoicePreview(getDiscountIdIfExists, rewardConfig) {
  let id;
  if (rewardConfig != null) {
    rewardConfig = rewardConfig.rewardConfig;
    if (rewardConfig != null) {
      const discount = rewardConfig.discount;
      if (discount != null) {
        id = discount.id;
      }
    }
  }
  let tmp2 = null != id;
  if (tmp2) {
    let discountIdIfExists;
    if (getDiscountIdIfExists != null) {
      discountIdIfExists = getDiscountIdIfExists.getDiscountIdIfExists();
    }
    const _String = String;
    tmp2 = discountIdIfExists === String(id);
  }
  return tmp2;
}
export function hasFiatDiscountPromotion(rewardConfig) {
  let fiatEnabled;
  if (rewardConfig != null) {
    rewardConfig = rewardConfig.rewardConfig;
    if (rewardConfig != null) {
      const discount = rewardConfig.discount;
      if (discount != null) {
        fiatEnabled = discount.fiatEnabled;
      }
    }
  }
  return true === fiatEnabled;
}
export function getCheckoutAppliedCollectiblesPromotion(tenantMetadata, getDiscountIdIfExists) {
  let collectibles;
  if (tenantMetadata != null) {
    tenantMetadata = tenantMetadata.tenantMetadata;
    if (tenantMetadata != null) {
      collectibles = tenantMetadata.collectibles;
    }
  }
  if (null != tenantMetadata) {
    if (null != collectibles) {
      let id;
      if (tenantMetadata != null) {
        const rewardConfig = tenantMetadata.rewardConfig;
        if (rewardConfig != null) {
          const discount = rewardConfig.discount;
          if (discount != null) {
            id = discount.id;
          }
        }
      }
      let tmp2 = null != id;
      if (tmp2) {
        let discountIdIfExists;
        if (getDiscountIdIfExists != null) {
          discountIdIfExists = getDiscountIdIfExists.getDiscountIdIfExists();
        }
        const _String = String;
        tmp2 = discountIdIfExists === String(id);
      }
      if (tmp2) {
        const type = collectibles.type;
        if (StorefrontCollectiblesTypes.StorefrontPromotionCollectiblesType.TARGETED_OFFER === type) {
          const reward = collectibles.reward;
          let tmp13 = null;
          if (null != reward) {
            tmp13 = { type: collectibles.type, promotion: tenantMetadata, reward };
            const obj2 = { type: collectibles.type, promotion: tenantMetadata, reward };
          }
          return tmp13;
        } else if (StorefrontCollectiblesTypes.StorefrontPromotionCollectiblesType.COLLECTION_SALE === type) {
          const tmp6Result = CollectiblesPromotionDiscountUtils;
          const promotionFiatPercentOff = tmp6Result.getPromotionFiatPercentOff(tenantMetadata);
          let tmp12 = null;
          if (null != promotionFiatPercentOff) {
            tmp12 = { type: collectibles.type, promotion: tenantMetadata, percentOff: promotionFiatPercentOff };
            const obj3 = { type: collectibles.type, promotion: tenantMetadata, percentOff: promotionFiatPercentOff };
          }
          return tmp12;
        } else if (StorefrontCollectiblesTypes.StorefrontPromotionCollectiblesType.COLLECTION_SEQUENCED_OFFER === type) {
          return { type: collectibles.type, promotion: tenantMetadata, position: collectibles.position };
        }
      }
      let tmp10 = null;
      if (collectibles.type === StorefrontCollectiblesTypes.StorefrontPromotionCollectiblesType.COLLECT_AND_CLAIM) {
        tmp10 = { type: collectibles.type, promotion: tenantMetadata, collectionId: collectibles.collectionId };
        const obj = { type: collectibles.type, promotion: tenantMetadata, collectionId: collectibles.collectionId };
      }
      return tmp10;
    }
  }
  return null;
}
