// Module ID: 20922
// Function ID: 20923
// Name: PreviewableListingImageUtil
// Dependencies: [20923, 2]
// Exports: getSource

// Module 20922 (PreviewableListingImageUtil)
import ListingImageUtilAll from "ListingImageUtil" /* 20923 */;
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
