// Module ID: 20877
// Function ID: 20878
// Name: PreviewableListingImageUtil
// Dependencies: [20878, 2]
// Exports: getSource

// Module 20877 (PreviewableListingImageUtil)
import ListingImageUtilAll from "ListingImageUtil" /* 20878 */;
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
