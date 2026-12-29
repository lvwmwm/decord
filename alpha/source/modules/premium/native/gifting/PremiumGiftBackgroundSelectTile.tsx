// Module ID: 14412
// Function ID: 14413
// Name: PremiumGiftBackgroundSelectTile
// Dependencies: [19, 17, 1394, 14413, 21, 14414, 14415, 14416, 14417, 14418, 14419, 14420, 14421, 14422, 5398, 575, 1114, 2999, 6122, 2]
// Exports: default

// Module 14412 (PremiumGiftBackgroundSelectTile)
import nativeDefault from "native" /* 575 */;
import intl3 from "intl" /* 1114 */;
import PremiumConstants from "PremiumConstants" /* 1394 */;
import _modDef2999 from "module_2999" /* 2999 */;
import PremiumGiftingConstants from "PremiumGiftingConstants" /* 14413 */;
import _modDef14414 from "module_14414" /* 14414 */;
import _modDef14415 from "module_14415" /* 14415 */;
import _modDef14416 from "module_14416" /* 14416 */;
import _modDef14417 from "module_14417" /* 14417 */;
import _modDef14418 from "module_14418" /* 14418 */;
import _modDef14419 from "module_14419" /* 14419 */;
import _modDef14420 from "module_14420" /* 14420 */;
import _modDef14421 from "module_14421" /* 14421 */;
import _modDef14422 from "module_14422" /* 14422 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5398 */;
import size_mod from "module_2" /* 2 */;

let c3;
let closure_4;
let metroImportDefault;
let metroRequire;
({ View: c3, Pressable: closure_4 } = react_native);
const PremiumGiftStyles = PremiumConstants.PremiumGiftStyles;
const GIFT_STYLE_DESCRIPTIONS = PremiumGiftingConstants.GIFT_STYLE_DESCRIPTIONS;
({ jsx: metroRequire, jsxs: metroImportDefault } = Fragment);
const GIFT_STYLE_IMG = {};
let obj2 = { uri: _modDef14414 };
GIFT_STYLE_IMG[PremiumGiftStyles.STANDARD_BOX] = obj2;
let obj3 = { uri: _modDef14415 };
GIFT_STYLE_IMG[PremiumGiftStyles.CAKE] = obj3;
let obj4 = { uri: _modDef14416 };
GIFT_STYLE_IMG[PremiumGiftStyles.CHEST] = obj4;
GIFT_STYLE_IMG[PremiumGiftStyles.COFFEE] = { uri: _modDef14417 };
({ uri: _modDef14417 });
GIFT_STYLE_IMG[PremiumGiftStyles.NITROWEEN_STANDARD] = { uri: _modDef14418 };
GIFT_STYLE_IMG[PremiumGiftStyles.SNOWGLOBE] = null;
GIFT_STYLE_IMG[PremiumGiftStyles.BOX] = null;
GIFT_STYLE_IMG[PremiumGiftStyles.CUP] = null;
({ uri: _modDef14418 });
GIFT_STYLE_IMG[PremiumGiftStyles.SEASONAL_CAKE] = { uri: _modDef14419 };
({ uri: _modDef14419 });
GIFT_STYLE_IMG[PremiumGiftStyles.SEASONAL_CHEST] = { uri: _modDef14420 };
({ uri: _modDef14420 });
GIFT_STYLE_IMG[PremiumGiftStyles.SEASONAL_COFFEE] = { uri: _modDef14421 };
({ uri: _modDef14421 });
GIFT_STYLE_IMG[PremiumGiftStyles.SEASONAL_STANDARD_BOX] = { uri: _modDef14422 };
({ uri: _modDef14422 });
let closure_9 = createStyles.createStyles((arg0) => {
  let num;
  let size1;
  size = { width: 78, height: 44, justifyContent: "center", marginEnd: nativeDefault.space.PX_8, marginStart: num };
  num = 0;
  if (0 === arg0) {
    num = 20;
  }
  const obj = { container: size, selected: size1, image: { width: 72, height: 38, alignSelf: "center" } };
  size1 = { position: "absolute", borderColor: tmp(575).colors.TEXT_BRAND, borderRadius: tmp(575).radii.sm, borderWidth: 2, flex: 1, width: 78, height: 44 };
  return obj;
});
let size = size_mod;
const result = size.fileFinishedImporting("modules/premium/native/gifting/PremiumGiftBackgroundSelectTile.tsx");

export default function GiftBackgroundSelectTile(onPress) {
  let formatToPlainString;
  let giftStyle;
  let intl2;
  let items;
  let obj;
  let obj2;
  let prop;
  let selected;
  ({ selected, giftStyle } = onPress);
  onPress = onPress.onPress;
  const tmp = closure_9(onPress.index);
  let tmp4Result = null;
  if (null != obj[giftStyle]) {
    obj = { "aria-label": formatToPlainString(prop, obj2), "aria-selected": selected, style: tmp.container, onPress, children: items };
    const intl = intl3.intl;
    formatToPlainString = intl.formatToPlainString;
    obj2 = { giftStyle: intl2.string(GIFT_STYLE_DESCRIPTIONS[giftStyle]) };
    prop = _modDef2999["+utqaz"];
    intl2 = intl3.intl;
    const tmp4 = metroImportDefault;
    const tmp5 = React3;
    const tmp8 = importDefault;
    if (selected) {
      const obj3 = { style: tmp.selected };
      selected = metroRequire(_false, obj3);
    }
    items = [selected, ];
    const obj4 = { resizeMode: "contain", style: tmp.image, source: obj[giftStyle] };
    items[1] = metroRequire(tmp8(6122), obj4);
    tmp4Result = tmp4(tmp5, obj);
  }
  return tmp4Result;
};
export { GIFT_STYLE_IMG };
