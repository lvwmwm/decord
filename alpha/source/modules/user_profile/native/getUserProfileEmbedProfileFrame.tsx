// Module ID: 12323
// Function ID: 12324
// Name: getUserProfileEmbedProfileFrame
// Dependencies: [8522, 8538, 8529, 2]
// Exports: getUserProfileEmbedProfileFrame

// Module 12323 (getUserProfileEmbedProfileFrame)
import ProfileFrameRecord from "ProfileFrameRecord" /* 8529 */;
import CollectiblesCategoryStore from "CollectiblesCategoryStore" /* 8522 */;
import CollectiblesPurchaseStore from "CollectiblesPurchaseStore" /* 8538 */;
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
