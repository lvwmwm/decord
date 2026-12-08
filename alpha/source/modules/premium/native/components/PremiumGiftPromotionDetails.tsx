// Module ID: 10446
// Function ID: 10447
// Name: PremiumGiftPromotionDetails
// Dependencies: [19, 17, 5190, 21, 575, 5189, 5711, 504, 5907, 2117, 8724, 6766, 2]
// Exports: PremiumGiftPromotionCollectibleRewardDetails, default

// Module 10446 (PremiumGiftPromotionDetails)
import get_initialized from "get initialized" /* 504 */;
import nativeDefault from "native" /* 575 */;
import CollectiblesItemType from "CollectiblesItemType" /* 2117 */;
import Text_Text from "Text/Text" /* 5711 */;
import FastImageDefault from "FastImage" /* 5907 */;
import SKUPreview from "SKUPreview" /* 8724 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import AccessibilityStore from "AccessibilityStore" /* 5190 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5189 */;
import size_mod from "module_2" /* 2 */;

let closure_4;
let hasOwnProperty;
let metroImportAll;
let metroImportDefault;
function PremiumGiftPromotionDetailsBase(arg0) {
  let graphic;
  let items;
  let items1;
  let items2;
  let style;
  let subtitle;
  let subtitleColor;
  let subtitleVariant;
  let title;
  let titleColor;
  let titleVariant;
  let topContent;
  ({ titleVariant, titleColor, subtitleVariant, subtitleColor } = arg0);
  ({ style, graphic, topContent, title, subtitle } = arg0);
  const tmp = closure_10();
  const obj = { style: items, children: items1 };
  items = [tmp.container, style];
  items1 = [graphic, ];
  const obj2 = { style: tmp.textContainer, children: items2 };
  items2 = [topContent, , ];
  const Text = Text_Text.Text;
  if (titleVariant == null) {
    titleVariant = "body-md/semibold";
  }
  const obj3 = { variant: titleVariant, color: titleColor, children: title };
  if (titleColor == null) {
    titleColor = "text-default";
  }
  items2[1] = metroImportDefault(Text, obj3);
  const Text2 = Text_Text.Text;
  if (subtitleVariant == null) {
    subtitleVariant = "body-sm/medium";
  }
  const obj4 = { variant: subtitleVariant, color: subtitleColor, children: subtitle };
  if (subtitleColor == null) {
    subtitleColor = "text-subtle";
  }
  items2[2] = metroImportDefault(Text2, obj4);
  items1[1] = metroImportAll(hasOwnProperty, obj2);
  return metroImportAll(hasOwnProperty, obj);
}
function AnimatedImage(shouldAnimate) {
  let imageUrl;
  let style;
  let useReducedMotion;
  let flag = shouldAnimate.shouldAnimate;
  ({ imageUrl, style } = shouldAnimate);
  if (flag === undefined) {
    flag = true;
  }
  const items = [AccessibilityStore];
  const obj = get_initialized;
  const stateFromStores = obj.useStateFromStores(items, () => useReducedMotion.useReducedMotion);
  const obj2 = { style, resizeMode: "contain", source: { uri: imageUrl }, enableAnimation: flag };
  const tmp2 = metroImportDefault;
  const tmp3 = FastImageDefault;
  if (flag) {
    flag = !stateFromStores;
  }
  return tmp2(tmp3, obj2);
}
({ StyleSheet: closure_4, View: hasOwnProperty } = react_native);
({ jsx: metroImportDefault, jsxs: metroImportAll } = Fragment);
const PX_40 = nativeDefault.space.PX_40;
let createStyles = createStyles_mod;
let closure_10 = createStyles.createStyles(() => {
  const obj = { container: { flexDirection: "row", alignItems: "flex-start", gap: nativeDefault.space.PX_12 }, image: size, textContainer: { flex: 1, alignSelf: "center" } };
  ({ flexDirection: "row", alignItems: "flex-start", gap: nativeDefault.space.PX_12 });
  size = { width: 64, height: 64, borderRadius: nativeDefault.radii.xs };
  return obj;
});
createStyles = createStyles_mod;
let closure_13 = createStyles.createStyles((width) => {
  let obj3;
  const obj = { preview: size, lockedOverlay: obj3 };
  size = { width, height: width, borderRadius: nativeDefault.radii.xs, backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE, border: { borderBottomColor: nativeDefault.colors.BORDER_SUBTLE, borderBottomWidth: 1 }, overflow: "hidden" };
  obj3 = { alignItems: "center", justifyContent: "center", backgroundColor: nativeDefault.colors.BACKGROUND_SCRIM };
  ({ borderBottomColor: nativeDefault.colors.BORDER_SUBTLE, borderBottomWidth: 1 });
  const merged = Object.assign(absoluteFillObject.absoluteFillObject);
  return obj;
});
let size = size_mod;
const result = size.fileFinishedImporting("modules/premium/native/components/PremiumGiftPromotionDetails.tsx");

