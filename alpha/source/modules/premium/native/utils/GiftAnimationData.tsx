// Module ID: 10671
// Function ID: 10672
// Name: GiftAnimationData
// Dependencies: [1393, 8734, 10672, 10673, 10674, 10675, 10676, 10677, 10678, 10679, 10680, 10681, 10682, 10683, 10684, 10685, 10686, 10687, 10688, 10689, 10690, 10691, 10692, 10693, 10694, 10695, 2]
// Exports: getGiftAnimationData, getLottieType

// Module 10671 (GiftAnimationData)
import PremiumConstants from "PremiumConstants" /* 1393 */;
import PremiumGiftingUtils from "PremiumGiftingUtils" /* 8734 */;
import AssetRegistry from "AssetRegistry" /* 10672 */;
import AssetRegistry2 from "AssetRegistry" /* 10673 */;
import AssetRegistry3 from "AssetRegistry" /* 10674 */;
import AssetRegistry4 from "AssetRegistry" /* 10675 */;
import AssetRegistry5 from "AssetRegistry" /* 10676 */;
import AssetRegistry6 from "AssetRegistry" /* 10677 */;
import AssetRegistry7 from "AssetRegistry" /* 10678 */;
import AssetRegistry8 from "AssetRegistry" /* 10679 */;
import AssetRegistry9 from "AssetRegistry" /* 10680 */;
import AssetRegistry10 from "AssetRegistry" /* 10681 */;
import AssetRegistry11 from "AssetRegistry" /* 10682 */;
import AssetRegistry12 from "AssetRegistry" /* 10683 */;
import AssetRegistry13 from "AssetRegistry" /* 10684 */;
import AssetRegistry14 from "AssetRegistry" /* 10685 */;
import AssetRegistry15 from "AssetRegistry" /* 10686 */;
import AssetRegistry16 from "AssetRegistry" /* 10687 */;
import AssetRegistry17 from "AssetRegistry" /* 10688 */;
import AssetRegistry18 from "AssetRegistry" /* 10689 */;
import AssetRegistry19 from "AssetRegistry" /* 10690 */;
import AssetRegistry20 from "AssetRegistry" /* 10691 */;
import AssetRegistry21 from "AssetRegistry" /* 10692 */;
import AssetRegistry22 from "AssetRegistry" /* 10693 */;
import AssetRegistry23 from "AssetRegistry" /* 10694 */;
import AssetRegistry24 from "AssetRegistry" /* 10695 */;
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
