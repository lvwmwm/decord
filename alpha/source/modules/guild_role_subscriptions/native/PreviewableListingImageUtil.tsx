// Module ID: 21284
// Function ID: 21285
// Name: PreviewableListingImageUtil
// Dependencies: [21285, 2]
// Exports: getSource

// Module 21284 (PreviewableListingImageUtil)
import ListingImageUtilAll from "ListingImageUtil" /* 21285 */;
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
