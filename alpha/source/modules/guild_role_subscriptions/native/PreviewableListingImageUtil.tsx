// Module ID: 20798
// Function ID: 20799
// Name: PreviewableListingImageUtil
// Dependencies: [20799, 2]
// Exports: getSource

// Module 20798 (PreviewableListingImageUtil)
import ListingImageUtilAll from "ListingImageUtil" /* 20799 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/guild_role_subscriptions/native/PreviewableListingImageUtil.tsx");

export function getSource(imageLocal) {
  if (null != imageLocal.imageLocal) {
    imageLocal = imageLocal.imageLocal;
  } else {
    const obj = ListingImageUtilAll;
    imageLocal = obj.getSource(imageLocal);
  }
  return imageLocal;
}
