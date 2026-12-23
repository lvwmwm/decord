// Module ID: 17121
// Function ID: 17122
// Name: TryItOutEditableTileBannerImageButton
// Dependencies: [19, 8899, 8025, 21, 8998, 504, 9082, 9079, 17059, 17049, 2]
// Exports: default

// Module 17121 (TryItOutEditableTileBannerImageButton)
import Fragment from "Fragment" /* 21 */;
import useDisplayProfileDefault from "useDisplayProfile" /* 8998 */;
import EditableTileBannerImageButtonDefault from "EditableTileBannerImageButton" /* 17059 */;
import react from "react" /* 19 */;
import UserProfileSettingsStore from "UserProfileSettingsStore" /* 8899 */;
import UserProfileStore from "UserProfileStore" /* 8025 */;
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
  const useUserProfileBannerColor = user(9082).useUserProfileBannerColor;
  user(9082);
  obj3 = user(9079);
  obj4 = { userId: user.id, image: tryItOutAvatar };
  const userProfileBannerColor = useUserProfileBannerColor(obj2);
  EditableTileBannerImageButtonDefault;
  const obj6 = user(17049);
  return <tmp5 displayProfile={tmp} bannerChange={tryItOutBanner} bannerColor={userProfileBannerColor} accessibilityValue={obj6.getBannerAccessibleValue(tryItOutBanner, currentProfileBanner)} onPress={onPress} />;
};
