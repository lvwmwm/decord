// Module ID: 16656
// Function ID: 16657
// Name: TryItOutEditableTileAvatarButton
// Dependencies: [19, 8711, 21, 504, 16590, 16586, 2]
// Exports: default

// Module 16656 (TryItOutEditableTileAvatarButton)
import Fragment from "Fragment" /* 21 */;
import get_initialized from "get initialized" /* 504 */;
import UserProfileEditingAccessibilityUtils from "UserProfileEditingAccessibilityUtils" /* 16586 */;
import EditableTileAvatarButtonDefault from "EditableTileAvatarButton" /* 16590 */;
import react from "react" /* 19 */;
import UserProfileSettingsStore from "UserProfileSettingsStore" /* 8711 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
const result = size.fileFinishedImporting("modules/user_profile/native/TryItOutEditableTileAvatarButton.tsx");

export default function TryItOutEditableTileAvatarButton(user) {
  user = user.user;
  const onPress = user.onPress;
  const items = [UserProfileSettingsStore];
  const obj = get_initialized;
  const stateFromStoresObject = obj.useStateFromStoresObject(items, () => {
    const tryItOutAvatar = UserProfileSettingsStore.getTryItOutChanges().tryItOutAvatar;
    let pendingAvatar = tryItOutAvatar;
    if (tryItOutAvatar == null) {
      pendingAvatar = UserProfileSettingsStore.getPendingChanges().pendingAvatar;
    }
    return { avatarChange: pendingAvatar, enableSpinAnimation: null == tryItOutAvatar };
  });
  const avatarChange = stateFromStoresObject.avatarChange;
  const enableSpinAnimation = stateFromStoresObject.enableSpinAnimation;
  EditableTileAvatarButtonDefault;
  const obj3 = UserProfileEditingAccessibilityUtils;
  return <tmp2 user={user} avatarChange={avatarChange} accessibilityValue={obj3.getAvatarAccessibleValue(avatarChange, user.avatar)} onPress={onPress} enableSpinAnimation={enableSpinAnimation} />;
};
