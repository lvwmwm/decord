// Module ID: 15028
// Function ID: 15029
// Name: useShopGiftIconTrinketAnimationUrl
// Dependencies: [10527, 9743, 2161, 2]
// Exports: useShopGiftIconTrinketAnimationUrl

// Module 15028 (useShopGiftIconTrinketAnimationUrl)
import MarketingSurfaceType from "MarketingSurfaceType" /* 9743 */;
import usePromotionMarketingSurface from "usePromotionMarketingSurface" /* 10527 */;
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
