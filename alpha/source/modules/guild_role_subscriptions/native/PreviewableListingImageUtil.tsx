// Module ID: 21299
// Function ID: 21300
// Name: PreviewableListingImageUtil
// Dependencies: [21300, 2]
// Exports: getSource

// Module 21299 (PreviewableListingImageUtil)
import ListingImageUtilAll from "ListingImageUtil" /* 21300 */;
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
