// Module ID: 9083
// Function ID: 9084
// Name: UserProfileBanner
// Dependencies: [32, 19, 17, 1071, 21, 5398, 5226, 9084, 1419, 9091, 7031, 1114, 8760, 2]
// Exports: default

// Module 9083 (UserProfileBanner)
import react_native from "react-native" /* 17 */;
import Constants from "Constants" /* 1071 */;
import intl2 from "intl" /* 1114 */;
import AvatarUtils from "AvatarUtils" /* 1419 */;
import UserSettings from "UserSettings" /* 5226 */;
import profile_customization_ProfileCustomizationUtils from "profile_customization/ProfileCustomizationUtils" /* 9084 */;
import BannerDefault from "Banner" /* 9091 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5398 */;
import size from "module_2" /* 2 */;

let metroImportAll;
let metroImportDefault;
const View = react_native.View;
const BANNER_HEIGHT = Constants.BANNER_HEIGHT;
({ jsx: metroImportDefault, jsxs: metroImportAll } = Fragment);
let closure_9 = createStyles.createStyles({ bannerContainer: { position: "relative" }, gifTag: { position: "absolute", left: 12, top: 12, right: "auto", bottom: "auto" } });
const result = size.fileFinishedImporting("modules/user_profile/native/UserProfileBanner.tsx");

export default function UserProfileBanner(user) {
  let bannerSafeArea;
  let bannerURL;
  let closure_1;
  let disableInteraction;
  let displayProfile;
  let first;
  let intl;
  let items;
  let pendingAccentColor;
  let pendingAvatarSrc;
  let pendingBanner;
  let pendingThemeColors;
  let style;
  ({ displayProfile, style, bannerSafeArea } = user);
  user = user.user;
  if (bannerSafeArea === undefined) {
    bannerSafeArea = 0;
  }
  let bannerHeight = user.bannerHeight;
  if (bannerHeight === undefined) {
    bannerHeight = BANNER_HEIGHT;
  }
  ({ pendingBanner, disableInteraction, pendingAvatarSrc, pendingAccentColor, pendingThemeColors } = user);
  if (disableInteraction === undefined) {
    disableInteraction = false;
  }
  first = undefined;
  closure_1 = undefined;
  const tmp = closure_9();
  const GifAutoPlay = UserSettings.GifAutoPlay;
  const setting = GifAutoPlay.useSetting();
  [first, closure_1] = react.useState(false);
  const tmp2Result = profile_customization_ProfileCustomizationUtils;
  const userProfileBannerColor = tmp2Result.useUserProfileBannerColor({ user, displayProfile, pendingAvatarSrc, pendingAccentColor, pendingThemeColors });
  if (undefined !== pendingBanner) {
    let previewBanner;
    if (displayProfile != null) {
      previewBanner = displayProfile.getPreviewBanner(pendingBanner, tmp7, 600);
    }
    bannerURL = previewBanner;
  } else if (displayProfile != null) {
    const obj = { canAnimate: setting || first, size: 600 };
    bannerURL = displayProfile.getBannerURL(obj);
  }
  let source = null;
  if (null != bannerURL) {
    const tmp2Result3 = AvatarUtils;
    source = tmp2Result3.makeSource(bannerURL);
  }
  const obj2 = { style: tmp.bannerContainer, children: null };
  const tmp2Result4 = AvatarUtils;
  if (tmp2Result4.isAnimatedImageURL(bannerURL)) {
    if (!setting) {
      let tmp14Result1;
      if (!disableInteraction) {
        const obj3 = {
          onPress: function handleToggleAnimation() {
                  closure_1(!first);
                },
          accessibilityRole: "button",
          accessibilityLabel: intl.string(intl2.t["3fzj/l"]),
          children: items
        };
        const PressableOpacity = tmp2(7031).PressableOpacity;
        intl = tmp2(1114).intl;
        let banner;
        const obj4 = { style, bannerSource: source, backgroundColor: userProfileBannerColor, bannerSafeArea, bannerHeight };
        const tmp16 = metroImportAll;
        const tmp17 = importDefault;
        const tmp18 = BannerDefault;
        if (displayProfile != null) {
          banner = displayProfile.banner;
        }
        items = [metroImportDefault(tmp18, obj4, banner), ];
        let tmp14Result = null;
        if (!(setting || first)) {
          const obj5 = { style: tmp.gifTag };
          tmp14Result = tmp14(tmp17(8760), obj5);
        }
        items[1] = tmp14Result;
        tmp14Result1 = tmp16(PressableOpacity, obj3);
      }
      obj2.children = tmp14Result1;
      return metroImportDefault(tmp15, obj2);
    }
  }
  let banner1;
  const tmp22 = BannerDefault;
  if (displayProfile != null) {
    banner1 = displayProfile.banner;
  }
  tmp14Result1 = tmp14(tmp22, { style, bannerSource: source, backgroundColor: userProfileBannerColor, bannerSafeArea, bannerHeight }, banner1);
};
