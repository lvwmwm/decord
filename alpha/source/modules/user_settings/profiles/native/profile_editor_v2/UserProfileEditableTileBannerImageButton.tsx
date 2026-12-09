// Module ID: 16528
// Function ID: 16529
// Name: UserProfileEditableTileBannerImageButton
// Dependencies: [19, 8664, 7808, 21, 7627, 7654, 504, 16478, 8670, 16529, 2]
// Exports: default

// Module 16528 (UserProfileEditableTileBannerImageButton)
import Fragment from "Fragment" /* 21 */;
import useAnalyticsLocationsDefault from "useAnalyticsLocations" /* 7627 */;
import AnalyticsLocationDefault from "AnalyticsLocation" /* 7654 */;
import useOpenChangeBannerActionSheetDefault from "useOpenChangeBannerActionSheet" /* 16478 */;
import EditableTileBannerImageButtonDefault from "EditableTileBannerImageButton" /* 16529 */;
import react from "react" /* 19 */;
import UserProfileSettingsStore from "UserProfileSettingsStore" /* 8664 */;
import UserProfileStore from "UserProfileStore" /* 7808 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
const result = size.fileFinishedImporting("modules/user_settings/profiles/native/profile_editor_v2/UserProfileEditableTileBannerImageButton.tsx");

export default function UserProfileEditableTileBannerImageButton(user) {
  let currentProfileBanner;
  let obj3;
  let pendingBanner;
  user = user.user;
  const disabled = user.disabled;
  const tmp = useAnalyticsLocationsDefault;
  const analyticsLocations = tmp(AnalyticsLocationDefault.EDIT_BANNER).analyticsLocations;
  let obj = user(504);
  const items = [UserProfileSettingsStore, UserProfileStore];
  const items1 = [user.id];
  const stateFromStoresObject = obj.useStateFromStoresObject(items, () => {
    let banner;
    const obj = { pendingBanner: UserProfileSettingsStore.getPendingChanges().pendingBanner, currentProfileBanner: banner };
    const userProfile = UserProfileStore.getUserProfile(user.id);
    banner = undefined;
    if (userProfile != null) {
      banner = userProfile.banner;
    }
    return obj;
  }, items1);
  ({ pendingBanner, currentProfileBanner } = stateFromStoresObject);
  const obj2 = { user, analyticsLocations, showRemoveBanner: obj3.showRemoveBanner(pendingBanner, currentProfileBanner) };
  const tmp3 = useOpenChangeBannerActionSheetDefault;
  obj3 = user(8670);
  return jsx(EditableTileBannerImageButtonDefault, { userId: user.id, bannerChange: pendingBanner, currentProfileBanner, onPress: tmp3(obj2), disabled });
};
