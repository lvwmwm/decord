// Module ID: 16633
// Function ID: 16634
// Name: TryItOutEditableTileBannerImageButton
// Dependencies: [19, 8700, 7842, 21, 504, 16575, 2]
// Exports: default

// Module 16633 (TryItOutEditableTileBannerImageButton)
import Fragment from "Fragment" /* 21 */;
import EditableTileBannerImageButtonDefault from "EditableTileBannerImageButton" /* 16575 */;
import react from "react" /* 19 */;
import UserProfileSettingsStore from "UserProfileSettingsStore" /* 8700 */;
import UserProfileStore from "UserProfileStore" /* 7842 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
const result = size.fileFinishedImporting("modules/user_profile/native/TryItOutEditableTileBannerImageButton.tsx");

export default function TryItOutEditableTileBannerImageButton(user) {
  let currentProfileBanner;
  let tryItOutBanner;
  user = user.user;
  const onPress = user.onPress;
  let obj = user(504);
  const items = [UserProfileSettingsStore, UserProfileStore];
  const items1 = [user.id];
  const stateFromStoresObject = obj.useStateFromStoresObject(items, () => {
    let banner;
    const obj = { tryItOutBanner: UserProfileSettingsStore.getTryItOutChanges().tryItOutBanner, currentProfileBanner: banner };
    const userProfile = UserProfileStore.getUserProfile(user.id);
    banner = undefined;
    if (userProfile != null) {
      banner = userProfile.banner;
    }
    return obj;
  }, items1);
  ({ tryItOutBanner, currentProfileBanner } = stateFromStoresObject);
  return jsx(EditableTileBannerImageButtonDefault, { userId: user.id, bannerChange: tryItOutBanner, currentProfileBanner, onPress });
};
