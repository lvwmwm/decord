// Module ID: 20909
// Function ID: 20910
// Name: PreviewableListingImageUtil
// Dependencies: [20910, 2]
// Exports: getSource

// Module 20909 (PreviewableListingImageUtil)
import ListingImageUtilAll from "ListingImageUtil" /* 20910 */;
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
