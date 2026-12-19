// Module ID: 10589
// Function ID: 10590
// Name: useShouldShowGiftingPromotionDeco
// Dependencies: [1393, 10561, 2]
// Exports: default

// Module 10589 (useShouldShowGiftingPromotionDeco)
import PremiumConstants from "PremiumConstants" /* 1393 */;
import NativeGiftContext from "NativeGiftContext" /* 10561 */;
import size from "module_2" /* 2 */;

const PremiumTypes = PremiumConstants.PremiumTypes;
const result = size.fileFinishedImporting("modules/premium/gifting/native/hooks/useShouldShowGiftingPromotionDeco.tsx");

export default function useShouldShowGiftingPromotionDeco(arg0) {
  let tmp4;
  const obj = NativeGiftContext;
  const nativeGiftContext = obj.useNativeGiftContext();
  const claimableRewards = nativeGiftContext.claimableRewards;
  if (null != arg0) {
    tmp4 = arg0 === PremiumTypes.TIER_2;
  } else {
    tmp4 = tmp2 === PremiumTypes.TIER_2;
  }
  return null != claimableRewards && claimableRewards.length > 0 && tmp4;
};
