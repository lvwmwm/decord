// Module ID: 20830
// Function ID: 20831
// Name: PreviewableListingImageUtil
// Dependencies: [20831, 2]
// Exports: getSource

// Module 20830 (PreviewableListingImageUtil)
import ListingImageUtilAll from "ListingImageUtil" /* 20831 */;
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
