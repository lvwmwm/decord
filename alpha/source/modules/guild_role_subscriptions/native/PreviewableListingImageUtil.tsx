// Module ID: 20902
// Function ID: 20903
// Name: PreviewableListingImageUtil
// Dependencies: [20903, 2]
// Exports: getSource

// Module 20902 (PreviewableListingImageUtil)
import ListingImageUtilAll from "ListingImageUtil" /* 20903 */;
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
