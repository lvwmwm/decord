// Module ID: 16876
// Function ID: 16877
// Name: UserProfileEditableTileBannerImageButton
// Dependencies: [19, 8817, 7953, 21, 8910, 504, 16877, 16868, 7762, 7789, 16821, 8823, 16878, 2]
// Exports: default

// Module 16876 (UserProfileEditableTileBannerImageButton)
import Fragment from "Fragment" /* 21 */;
import react from "react" /* 19 */;
import UserProfileSettingsStore from "UserProfileSettingsStore" /* 8817 */;
import UserProfileStore from "UserProfileStore" /* 7953 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
const result = size.fileFinishedImporting("modules/user_settings/profiles/native/profile_editor_v2/UserProfileEditableTileBannerImageButton.tsx");

export default function UserProfileEditableTileBannerImageButton(disabled) {
  let currentProfileBanner;
  let guildId;
  let id;
  let pendingBanner;
  let tmp4Result2;
  let user;
  ({ user, guildId } = disabled);
  let tmp = id;
  disabled = disabled.disabled;
  const tmp3 = id(7762);
  id = user.id;
  const analyticsLocations = tmp3(id(7789).EDIT_BANNER).analyticsLocations;
  let obj = id(8910)(id, guildId);
  const items = [UserProfileSettingsStore, UserProfileStore];
  const items1 = [guildId, id];
  const obj2 = guildId(504);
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
  const bannerColor = id(16877)(user, obj, guildId).bannerColor;
  if (null != guildId) {
    let flag;
    if (obj != null) {
      flag = obj.isUsingGuildMemberBanner();
    }
    if (flag == null) {
      flag = false;
    }
  }
  if (null === pendingBanner) {
    const tmp4Result = guildId(16868);
    const bannerAccessibleValue = tmp4Result.getBannerAccessibleValue(pendingBanner, currentProfileBanner);
    const obj3 = { user, guildId, analyticsLocations, showRemoveBanner: tmp4Result2.showRemoveBanner(pendingBanner, currentProfileBanner) };
    const tmpResult = tmp(16821);
    tmp4Result2 = guildId(8823);
    tmpResult(obj3);
    return jsx(tmp(16878), { displayProfile: obj, bannerChange: pendingBanner, bannerColor, accessibilityValue: bannerAccessibleValue, onPress: tmpResult(obj3), disabled });
  }
};
