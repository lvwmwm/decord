// Module ID: 15262
// Function ID: 15263
// Name: useShopGiftIconMarketing
// Dependencies: [10614, 9829, 2162, 2]
// Exports: useShopGiftIconMarketing

// Module 15262 (useShopGiftIconMarketing)
import StringUtils from "StringUtils" /* 2162 */;
import MarketingSurfaceType from "MarketingSurfaceType" /* 9829 */;
import usePromotionMarketingSurface from "usePromotionMarketingSurface" /* 10614 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/collectibles/hooks/useShopGiftIconMarketing.tsx");

export function useShopGiftIconMarketing() {
  let tmp10;
  let tmp9;
  const obj = usePromotionMarketingSurface;
  const promotionMarketingSurface = obj.usePromotionMarketingSurface(MarketingSurfaceType.MarketingSurfaceType.SHOP_GIFT_ICON);
  let surface;
  if (promotionMarketingSurface != null) {
    surface = promotionMarketingSurface.surface;
  }
  let trinketAnimation;
  if (surface != null) {
    trinketAnimation = surface.trinketAnimation;
  }
  let gradient;
  if (surface != null) {
    gradient = surface.gradient;
  }
  let tooltipText;
  if (surface != null) {
    tooltipText = surface.tooltipText;
  }
  let tmp8 = null;
  const tmpResult = StringUtils;
  if (!tmpResult.isNullOrEmpty(trinketAnimation)) {
    tmp8 = trinketAnimation;
  }
  const obj2 = { trinketAnimationUrl: tmp8, gradient: tmp9, tooltipText: tmp10 };
  tmp9 = null;
  if (null != gradient) {
    tmp9 = null;
    if (gradient.colors.length >= 2) {
      tmp9 = gradient;
    }
  }
  tmp10 = null;
  const tmpResult2 = StringUtils;
  if (!tmpResult2.isNullOrEmpty(tooltipText)) {
    tmp10 = tooltipText;
  }
  return obj2;
}
