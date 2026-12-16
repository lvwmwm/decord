// Module ID: 16712
// Function ID: 16713
// Name: UserProfileEditableTileAvatarButton
// Dependencies: [19, 8792, 5223, 21, 504, 16710, 7737, 7764, 16713, 16714, 2]
// Exports: default

// Module 16712 (UserProfileEditableTileAvatarButton)
import Fragment from "Fragment" /* 21 */;
import react from "react" /* 19 */;
import UserProfileSettingsStore from "UserProfileSettingsStore" /* 8792 */;
import GuildMemberStore from "GuildMemberStore" /* 5223 */;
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
  let tmp = guildId(7737);
  const analyticsLocations = tmp(guildId(7764).EDIT_AVATAR).analyticsLocations;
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
  const obj2 = user(16710);
  const accessibilityValue = obj2.getAvatarAccessibleValue(avatarChange, currentProfileAvatarHash);
  const onPress = guildId(16713)({ user, guildId, analyticsLocations, isTryItOut: false });
  return jsx(guildId(16714), { user, guildId, avatarChange, accessibilityValue, onPress, disabled });
};
