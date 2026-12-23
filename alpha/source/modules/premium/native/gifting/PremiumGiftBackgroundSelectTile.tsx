// Module ID: 14335
// Function ID: 14336
// Name: PremiumGiftBackgroundSelectTile
// Dependencies: [19, 17, 1394, 14336, 21, 14337, 14338, 14339, 14340, 14341, 14342, 14343, 14344, 14345, 5398, 575, 1114, 2999, 6121, 2]
// Exports: default

// Module 14335 (PremiumGiftBackgroundSelectTile)
import nativeDefault from "native" /* 575 */;
import intl3 from "intl" /* 1114 */;
import PremiumConstants from "PremiumConstants" /* 1394 */;
import _modDef2999 from "module_2999" /* 2999 */;
import PremiumGiftingConstants from "PremiumGiftingConstants" /* 14336 */;
import _modDef14337 from "module_14337" /* 14337 */;
import _modDef14338 from "module_14338" /* 14338 */;
import _modDef14339 from "module_14339" /* 14339 */;
import _modDef14340 from "module_14340" /* 14340 */;
import _modDef14341 from "module_14341" /* 14341 */;
import _modDef14342 from "module_14342" /* 14342 */;
import _modDef14343 from "module_14343" /* 14343 */;
import _modDef14344 from "module_14344" /* 14344 */;
import _modDef14345 from "module_14345" /* 14345 */;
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
let obj2 = { uri: _modDef14337 };
GIFT_STYLE_IMG[PremiumGiftStyles.STANDARD_BOX] = obj2;
let obj3 = { uri: _modDef14338 };
GIFT_STYLE_IMG[PremiumGiftStyles.CAKE] = obj3;
let obj4 = { uri: _modDef14339 };
GIFT_STYLE_IMG[PremiumGiftStyles.CHEST] = obj4;
GIFT_STYLE_IMG[PremiumGiftStyles.COFFEE] = { uri: _modDef14340 };
({ uri: _modDef14340 });
GIFT_STYLE_IMG[PremiumGiftStyles.NITROWEEN_STANDARD] = { uri: _modDef14341 };
GIFT_STYLE_IMG[PremiumGiftStyles.SNOWGLOBE] = null;
GIFT_STYLE_IMG[PremiumGiftStyles.BOX] = null;
GIFT_STYLE_IMG[PremiumGiftStyles.CUP] = null;
({ uri: _modDef14341 });
GIFT_STYLE_IMG[PremiumGiftStyles.SEASONAL_CAKE] = { uri: _modDef14342 };
({ uri: _modDef14342 });
GIFT_STYLE_IMG[PremiumGiftStyles.SEASONAL_CHEST] = { uri: _modDef14343 };
({ uri: _modDef14343 });
GIFT_STYLE_IMG[PremiumGiftStyles.SEASONAL_COFFEE] = { uri: _modDef14344 };
({ uri: _modDef14344 });
GIFT_STYLE_IMG[PremiumGiftStyles.SEASONAL_STANDARD_BOX] = { uri: _modDef14345 };
({ uri: _modDef14345 });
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
    items[1] = metroRequire(tmp8(6121), obj4);
    tmp4Result = tmp4(tmp5, obj);
  }
  return tmp4Result;
};
export { GIFT_STYLE_IMG };
