// Module ID: 10529
// Function ID: 10530
// Name: GiftAnimationData
// Dependencies: [1391, 8596, 10530, 10531, 10532, 10533, 10534, 10535, 10536, 10537, 10538, 10539, 10540, 10541, 10542, 10543, 10544, 10545, 10546, 10547, 10548, 10549, 10550, 10551, 10552, 10553, 2]
// Exports: getGiftAnimationData, getLottieType

// Module 10529 (GiftAnimationData)
import PremiumConstants from "PremiumConstants" /* 1391 */;
import PremiumGiftingUtils from "PremiumGiftingUtils" /* 8596 */;
import AssetRegistry from "AssetRegistry" /* 10530 */;
import AssetRegistry2 from "AssetRegistry" /* 10531 */;
import AssetRegistry3 from "AssetRegistry" /* 10532 */;
import AssetRegistry4 from "AssetRegistry" /* 10533 */;
import AssetRegistry5 from "AssetRegistry" /* 10534 */;
import AssetRegistry6 from "AssetRegistry" /* 10535 */;
import AssetRegistry7 from "AssetRegistry" /* 10536 */;
import AssetRegistry8 from "AssetRegistry" /* 10537 */;
import AssetRegistry9 from "AssetRegistry" /* 10538 */;
import AssetRegistry10 from "AssetRegistry" /* 10539 */;
import AssetRegistry11 from "AssetRegistry" /* 10540 */;
import AssetRegistry12 from "AssetRegistry" /* 10541 */;
import AssetRegistry13 from "AssetRegistry" /* 10542 */;
import AssetRegistry14 from "AssetRegistry" /* 10543 */;
import AssetRegistry15 from "AssetRegistry" /* 10544 */;
import AssetRegistry16 from "AssetRegistry" /* 10545 */;
import AssetRegistry17 from "AssetRegistry" /* 10546 */;
import AssetRegistry18 from "AssetRegistry" /* 10547 */;
import AssetRegistry19 from "AssetRegistry" /* 10548 */;
import AssetRegistry20 from "AssetRegistry" /* 10549 */;
import AssetRegistry21 from "AssetRegistry" /* 10550 */;
import AssetRegistry22 from "AssetRegistry" /* 10551 */;
import AssetRegistry23 from "AssetRegistry" /* 10552 */;
import AssetRegistry24 from "AssetRegistry" /* 10553 */;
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
