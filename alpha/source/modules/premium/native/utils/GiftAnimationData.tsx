// Module ID: 10419
// Function ID: 10420
// Name: GiftAnimationData
// Dependencies: [1391, 8600, 10420, 10421, 10422, 10423, 10424, 10425, 10426, 10427, 10428, 10429, 10430, 10431, 10432, 10433, 10434, 10435, 10436, 10437, 10438, 10439, 10440, 10441, 10442, 10443, 2]
// Exports: getGiftAnimationData, getLottieType

// Module 10419 (GiftAnimationData)
import PremiumConstants from "PremiumConstants" /* 1391 */;
import PremiumGiftingUtils from "PremiumGiftingUtils" /* 8600 */;
import AssetRegistry from "AssetRegistry" /* 10420 */;
import AssetRegistry2 from "AssetRegistry" /* 10421 */;
import AssetRegistry3 from "AssetRegistry" /* 10422 */;
import AssetRegistry4 from "AssetRegistry" /* 10423 */;
import AssetRegistry5 from "AssetRegistry" /* 10424 */;
import AssetRegistry6 from "AssetRegistry" /* 10425 */;
import AssetRegistry7 from "AssetRegistry" /* 10426 */;
import AssetRegistry8 from "AssetRegistry" /* 10427 */;
import AssetRegistry9 from "AssetRegistry" /* 10428 */;
import AssetRegistry10 from "AssetRegistry" /* 10429 */;
import AssetRegistry11 from "AssetRegistry" /* 10430 */;
import AssetRegistry12 from "AssetRegistry" /* 10431 */;
import AssetRegistry13 from "AssetRegistry" /* 10432 */;
import AssetRegistry14 from "AssetRegistry" /* 10433 */;
import AssetRegistry15 from "AssetRegistry" /* 10434 */;
import AssetRegistry16 from "AssetRegistry" /* 10435 */;
import AssetRegistry17 from "AssetRegistry" /* 10436 */;
import AssetRegistry18 from "AssetRegistry" /* 10437 */;
import AssetRegistry19 from "AssetRegistry" /* 10438 */;
import AssetRegistry20 from "AssetRegistry" /* 10439 */;
import AssetRegistry21 from "AssetRegistry" /* 10440 */;
import AssetRegistry22 from "AssetRegistry" /* 10441 */;
import AssetRegistry23 from "AssetRegistry" /* 10442 */;
import AssetRegistry24 from "AssetRegistry" /* 10443 */;
import size from "module_2" /* 2 */;

const PremiumGiftStyles = PremiumConstants.PremiumGiftStyles;
const LottieType = { JSON: 0, [0]: "JSON", LOTTIE: 1, [1]: "LOTTIE" };
const result = size.fileFinishedImporting("modules/premium/native/utils/GiftAnimationData.tsx");

export { LottieType };
export function getLottieType(giftStyle) {
  let _JSON;
  if (giftStyle === PremiumGiftStyles.NITROWEEN_STANDARD) {
    _JSON = obj.LOTTIE;
  } else {
    _JSON = obj.JSON;
  }
  return _JSON;
}
export function getGiftAnimationData(giftStyle, ACTION) {
  if (PremiumGiftStyles.STANDARD_BOX === giftStyle) {
    if (PremiumGiftingUtils.AnimationState.IDLE === ACTION) {
      return AssetRegistry;
    } else if (PremiumGiftingUtils.AnimationState.LOOP === ACTION) {
      return AssetRegistry2;
    } else {
      return AssetRegistry3;
    }
  } else if (PremiumGiftStyles.CAKE === giftStyle) {
    if (PremiumGiftingUtils.AnimationState.IDLE === ACTION) {
      return AssetRegistry4;
    } else if (PremiumGiftingUtils.AnimationState.LOOP === ACTION) {
      return AssetRegistry5;
    } else {
      return AssetRegistry6;
    }
  } else if (PremiumGiftStyles.CHEST === giftStyle) {
    if (PremiumGiftingUtils.AnimationState.IDLE === ACTION) {
      return AssetRegistry7;
    } else if (PremiumGiftingUtils.AnimationState.LOOP === ACTION) {
      return AssetRegistry8;
    } else {
      return AssetRegistry9;
    }
  } else if (PremiumGiftStyles.COFFEE === giftStyle) {
    if (PremiumGiftingUtils.AnimationState.IDLE === ACTION) {
      return AssetRegistry10;
    } else if (PremiumGiftingUtils.AnimationState.LOOP === ACTION) {
      return AssetRegistry11;
    } else {
      return AssetRegistry12;
    }
  } else if (PremiumGiftStyles.SEASONAL_STANDARD_BOX === giftStyle) {
    if (PremiumGiftingUtils.AnimationState.IDLE === ACTION) {
      return AssetRegistry13;
    } else if (PremiumGiftingUtils.AnimationState.LOOP === ACTION) {
      return AssetRegistry14;
    } else {
      return AssetRegistry15;
    }
  } else if (PremiumGiftStyles.SEASONAL_CAKE === giftStyle) {
    if (PremiumGiftingUtils.AnimationState.IDLE === ACTION) {
      return AssetRegistry16;
    } else if (PremiumGiftingUtils.AnimationState.LOOP === ACTION) {
      return AssetRegistry17;
    } else {
      return AssetRegistry18;
    }
  } else if (PremiumGiftStyles.SEASONAL_CHEST === giftStyle) {
    if (PremiumGiftingUtils.AnimationState.IDLE === ACTION) {
      return AssetRegistry19;
    } else if (PremiumGiftingUtils.AnimationState.LOOP === ACTION) {
      return AssetRegistry20;
    } else {
      return AssetRegistry21;
    }
  } else if (PremiumGiftStyles.SEASONAL_COFFEE === giftStyle) {
    if (PremiumGiftingUtils.AnimationState.IDLE === ACTION) {
      return AssetRegistry22;
    } else if (PremiumGiftingUtils.AnimationState.LOOP === ACTION) {
      return AssetRegistry23;
    } else {
      return AssetRegistry24;
    }
  } else {
    if (PremiumGiftStyles.SNOWGLOBE !== giftStyle) {
      if (PremiumGiftStyles.BOX !== giftStyle) {
        const CUP = tmp.CUP;
      }
    }
    const _Error = Error;
    throw Error();
  }
}
