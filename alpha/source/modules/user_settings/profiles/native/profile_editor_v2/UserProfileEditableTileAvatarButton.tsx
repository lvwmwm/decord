// Module ID: 17051
// Function ID: 17052
// Name: UserProfileEditableTileAvatarButton
// Dependencies: [19, 8899, 5311, 21, 504, 17049, 7834, 7861, 17052, 17053, 2]
// Exports: default

// Module 17051 (UserProfileEditableTileAvatarButton)
import Fragment from "Fragment" /* 21 */;
import react from "react" /* 19 */;
import UserProfileSettingsStore from "UserProfileSettingsStore" /* 8899 */;
import GuildMemberStore from "GuildMemberStore" /* 5311 */;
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
  let tmp = guildId(7834);
  const analyticsLocations = tmp(guildId(7861).EDIT_AVATAR).analyticsLocations;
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
  const obj2 = user(17049);
  const accessibilityValue = obj2.getAvatarAccessibleValue(avatarChange, currentProfileAvatarHash);
  const onPress = guildId(17052)({ user, guildId, analyticsLocations, isTryItOut: false, isUserProfileEditingRefresh: true });
  return jsx(guildId(17053), { user, guildId, avatarChange, accessibilityValue, onPress, disabled });
};
