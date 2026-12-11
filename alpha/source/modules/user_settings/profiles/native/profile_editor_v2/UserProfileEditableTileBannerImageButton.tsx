// Module ID: 16592
// Function ID: 16593
// Name: UserProfileEditableTileBannerImageButton
// Dependencies: [19, 8711, 7847, 21, 8804, 504, 16586, 7666, 7693, 16538, 8717, 16593, 2]
// Exports: default

// Module 16592 (UserProfileEditableTileBannerImageButton)
import Fragment from "Fragment" /* 21 */;
import react from "react" /* 19 */;
import UserProfileSettingsStore from "UserProfileSettingsStore" /* 8711 */;
import UserProfileStore from "UserProfileStore" /* 7847 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
const result = size.fileFinishedImporting("modules/user_settings/profiles/native/profile_editor_v2/UserProfileEditableTileBannerImageButton.tsx");

export default function UserProfileEditableTileBannerImageButton(disabled) {
  let currentProfileBanner;
  let guildId;
  let pendingBanner;
  let tmp4Result2;
  let user;
  ({ user, guildId } = disabled);
  let tmp = guildId;
  disabled = disabled.disabled;
  const id = user.id;
  const tmp3 = guildId(7666);
  const analyticsLocations = tmp3(guildId(7693).EDIT_BANNER).analyticsLocations;
  let obj = guildId(8804)(id, guildId);
  const items = [UserProfileSettingsStore, UserProfileStore];
  const items1 = [guildId, id];
  const obj2 = id(504);
  const stateFromStoresObject = obj2.useStateFromStoresObject(items, () => {
    let banner;
    const obj = { pendingBanner: UserProfileSettingsStore.getPendingChanges(guildId).pendingBanner, currentProfileBanner: banner };
    const tmp = guildId;
    if (null != guildId) {
      const guildMemberProfile = UserProfileStore.getGuildMemberProfile(id, tmp);
      let banner1;
      if (guildMemberProfile != null) {
        banner1 = guildMemberProfile.banner;
      }
      banner = banner1;
    } else {
      const userProfile = UserProfileStore.getUserProfile(id);
      if (userProfile != null) {
        banner = userProfile.banner;
      }
    }
    return obj;
  }, items1);
  ({ pendingBanner, currentProfileBanner } = stateFromStoresObject);
  let tmp7 = null != guildId;
  const tmp6 = null != guildId;
  if (tmp7) {
    let flag;
    if (obj != null) {
      flag = obj.isUsingGuildMemberBanner();
    }
    if (flag == null) {
      flag = false;
    }
    tmp7 = flag;
  }
  if (null === pendingBanner) {
    const tmp4Result = id(16586);
    const bannerAccessibleValue = tmp4Result.getBannerAccessibleValue(pendingBanner, currentProfileBanner);
    const obj3 = { user, guildId, analyticsLocations, showRemoveBanner: tmp4Result2.showRemoveBanner(pendingBanner, currentProfileBanner) };
    const tmpResult = tmp(16538);
    tmp4Result2 = id(8717);
    tmpResult(obj3);
    return jsx(tmp(16593), { displayProfile: obj, bannerChange: pendingBanner, accessibilityValue: bannerAccessibleValue, onPress: tmpResult(obj3), disabled });
  }
};
