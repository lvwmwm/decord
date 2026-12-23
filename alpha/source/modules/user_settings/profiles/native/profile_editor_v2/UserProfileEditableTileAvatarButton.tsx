// Module ID: 17049
// Function ID: 17050
// Name: UserProfileEditableTileAvatarButton
// Dependencies: [19, 8897, 5309, 21, 504, 17047, 7832, 7859, 17050, 17051, 2]
// Exports: default

// Module 17049 (UserProfileEditableTileAvatarButton)
import Fragment from "Fragment" /* 21 */;
import react from "react" /* 19 */;
import UserProfileSettingsStore from "UserProfileSettingsStore" /* 8897 */;
import GuildMemberStore from "GuildMemberStore" /* 5309 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
const result = size.fileFinishedImporting("modules/user_settings/profiles/native/profile_editor_v2/UserProfileEditableTileAvatarButton.tsx");

export default function UserProfileEditableTileAvatarButton(disabled) {
  let currentProfileAvatarHash;
  let guildId;
  let pendingAvatar;
  let user;
  ({ user, guildId } = disabled);
  disabled = disabled.disabled;
  let tmp = guildId(7832);
  const analyticsLocations = tmp(guildId(7859).EDIT_AVATAR).analyticsLocations;
  let obj = user(504);
  const items = [UserProfileSettingsStore, GuildMemberStore];
  const items1 = [guildId, user];
  const stateFromStoresObject = obj.useStateFromStoresObject(items, () => {
    let avatar;
    const obj = { pendingAvatar: UserProfileSettingsStore.getPendingChanges(guildId).pendingAvatar, currentProfileAvatarHash: avatar };
    const tmp = guildId;
    if (null != guildId) {
      const member = GuildMemberStore.getMember(tmp, user.id);
      let avatar1;
      if (member != null) {
        avatar1 = member.avatar;
      }
      avatar = avatar1;
    } else {
      avatar = user.avatar;
    }
    return obj;
  }, items1);
  ({ pendingAvatar, currentProfileAvatarHash } = stateFromStoresObject);
  const obj2 = user(17047);
  const accessibilityValue = obj2.getAvatarAccessibleValue(avatarChange, currentProfileAvatarHash);
  const onPress = guildId(17050)({ user, guildId, analyticsLocations, isTryItOut: false, isUserProfileEditingRefresh: true });
  return jsx(guildId(17051), { user, guildId, avatarChange, accessibilityValue, onPress, disabled });
};
