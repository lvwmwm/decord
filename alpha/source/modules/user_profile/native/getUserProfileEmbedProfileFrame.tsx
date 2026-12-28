// Module ID: 12331
// Function ID: 12332
// Name: getUserProfileEmbedProfileFrame
// Dependencies: [8525, 8541, 8532, 2]
// Exports: getUserProfileEmbedProfileFrame

// Module 12331 (getUserProfileEmbedProfileFrame)
import ProfileFrameRecord from "ProfileFrameRecord" /* 8532 */;
import CollectiblesCategoryStore from "CollectiblesCategoryStore" /* 8525 */;
import CollectiblesPurchaseStore from "CollectiblesPurchaseStore" /* 8541 */;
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
