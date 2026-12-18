// Module ID: 16872
// Function ID: 16873
// Name: EditableTileAvatarButton
// Dependencies: [19, 5328, 21, 1189, 504, 5155, 8826, 1418, 16867, 1114, 16837, 2]
// Exports: default

// Module 16872 (EditableTileAvatarButton)
import Fragment from "Fragment" /* 21 */;
import get_initialized from "get initialized" /* 504 */;
import intl2 from "intl" /* 1114 */;
import native from "native" /* 1189 */;
import AvatarUtils from "AvatarUtils" /* 1418 */;
import UserSettings from "UserSettings" /* 5155 */;
import RecentAvatarUtils from "RecentAvatarUtils" /* 8826 */;
import SpinAnimationDefault from "SpinAnimation" /* 16837 */;
import UserProfileEditableTileBaseDefault from "UserProfileEditableTileBase" /* 16867 */;
import react from "react" /* 19 */;
import AccessibilityStore from "AccessibilityStore" /* 5328 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
const XLARGE_72 = native.AvatarSizes.XLARGE_72;
const result = size.fileFinishedImporting("modules/user_profile/native/EditableTileAvatarButton.tsx");

export default function EditableTileAvatarButtonBase(disabled) {
  let accessibilityValue;
  let avatarChange;
  let enableSpinAnimation;
  let guildId;
  let onPress;
  let tmpResult4;
  let useReducedMotion;
  let user;
  ({ user, guildId, avatarChange, enableSpinAnimation } = disabled);
  ({ accessibilityValue, onPress } = disabled);
  if (enableSpinAnimation === undefined) {
    enableSpinAnimation = false;
  }
  disabled = disabled.disabled;
  const items = [AccessibilityStore];
  const obj = get_initialized;
  const stateFromStores = obj.useStateFromStores(items, () => useReducedMotion.useReducedMotion);
  const GifAutoPlay = UserSettings.GifAutoPlay;
  let tmp4 = !stateFromStores && GifAutoPlay.useSetting();
  const tmp6 = native.AVATAR_SIZE_MAP[XLARGE_72];
  const obj2 = { userId: user.id, image: avatarChange };
  const tmpResult = RecentAvatarUtils;
  let pendingAvatarSrc = tmpResult.getPendingAvatarSrc(obj2);
  const tmp5 = XLARGE_72;
  if (null == pendingAvatarSrc) {
    if (null === avatarChange) {
      let defaultAvatarURL;
      if (null == guildId) {
        const tmpResult3 = AvatarUtils;
        defaultAvatarURL = tmpResult3.getDefaultAvatarURL(user.id, user.discriminator);
      }
      pendingAvatarSrc = defaultAvatarURL;
    }
    const getAvatarURL = user.getAvatarURL;
    defaultAvatarURL = tmp8 ? getAvatarURL(undefined, tmp6, tmp4) : getAvatarURL(guildId, tmp6, tmp4);
  }
  UserProfileEditableTileBaseDefault;
  const intl = tmp(1114).intl;
  SpinAnimationDefault;
  if (tmp4) {
    tmp4 = enableSpinAnimation;
  }
  ({ source: tmpResult4.makeSource(pendingAvatarSrc), size: tmp5 });
  const Avatar = tmp(1189).Avatar;
  tmpResult4 = AvatarUtils;
  return <tmp11 accessibilityLabel={intl.string(intl2.t.lqaIxI)} accessibilityValue={accessibilityValue} onPress={onPress} disabled={disabled}>{null}</tmp11>;
};
