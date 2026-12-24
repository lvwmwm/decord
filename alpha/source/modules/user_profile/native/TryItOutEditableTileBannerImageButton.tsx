// Module ID: 17133
// Function ID: 17134
// Name: TryItOutEditableTileBannerImageButton
// Dependencies: [19, 8901, 8027, 21, 9000, 504, 9084, 9081, 17071, 17061, 2]
// Exports: default

// Module 17133 (TryItOutEditableTileBannerImageButton)
import Fragment from "Fragment" /* 21 */;
import useDisplayProfileDefault from "useDisplayProfile" /* 9000 */;
import EditableTileBannerImageButtonDefault from "EditableTileBannerImageButton" /* 17071 */;
import react from "react" /* 19 */;
import UserProfileSettingsStore from "UserProfileSettingsStore" /* 8901 */;
import UserProfileStore from "UserProfileStore" /* 8027 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
const result = size.fileFinishedImporting("modules/user_profile/native/TryItOutEditableTileBannerImageButton.tsx");

export default function TryItOutEditableTileBannerImageButton(user) {
  let currentProfileBanner;
  let obj3;
  let obj4;
  let pendingAccentColor;
  let tryItOutAvatar;
  let tryItOutBanner;
  let tryItOutThemeColors;
  user = user.user;
  const onPress = user.onPress;
  const tmp = useDisplayProfileDefault(user.id);
  let obj = user(504);
  const items = [UserProfileSettingsStore, UserProfileStore];
  const items1 = [user.id];
  const stateFromStoresObject = obj.useStateFromStoresObject(items, () => {
    let banner;
    const tryItOutChanges = UserProfileSettingsStore.getTryItOutChanges();
    const obj = { tryItOutBanner: tryItOutChanges.tryItOutBanner, tryItOutAvatar: tryItOutChanges.tryItOutAvatar, tryItOutThemeColors: tryItOutChanges.tryItOutThemeColors, pendingAccentColor: UserProfileSettingsStore.getPendingChanges().pendingAccentColor, currentProfileBanner: banner };
    const userProfile = UserProfileStore.getUserProfile(user.id);
    banner = undefined;
    if (userProfile != null) {
      banner = userProfile.banner;
    }
    return obj;
  }, items1);
  ({ tryItOutBanner, tryItOutAvatar, tryItOutThemeColors, pendingAccentColor, currentProfileBanner } = stateFromStoresObject);
  const obj2 = { user, displayProfile: tmp, pendingAvatarSrc: obj3.getPendingAvatarSrc(obj4), pendingAccentColor, pendingThemeColors: tryItOutThemeColors };
  const useUserProfileBannerColor = user(9084).useUserProfileBannerColor;
  user(9084);
  obj3 = user(9081);
  obj4 = { userId: user.id, image: tryItOutAvatar };
  const userProfileBannerColor = useUserProfileBannerColor(obj2);
  EditableTileBannerImageButtonDefault;
  const obj6 = user(17061);
  return <tmp5 displayProfile={tmp} bannerChange={tryItOutBanner} bannerColor={userProfileBannerColor} accessibilityValue={obj6.getBannerAccessibleValue(tryItOutBanner, currentProfileBanner)} onPress={onPress} />;
};
