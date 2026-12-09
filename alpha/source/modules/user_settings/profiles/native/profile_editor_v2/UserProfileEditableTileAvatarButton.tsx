// Module ID: 16521
// Function ID: 16522
// Name: UserProfileEditableTileAvatarButton
// Dependencies: [19, 8664, 21, 7627, 7654, 504, 16522, 16523, 2]
// Exports: default

// Module 16521 (UserProfileEditableTileAvatarButton)
import Fragment from "Fragment" /* 21 */;
import get_initialized from "get initialized" /* 504 */;
import useAnalyticsLocationsDefault from "useAnalyticsLocations" /* 7627 */;
import AnalyticsLocationDefault from "AnalyticsLocation" /* 7654 */;
import useOpenChangeAvatarActionSheetDefault from "useOpenChangeAvatarActionSheet" /* 16522 */;
import EditableTileAvatarButtonDefault from "EditableTileAvatarButton" /* 16523 */;
import react from "react" /* 19 */;
import UserProfileSettingsStore from "UserProfileSettingsStore" /* 8664 */;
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
