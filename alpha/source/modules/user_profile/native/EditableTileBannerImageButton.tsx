// Module ID: 16593
// Function ID: 16594
// Name: EditableTileBannerImageButton
// Dependencies: [19, 17, 5243, 21, 1089, 575, 504, 5066, 16594, 16585, 1113, 5958, 1416, 2]
// Exports: default

// Module 16593 (EditableTileBannerImageButton)
import Fragment from "Fragment" /* 21 */;
import get_initialized from "get initialized" /* 504 */;
import nativeDefault from "native" /* 575 */;
import intl2 from "intl" /* 1113 */;
import AvatarUtils from "AvatarUtils" /* 1416 */;
import UserSettings from "UserSettings" /* 5066 */;
import UserProfileEditableTileBaseDefault from "UserProfileEditableTileBase" /* 16585 */;
import useDesaturatedUserColorValueDefault from "useDesaturatedUserColorValue" /* 16594 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import AccessibilityStore from "AccessibilityStore" /* 5243 */;
import ColorUtils from "utils/ColorUtils" /* 1089 */;
import size from "module_2" /* 2 */;

let c3;
let closure_4;
let tmp8;
const FastImageDefault = tmp8(5958);
({ StyleSheet: c3, View: closure_4 } = react_native);
const jsx = Fragment.jsx;
let closure_7 = ColorUtils.hex2int(nativeDefault.unsafe_rawColors.PRIMARY_800);
const result = size.fileFinishedImporting("modules/user_profile/native/EditableTileBannerImageButton.tsx");

export default function EditableTileBannerImageButtonBase(displayProfile) {
  let accessibilityValue;
  let bannerChange;
  let disabled;
  let items1;
  let onPress;
  let tmp9Result;
  let tmpResult;
  let useReducedMotion;
  displayProfile = displayProfile.displayProfile;
  ({ bannerChange, accessibilityValue, onPress, disabled } = displayProfile);
  const items = [AccessibilityStore];
  const obj = get_initialized;
  const stateFromStores = obj.useStateFromStores(items, () => useReducedMotion.useReducedMotion);
  const GifAutoPlay = UserSettings.GifAutoPlay;
  let previewBanner;
  if (displayProfile != null) {
    let tmp6 = !stateFromStores;
    const getPreviewBanner = displayProfile.getPreviewBanner;
    if (!stateFromStores) {
      tmp6 = tmp4;
    }
    previewBanner = getPreviewBanner(bannerChange, tmp6, 600);
  }
  let primaryColor;
  if (displayProfile != null) {
    primaryColor = displayProfile.primaryColor;
  }
  if (primaryColor == null) {
    primaryColor = closure_7;
  }
  const hex = useDesaturatedUserColorValueDefault(primaryColor).hex;
  UserProfileEditableTileBaseDefault;
  const intl = tmp(1113).intl;
  if (null != previewBanner) {
    const obj3 = { source: tmpResult.makeSource(previewBanner), style: _false.absoluteFill, resizeMode: "cover" };
    const tmp8Result = FastImageDefault;
    tmpResult = AvatarUtils;
    tmp9Result = tmp9(tmp8Result, obj3);
  } else {
    const obj4 = { style: items1 };
    items1 = [_false.absoluteFill, ];
    const obj5 = { backgroundColor: hex };
    items1[1] = obj5;
    tmp9Result = tmp9(React3, obj4);
  }
  return <tmp10 onPress={onPress} disabled={disabled} accessibilityLabel={intl.string(intl2.t.yiRnNO)} accessibilityValue={accessibilityValue}>{tmp9Result}</tmp10>;
};