export default function PremiumGiftPromotionDetails(imageUrl) {
  imageUrl = imageUrl.imageUrl;
  const shouldAnimate = imageUrl.shouldAnimate;
  const merged = Object.assign(imageUrl, Object.assign({ imageUrl: 0, shouldAnimate: 0 }));
  let tmp3Result = null != imageUrl;
  const tmp4 = PremiumGiftPromotionDetailsBase;
  if (tmp3Result) {
    const obj = { style: tmp2.image, imageUrl, shouldAnimate };
    tmp3Result = tmp3(AnimatedImage, obj);
  }
  const obj2 = { graphic: tmp3Result };
  const merged1 = Object.assign(merged);
  return metroImportDefault(tmp4, obj2);
};
export function PremiumGiftPromotionCollectibleRewardDetails(product) {
  let LockIcon;
  let items1;
  let obj4;
  let rounded;
  product = product.product;
  require = product;
  let previewSize = product.previewSize;
  if (previewSize === undefined) {
    previewSize = PX_40;
  }
  let flag = product.isLocked;
  if (flag === undefined) {
    flag = false;
  }
  const merged = Object.assign(product, Object.assign({ product: 0, previewSize: 0, isLocked: 0 }));
  const tmp2 = closure_13(previewSize);
  const items = [product];
  const memo = react.useMemo(() => {
    if (null != require) {
      if (0 !== require.items.length) {
        let obj;
        if (require.type === CollectiblesItemType.CollectiblesItemType.BUNDLE) {
          const obj3 = { type: "bundle", items: null, previewAssets: null };
          ({ items: obj2.items, previewAssets: obj2.previewAssets } = require);
          obj = obj3;
        } else {
          obj = { type: "single", item: require.items[0] };
        }
        return obj;
      }
    }
  }, items);
  let tmp7Result = null != memo;
  const tmp5 = PremiumGiftPromotionDetailsBase;
  if (tmp7Result) {
    let obj = { style: tmp2.preview, children: items1 };
    const obj2 = { collectiblesItemData: memo, size: rounded };
    const CollectiblesPreview = SKUPreview.CollectiblesPreview;
    const tmp7 = closure_8;
    if ("bundle" === memo.type) {
      const _Math2 = Math;
      rounded = Math.floor(1.2 * previewSize);
    } else {
      rounded = previewSize;
      if (memo.item.type === CollectiblesItemType.CollectiblesItemType.AVATAR_DECORATION) {
        const _Math = Math;
        rounded = Math.floor(1.5 * previewSize);
      }
    }
    items1 = [closure_7(CollectiblesPreview, obj2), ];
    if (flag) {
      let obj3 = { style: tmp2.lockedOverlay, children: closure_7(LockIcon, obj4) };
      obj4 = { size: "xs", color: nativeDefault.colors.ICON_OVERLAY_LIGHT };
      LockIcon = tmp9(6766).LockIcon;
      flag = tmp4(tmp8, obj3);
    }
    items1[1] = flag;
    tmp7Result = tmp7(tmp8, obj);
  }
  const obj5 = { graphic: tmp7Result };
  const merged1 = Object.assign(merged);
  return closure_7(tmp5, obj5);
}
