// Module ID: 14956
// Function ID: 14957
// Name: useShopGiftIconTrinketAnimationUrl
// Dependencies: [10499, 9717, 2160, 2]
// Exports: useShopGiftIconTrinketAnimationUrl

// Module 14956 (useShopGiftIconTrinketAnimationUrl)
import MarketingSurfaceType from "MarketingSurfaceType" /* 9717 */;
import usePromotionMarketingSurface from "usePromotionMarketingSurface" /* 10499 */;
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
