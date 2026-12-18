// Module ID: 12010
// Function ID: 12011
// Name: getUserProfileEmbedProfileFrame
// Dependencies: [8450, 8466, 8457, 2]
// Exports: getUserProfileEmbedProfileFrame

// Module 12010 (getUserProfileEmbedProfileFrame)
import ProfileFrameRecord from "ProfileFrameRecord" /* 8457 */;
import CollectiblesCategoryStore from "CollectiblesCategoryStore" /* 8450 */;
import CollectiblesPurchaseStore from "CollectiblesPurchaseStore" /* 8466 */;
import size from "module_2" /* 2 */;

const isProfileFrameRecord = ProfileFrameRecord.isProfileFrameRecord;
const result = size.fileFinishedImporting("modules/user_profile/native/getUserProfileEmbedProfileFrame.tsx");

export function getUserProfileEmbedProfileFrame(skuId) {
  if (null != skuId) {
    const product = CollectiblesCategoryStore.getProduct(skuId);
    let first;
    if (product != null) {
      first = product.items[0];
    }
    if (isProfileFrameRecord(first)) {
      return product.items[0];
    } else {
      const purchase = CollectiblesPurchaseStore.getPurchase(skuId);
      let first1;
      if (purchase != null) {
        first1 = purchase.items[0];
      }
      let first2;
      if (isProfileFrameRecord(first1)) {
        first2 = purchase.items[0];
      }
      return first2;
    }
  }
}
