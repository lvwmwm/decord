// Module ID: 16756
// Function ID: 16757
// Name: EditableTileBannerImageButton
// Dependencies: [19, 17, 5316, 21, 504, 5143, 16745, 1114, 6042, 1418, 1089, 2]
// Exports: default

// Module 16756 (EditableTileBannerImageButton)
import Fragment from "Fragment" /* 21 */;
import get_initialized from "get initialized" /* 504 */;
import utils_ColorUtils from "utils/ColorUtils" /* 1089 */;
import intl2 from "intl" /* 1114 */;
import AvatarUtils from "AvatarUtils" /* 1418 */;
import UserSettings from "UserSettings" /* 5143 */;
import UserProfileEditableTileBaseDefault from "UserProfileEditableTileBase" /* 16745 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import AccessibilityStore from "AccessibilityStore" /* 5316 */;
import size from "module_2" /* 2 */;

let c3;
let closure_4;
let tmp8;
const FastImageDefault = tmp8(6042);
({ StyleSheet: c3, View: closure_4 } = react_native);
const jsx = Fragment.jsx;
const result = size.fileFinishedImporting("modules/user_profile/native/EditableTileBannerImageButton.tsx");

export default function EditableTileBannerImageButtonBase(displayProfile) {
  let accessibilityValue;
  let bannerChange;
  let bannerColor;
  let disabled;
  let items1;
  let onPress;
  let tmp7Result;
  let tmpResult;
  let tmpResult2;
  let useReducedMotion;
  displayProfile = displayProfile.displayProfile;
  ({ bannerChange, bannerColor, accessibilityValue, onPress, disabled } = displayProfile);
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
  UserProfileEditableTileBaseDefault;
  const intl = tmp(1114).intl;
  if (null != previewBanner) {
    const obj3 = { source: tmpResult.makeSource(previewBanner), style: _false.absoluteFill, resizeMode: "cover" };
    const tmp8Result = FastImageDefault;
    tmpResult = AvatarUtils;
    tmp7Result = tmp7(tmp8Result, obj3);
  } else {
    const obj4 = { style: items1 };
    items1 = [_false.absoluteFill, ];
    const obj5 = { backgroundColor: tmpResult2.int2hex(bannerColor) };
    items1[1] = obj5;
    tmpResult2 = utils_ColorUtils;
    tmp7Result = tmp7(React3, obj4);
  }
  return <tmp9 onPress={onPress} disabled={disabled} accessibilityLabel={intl.string(intl2.t.yiRnNO)} accessibilityValue={accessibilityValue}>{tmp7Result}</tmp9>;
};
