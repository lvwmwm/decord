// Module ID: 16523
// Function ID: 16524
// Name: EditableTileAvatarButton
// Dependencies: [19, 5205, 21, 504, 5028, 8673, 1188, 1416, 16524, 1113, 16525, 16495, 2]
// Exports: default

// Module 16523 (EditableTileAvatarButton)
import Fragment from "Fragment" /* 21 */;
import get_initialized from "get initialized" /* 504 */;
import intl2 from "intl" /* 1113 */;
import native from "native" /* 1188 */;
import AvatarUtils from "AvatarUtils" /* 1416 */;
import UserSettings from "UserSettings" /* 5028 */;
import RecentAvatarUtils from "RecentAvatarUtils" /* 8673 */;
import SpinAnimationDefault from "SpinAnimation" /* 16495 */;
import UserProfileEditableTileBaseDefault from "UserProfileEditableTileBase" /* 16524 */;
import UserProfileEditingAccessibilityUtils from "UserProfileEditingAccessibilityUtils" /* 16525 */;
import react from "react" /* 19 */;
import AccessibilityStore from "AccessibilityStore" /* 5205 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
const result = size.fileFinishedImporting("modules/user_profile/native/EditableTileAvatarButton.tsx");

export default function EditableTileAvatarButtonBase(onPress) {
  let avatarChange;
  let defaultAvatarURL;
  let enableSpinAnimation;
  let tmpResult6;
  let useReducedMotion;
  let user;
  ({ user, avatarChange, enableSpinAnimation } = onPress);
  onPress = onPress.onPress;
  if (enableSpinAnimation === undefined) {
    enableSpinAnimation = false;
  }
  const disabled = onPress.disabled;
  const items = [AccessibilityStore];
  const obj = get_initialized;
  const stateFromStores = obj.useStateFromStores(items, () => useReducedMotion.useReducedMotion);
  const GifAutoPlay = UserSettings.GifAutoPlay;
  let tmp4 = !stateFromStores && GifAutoPlay.useSetting();
  const obj2 = { userId: user.id, image: avatarChange };
  const tmpResult = RecentAvatarUtils;
  const pendingAvatarSrc = tmpResult.getPendingAvatarSrc(obj2);
  const AVATAR_SIZE_MAP = tmp(1188).AVATAR_SIZE_MAP;
  if (null === avatarChange) {
    const tmpResult4 = AvatarUtils;
    defaultAvatarURL = tmpResult4.getDefaultAvatarURL(user.id, user.discriminator);
  } else {
    defaultAvatarURL = pendingAvatarSrc;
    if (pendingAvatarSrc == null) {
      defaultAvatarURL = tmp6;
    }
  }
  UserProfileEditableTileBaseDefault;
  const intl = tmp(1113).intl;
  const tmpResult5 = UserProfileEditingAccessibilityUtils;
  SpinAnimationDefault;
  if (tmp4) {
    tmp4 = enableSpinAnimation;
  }
  ({ source: tmpResult6.makeSource(defaultAvatarURL), size: native.AvatarSizes.XLARGE_72 });
  const Avatar = tmp(1188).Avatar;
  tmpResult6 = AvatarUtils;
  return <tmp9 accessibilityLabel={intl.string(intl2.t.lqaIxI)} accessibilityValue={tmpResult5.getAvatarAccessibleValue(avatarChange, user.avatar)} onPress={onPress} disabled={disabled}>{null}</tmp9>;
};
