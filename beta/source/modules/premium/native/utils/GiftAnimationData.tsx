// Module ID: 10775
// Function ID: 10776
// Name: GiftAnimationData
// Dependencies: [1394, 8825, 10776, 10777, 10778, 10779, 10780, 10781, 10782, 10783, 10784, 10785, 10786, 10787, 10788, 10789, 10790, 10791, 10792, 10793, 10794, 10795, 10796, 10797, 10798, 10799, 2]
// Exports: getGiftAnimationData, getLottieType

// Module 10775 (GiftAnimationData)
import PremiumConstants from "PremiumConstants" /* 1394 */;
import PremiumGiftingUtils from "PremiumGiftingUtils" /* 8825 */;
import AssetRegistry from "AssetRegistry" /* 10776 */;
import AssetRegistry2 from "AssetRegistry" /* 10777 */;
import AssetRegistry3 from "AssetRegistry" /* 10778 */;
import AssetRegistry4 from "AssetRegistry" /* 10779 */;
import AssetRegistry5 from "AssetRegistry" /* 10780 */;
import AssetRegistry6 from "AssetRegistry" /* 10781 */;
import AssetRegistry7 from "AssetRegistry" /* 10782 */;
import AssetRegistry8 from "AssetRegistry" /* 10783 */;
import AssetRegistry9 from "AssetRegistry" /* 10784 */;
import AssetRegistry10 from "AssetRegistry" /* 10785 */;
import AssetRegistry11 from "AssetRegistry" /* 10786 */;
import AssetRegistry12 from "AssetRegistry" /* 10787 */;
import AssetRegistry13 from "AssetRegistry" /* 10788 */;
import AssetRegistry14 from "AssetRegistry" /* 10789 */;
import AssetRegistry15 from "AssetRegistry" /* 10790 */;
import AssetRegistry16 from "AssetRegistry" /* 10791 */;
import AssetRegistry17 from "AssetRegistry" /* 10792 */;
import AssetRegistry18 from "AssetRegistry" /* 10793 */;
import AssetRegistry19 from "AssetRegistry" /* 10794 */;
import AssetRegistry20 from "AssetRegistry" /* 10795 */;
import AssetRegistry21 from "AssetRegistry" /* 10796 */;
import AssetRegistry22 from "AssetRegistry" /* 10797 */;
import AssetRegistry23 from "AssetRegistry" /* 10798 */;
import AssetRegistry24 from "AssetRegistry" /* 10799 */;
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
