// Module ID: 17286
// Function ID: 17287
// Name: TryItOutEditableTileBannerImageButton
// Dependencies: [19, 8900, 8042, 21, 8999, 504, 9083, 9080, 17224, 17214, 2]
// Exports: default

// Module 17286 (TryItOutEditableTileBannerImageButton)
import Fragment from "Fragment" /* 21 */;
import useDisplayProfileDefault from "useDisplayProfile" /* 8999 */;
import EditableTileBannerImageButtonDefault from "EditableTileBannerImageButton" /* 17224 */;
import react from "react" /* 19 */;
import UserProfileSettingsStore from "UserProfileSettingsStore" /* 8900 */;
import UserProfileStore from "UserProfileStore" /* 8042 */;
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
  const useUserProfileBannerColor = user(9083).useUserProfileBannerColor;
  user(9083);
  obj3 = user(9080);
  obj4 = { userId: user.id, image: tryItOutAvatar };
  const userProfileBannerColor = useUserProfileBannerColor(obj2);
  EditableTileBannerImageButtonDefault;
  const obj6 = user(17214);
  return <tmp5 displayProfile={tmp} bannerChange={tryItOutBanner} bannerColor={userProfileBannerColor} accessibilityValue={obj6.getBannerAccessibleValue(tryItOutBanner, currentProfileBanner)} onPress={onPress} />;
};
