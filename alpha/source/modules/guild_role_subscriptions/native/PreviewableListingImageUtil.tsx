// Module ID: 20846
// Function ID: 20847
// Name: PreviewableListingImageUtil
// Dependencies: [20847, 2]
// Exports: getSource

// Module 20846 (PreviewableListingImageUtil)
import ListingImageUtilAll from "ListingImageUtil" /* 20847 */;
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
