// Module ID: 14997
// Function ID: 14998
// Name: useShopGiftIconTrinketAnimationUrl
// Dependencies: [10509, 9727, 2161, 2]
// Exports: useShopGiftIconTrinketAnimationUrl

// Module 14997 (useShopGiftIconTrinketAnimationUrl)
import MarketingSurfaceType from "MarketingSurfaceType" /* 9727 */;
import usePromotionMarketingSurface from "usePromotionMarketingSurface" /* 10509 */;
import size from "module_2" /* 2 */;

let tmp;
const StringUtils = tmp(2161);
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
