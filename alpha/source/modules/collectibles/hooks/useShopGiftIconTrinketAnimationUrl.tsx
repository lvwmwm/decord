// Module ID: 14954
// Function ID: 14955
// Name: useShopGiftIconTrinketAnimationUrl
// Dependencies: [10497, 9715, 2160, 2]
// Exports: useShopGiftIconTrinketAnimationUrl

// Module 14954 (useShopGiftIconTrinketAnimationUrl)
import MarketingSurfaceType from "MarketingSurfaceType" /* 9715 */;
import usePromotionMarketingSurface from "usePromotionMarketingSurface" /* 10497 */;
import size from "module_2" /* 2 */;

let tmp;
const StringUtils = tmp(2160);
const result = size.fileFinishedImporting("modules/collectibles/hooks/useShopGiftIconTrinketAnimationUrl.tsx");

export function useShopGiftIconTrinketAnimationUrl() {
  const obj = usePromotionMarketingSurface;
  const promotionMarketingSurface = obj.usePromotionMarketingSurface(MarketingSurfaceType.MarketingSurfaceType.SHOP_GIFT_ICON);
  let trinketAnimation;
  if (promotionMarketingSurface != null) {
    trinketAnimation = promotionMarketingSurface.surface.trinketAnimation;
  }
  let tmp5 = null;
  const tmpResult = StringUtils;
  if (!tmpResult.isNullOrEmpty(trinketAnimation)) {
    tmp5 = trinketAnimation;
  }
  return tmp5;
}
