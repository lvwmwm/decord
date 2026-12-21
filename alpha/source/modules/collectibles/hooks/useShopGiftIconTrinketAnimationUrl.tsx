// Module ID: 15145
// Function ID: 15146
// Name: useShopGiftIconTrinketAnimationUrl
// Dependencies: [10500, 9715, 2161, 2]
// Exports: useShopGiftIconTrinketAnimationUrl

// Module 15145 (useShopGiftIconTrinketAnimationUrl)
import MarketingSurfaceType from "MarketingSurfaceType" /* 9715 */;
import usePromotionMarketingSurface from "usePromotionMarketingSurface" /* 10500 */;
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
