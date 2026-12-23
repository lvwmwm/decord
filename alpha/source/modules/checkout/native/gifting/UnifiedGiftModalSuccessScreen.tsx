// Module ID: 14332
// Function ID: 14333
// Name: UnifiedGiftModalSuccessScreen
// Dependencies: [32, 19, 17, 1071, 21, 5396, 575, 14333, 5971, 14344, 2128, 8439, 5955, 6119, 5923, 1114, 5938, 2]
// Exports: default

// Module 14332 (UnifiedGiftModalSuccessScreen)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import Constants from "Constants" /* 1071 */;
import asyncRequire from "asyncRequire" /* 2128 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5971 */;
import openUserSettings from "openUserSettings" /* 8439 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5396 */;
import size from "module_2" /* 2 */;

let dependencyMap;

let metroImportAll;
let metroImportDefault;
let obj2;
let obj3;
let obj4;
let obj5;
let obj6;
const View = react_native.View;
const UserSettingsSections = Constants.UserSettingsSections;
({ jsx: metroImportDefault, jsxs: metroImportAll } = Fragment);
let createStyles = createStyles_mod;
let obj = { alertContainer: obj2, image: { position: "relative", top: -50 }, imageLoading: obj3, art: { width: 216, height: 115 }, artLoading: obj4, title: obj5, description: obj6 };
obj2 = { paddingHorizontal: nativeDefault.space.PX_24, paddingBottom: nativeDefault.space.PX_24, alignItems: "center" };
createStyles = createStyles.createStyles;
obj3 = { borderRadius: nativeDefault.radii.sm, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOW };
obj4 = { borderRadius: nativeDefault.radii.sm, backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE };
obj5 = { marginTop: -nativeDefault.space.PX_24, marginBottom: nativeDefault.space.PX_8 };
obj6 = { marginBottom: nativeDefault.space.PX_24 };
let closure_9 = createStyles(obj);
const result = size.fileFinishedImporting("modules/checkout/native/gifting/UnifiedGiftModalSuccessScreen.tsx");

export default function UnifiedGiftModalSuccessScreen(giftBadgeProgress) {
  let _undefined;
  let c2;
  let cpT0Cq;
  let intl;
  let intl2;
  let items3;
  let items4;
  let obj3;
  let string;
  let tmp10Result;
  let tmp3;
  giftBadgeProgress = giftBadgeProgress.giftBadgeProgress;
  const onClose = giftBadgeProgress.onClose;
  dependencyMap = undefined;
  const giftStyle = giftBadgeProgress.giftStyle;
  const tmp = closure_9();
  const tmp2 = _slicedToArray(react.useState(false), 2);
  [tmp3, c2] = tmp2;
  const tmp6 = giftBadgeProgress(14333).GIFT_STYLE_IMG[giftStyle];
  const items = [giftBadgeProgress, onClose];
  const callback = react.useCallback(() => {
    onClose();
    if (null != giftBadgeProgress) {
      const obj2 = { giftBadgeProgress: tmp2 };
      const obj = ModalActionCreatorsDefault;
      obj.pushLazy(asyncRequire(14344, dependencyMap.paths), obj2, "collectibles_shop_gift_badge_modal");
    }
  }, items);
  const items1 = [onClose];
  const callback1 = react.useCallback(() => {
    onClose();
    const obj = openUserSettings;
    const obj2 = { screen: UserSettingsSections.PREMIUM_GIFTING, params: {} };
    obj.openUserSettings(obj2);
  }, items1);
  let obj = { onClose: callback, noDefaultButtons: true, style: tmp.alertContainer, children: items4 };
  let tmp13Result = null != tmp6;
  const tmp10 = onClose;
  const tmp11 = onClose(5955);
  const tmp9 = closure_8;
  if (tmp13Result) {
    const items2 = [tmp.image, ];
    let imageLoading = !tmp3;
    const tmp14 = View;
    if (!tmp3) {
      imageLoading = tmp.imageLoading;
    }
    let obj2 = { style: items2, children: closure_7(tmp10Result, obj3) };
    items2[1] = imageLoading;
    obj3 = {
      source: tmp6,
      style: items3,
      fadeDuration: 0,
      onLoad() {
          return _undefined(true);
        }
    };
    items3 = [tmp.art, ];
    let artLoading = !tmp3;
    tmp10Result = tmp10(6119);
    if (!tmp3) {
      artLoading = tmp.artLoading;
    }
    items3[1] = artLoading;
    tmp13Result = tmp13(tmp14, obj2);
  }
  items4 = [tmp13Result, , , ];
  const obj4 = { variant: "heading-lg/semibold", style: tmp.title, children: intl.string(giftBadgeProgress(1114).t.MqZXbv) };
  const Text = tmp4(5923).Text;
  intl = tmp4(1114).intl;
  items4[1] = closure_7(Text, obj4);
  const obj5 = { variant: "body-md/medium", style: tmp.description, children: intl2.format(giftBadgeProgress(1114).t.YS2J4S, { onClick: callback1 }) };
  const Text2 = tmp4(5923).Text;
  intl2 = tmp4(1114).intl;
  items4[2] = closure_7(Text2, obj5);
  const obj6 = { onPress: callback, text: string(cpT0Cq), textVariant: "body-md/semibold", grow: true };
  const BaseTextButton = tmp4(5938).BaseTextButton;
  const intl3 = tmp4(1114).intl;
  string = intl3.string;
  const tmp16 = closure_7;
  if (null != giftBadgeProgress) {
    cpT0Cq = tmp4(1114).t.PDTjLN;
  } else {
    cpT0Cq = tmp4(1114).t.cpT0Cq;
  }
  items4[3] = tmp16(BaseTextButton, obj6);
  return tmp9(tmp11, obj);
};
