// Module ID: 20943
// Function ID: 20944
// Name: PreviewableListingImageUtil
// Dependencies: [20944, 2]
// Exports: getSource

// Module 20943 (PreviewableListingImageUtil)
import ListingImageUtilAll from "ListingImageUtil" /* 20944 */;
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
