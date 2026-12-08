// Module ID: 20736
// Function ID: 20737
// Name: PreviewableListingImageUtil
// Dependencies: [20737, 2]
// Exports: getSource

// Module 20736 (PreviewableListingImageUtil)
import ListingImageUtilAll from "ListingImageUtil" /* 20737 */;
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
