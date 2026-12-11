// Module ID: 16570
// Function ID: 16571
// Name: UserProfileEditableTileAvatarButton
// Dependencies: [19, 8700, 21, 7661, 7688, 504, 16571, 16572, 2]
// Exports: default

// Module 16570 (UserProfileEditableTileAvatarButton)
import Fragment from "Fragment" /* 21 */;
import get_initialized from "get initialized" /* 504 */;
import useAnalyticsLocationsDefault from "useAnalyticsLocations" /* 7661 */;
import AnalyticsLocationDefault from "AnalyticsLocation" /* 7688 */;
import useOpenChangeAvatarActionSheetDefault from "useOpenChangeAvatarActionSheet" /* 16571 */;
import EditableTileAvatarButtonDefault from "EditableTileAvatarButton" /* 16572 */;
import react from "react" /* 19 */;
import UserProfileSettingsStore from "UserProfileSettingsStore" /* 8700 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
const result = size.fileFinishedImporting("modules/user_settings/profiles/native/profile_editor_v2/UserProfileEditableTileAvatarButton.tsx");

export default function UserProfileEditableTileAvatarButton(user) {
  let pendingChanges;
  user = user.user;
  const disabled = user.disabled;
  const tmp = useAnalyticsLocationsDefault;
  const analyticsLocations = tmp(AnalyticsLocationDefault.EDIT_AVATAR).analyticsLocations;
  const items = [UserProfileSettingsStore];
  const obj = get_initialized;
  const avatarChange = obj.useStateFromStores(items, () => pendingChanges.getPendingChanges().pendingAvatar);
  const onPress = useOpenChangeAvatarActionSheetDefault({ user, analyticsLocations, isTryItOut: false });
  return jsx(EditableTileAvatarButtonDefault, { user, avatarChange, onPress, disabled });
};
