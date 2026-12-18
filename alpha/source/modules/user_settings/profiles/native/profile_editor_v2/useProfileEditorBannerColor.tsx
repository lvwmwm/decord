// Module ID: 16877
// Function ID: 16878
// Name: useProfileEditorBannerColor
// Dependencies: [8817, 504, 8826, 8993, 2]
// Exports: default

// Module 16877 (useProfileEditorBannerColor)
import UserProfileSettingsStore from "UserProfileSettingsStore" /* 8817 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require;

const result = size.fileFinishedImporting("modules/user_settings/profiles/native/profile_editor_v2/useProfileEditorBannerColor.tsx");

export default function useProfileEditorBannerColor(id, displayProfile, arg2) {
  let closure_0;
  let guildId;
  let obj6;
  let pendingAccentColor;
  let pendingAvatar;
  let pendingThemeColors;
  let tmpResult;
  _require = arg2;
  const items = [UserProfileSettingsStore];
  const items1 = [arg2];
  const obj = require("get initialized");
  const stateFromStoresObject = obj.useStateFromStoresObject(items, () => {
    const pendingChanges = UserProfileSettingsStore.getPendingChanges(closure_0);
    return { pendingAvatar: pendingChanges.pendingAvatar, pendingAccentColor: pendingChanges.pendingAccentColor, pendingThemeColors: pendingChanges.pendingThemeColors };
  }, items1);
  ({ pendingAvatar, pendingAccentColor, pendingThemeColors } = stateFromStoresObject);
  const obj2 = require("RecentAvatarUtils");
  const obj3 = { userId: id.id, image: pendingAvatar };
  const pendingAvatarSrc = obj2.getPendingAvatarSrc(obj3);
  const obj4 = { user: id, guildId, pendingAvatarSrc };
  guildId = undefined;
  const useUserProfileBannerBackgroundColor = require("profile_customization/ProfileCustomizationUtils").useUserProfileBannerBackgroundColor;
  require("profile_customization/ProfileCustomizationUtils");
  const tmp = _require;
  if (displayProfile != null) {
    guildId = displayProfile.guildId;
  }
  const userProfileBannerBackgroundColor = useUserProfileBannerBackgroundColor(obj4);
  const obj5 = { bannerColor: tmpResult.getUserProfileBannerColor(obj6), automaticColor: userProfileBannerBackgroundColor, pendingAvatarSrc };
  obj6 = { displayProfile, pendingAccentColor, pendingThemeColors, automaticColor: userProfileBannerBackgroundColor };
  tmpResult = tmp(8993);
  return obj5;
};
