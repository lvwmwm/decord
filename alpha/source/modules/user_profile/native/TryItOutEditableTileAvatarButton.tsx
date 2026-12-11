// Module ID: 16634
// Function ID: 16635
// Name: TryItOutEditableTileAvatarButton
// Dependencies: [19, 8700, 21, 504, 16572, 2]
// Exports: default

// Module 16634 (TryItOutEditableTileAvatarButton)
import Fragment from "Fragment" /* 21 */;
import get_initialized from "get initialized" /* 504 */;
import EditableTileAvatarButtonDefault from "EditableTileAvatarButton" /* 16572 */;
import react from "react" /* 19 */;
import UserProfileSettingsStore from "UserProfileSettingsStore" /* 8700 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
const result = size.fileFinishedImporting("modules/user_profile/native/TryItOutEditableTileAvatarButton.tsx");

export default function TryItOutEditableTileAvatarButton(arg0) {
  let avatarChange;
  let enableSpinAnimation;
  let onPress;
  let user;
  ({ user, onPress } = arg0);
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
  ({ avatarChange, enableSpinAnimation } = stateFromStoresObject);
  return jsx(EditableTileAvatarButtonDefault, { user, avatarChange, onPress, enableSpinAnimation });
};
