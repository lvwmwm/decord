// Module ID: 20712
// Function ID: 20713
// Name: PreviewableListingImageUtil
// Dependencies: [20713, 2]
// Exports: getSource

// Module 20712 (PreviewableListingImageUtil)
import ListingImageUtilAll from "ListingImageUtil" /* 20713 */;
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
