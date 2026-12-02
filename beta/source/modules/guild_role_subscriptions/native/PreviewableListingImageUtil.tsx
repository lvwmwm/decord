// Module ID: 20338
// Function ID: 20339
// Name: PreviewableListingImageUtil
// Dependencies: [20339, 2]
// Exports: getSource

// Module 20338 (PreviewableListingImageUtil)
import ListingImageUtilAll from "ListingImageUtil" /* 20339 */;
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
