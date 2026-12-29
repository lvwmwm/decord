// Module ID: 21328
// Function ID: 21329
// Name: PreviewableListingImageUtil
// Dependencies: [21329, 2]
// Exports: getSource

// Module 21328 (PreviewableListingImageUtil)
import ListingImageUtilAll from "ListingImageUtil" /* 21329 */;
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
