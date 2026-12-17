// Module ID: 8978
// Function ID: 8979
// Name: profile_customization/ProfileCustomizationUtils
// Dependencies: [8979, 1089, 1418, 2]
// Exports: getAvatarSource, getProfileAvatarURL, getUserProfileBannerColor, useUserProfileBannerColor

// Module 8978 (profile_customization/ProfileCustomizationUtils)
import utils_ColorUtils from "utils/ColorUtils" /* 1089 */;
import AvatarUtils from "AvatarUtils" /* 1418 */;
import VideoBackground from "VideoBackground" /* 8979 */;
import size from "module_2" /* 2 */;

function useUserProfileBannerBackgroundColor(arg0) {
  let displayProfile;
  let guildId;
  let pendingAvatarSrc;
  let user;
  ({ user, guildId, pendingAvatarSrc, displayProfile } = arg0);
  let tmp = null;
  if (null != user) {
    if (undefined === pendingAvatarSrc) {
      pendingAvatarSrc = user.getAvatarURL(guildId, 80, false);
    } else if (null == pendingAvatarSrc) {
      let avatarURL;
      if (null != guildId) {
        avatarURL = user.getAvatarURL(undefined, 80, false);
      } else {
        const obj = { avatar: null };
        const getUserAvatarURL = AvatarUtils.getUserAvatarURL;
        AvatarUtils;
        const merged = Object.assign(user);
        avatarURL = getUserAvatarURL(obj);
      }
      pendingAvatarSrc = avatarURL;
    }
    tmp = pendingAvatarSrc;
  }
  const obj2 = VideoBackground;
  const memoizedImageSourceResult = obj2.memoizedImageSource(tmp);
  const rgb2int = utils_ColorUtils.rgb2int;
  utils_ColorUtils;
  let primaryColor;
  const obj3 = VideoBackground;
  const rgb2intResult = rgb2int(obj3.useDominantColorFromImage(tmp, memoizedImageSourceResult));
  if (displayProfile != null) {
    primaryColor = displayProfile.primaryColor;
  }
  if (primaryColor == null) {
    primaryColor = rgb2intResult;
  }
  return primaryColor;
}
const result = size.fileFinishedImporting("modules/profile_customization/native/ProfileCustomizationUtils.tsx");

export { useUserProfileBannerBackgroundColor };
export function useUserProfileBannerColor(user) {
  let displayProfile;
  let guildId;
  let pendingAccentColor;
  let pendingAvatarSrc;
  let pendingThemeColors;
  let primaryColor;
  ({ displayProfile, pendingAccentColor, pendingThemeColors } = user);
  const obj = { user: user.user, guildId, pendingAvatarSrc };
  guildId = undefined;
  pendingAvatarSrc = user.pendingAvatarSrc;
  const tmp = useUserProfileBannerBackgroundColor;
  if (displayProfile != null) {
    guildId = displayProfile.guildId;
  }
  const tmpResult = tmp(obj);
  if (null === pendingAccentColor) {
    let first;
    if (displayProfile != null) {
      const themeColors = displayProfile.themeColors;
      if (themeColors != null) {
        first = themeColors[0];
      }
    }
    primaryColor = first;
  } else if (displayProfile != null) {
    primaryColor = displayProfile.primaryColor;
  }
  let first1;
  if (pendingThemeColors != null) {
    first1 = pendingThemeColors[0];
  }
  if (first1 == null) {
    first1 = pendingAccentColor;
  }
  if (first1 == null) {
    first1 = primaryColor;
  }
  if (first1 == null) {
    first1 = tmpResult;
  }
  return first1;
}
export function getUserProfileBannerColor(automaticColor) {
  let displayProfile;
  let pendingAccentColor;
  let pendingThemeColors;
  let primaryColor;
  ({ displayProfile, pendingAccentColor, pendingThemeColors } = automaticColor);
  automaticColor = automaticColor.automaticColor;
  if (null === pendingAccentColor) {
    let first;
    if (displayProfile != null) {
      const themeColors = displayProfile.themeColors;
      if (themeColors != null) {
        first = themeColors[0];
      }
    }
    primaryColor = first;
  } else if (displayProfile != null) {
    primaryColor = displayProfile.primaryColor;
  }
  let first1;
  if (pendingThemeColors != null) {
    first1 = pendingThemeColors[0];
  }
  if (first1 == null) {
    first1 = pendingAccentColor;
  }
  if (first1 == null) {
    first1 = primaryColor;
  }
  if (first1 == null) {
    first1 = automaticColor;
  }
  return first1;
}
export function getAvatarSource(getAvatarURL, arg1, arg2, arg3) {
  let tmp5 = null;
  const memoizedImageSource = VideoBackground.memoizedImageSource;
  VideoBackground;
  if (null != getAvatarURL) {
    let avatarURL = arg2;
    if (undefined === arg2) {
      avatarURL = getAvatarURL.getAvatarURL(arg1, 80, tmp4);
    } else if (null == avatarURL) {
      let avatarURL1;
      if (null != arg1) {
        avatarURL1 = getAvatarURL.getAvatarURL(undefined, 80, tmp4);
      } else {
        const obj = { avatar: null };
        const getUserAvatarURL = tmp(1418).getUserAvatarURL;
        AvatarUtils;
        const merged = Object.assign(getAvatarURL);
        avatarURL1 = getUserAvatarURL(obj);
      }
      avatarURL = avatarURL1;
    }
    tmp5 = avatarURL;
  }
  return memoizedImageSource(tmp5);
}
export function getProfileAvatarURL(user, arg1, pendingAvatarSrc) {
  let flag = arg3;
  if (arg3 === undefined) {
    flag = false;
  }
  let tmp = null;
  if (null != user) {
    let avatarURL = pendingAvatarSrc;
    if (undefined === pendingAvatarSrc) {
      avatarURL = user.getAvatarURL(arg1, 80, flag);
    } else if (null == avatarURL) {
      let avatarURL1;
      if (null != arg1) {
        avatarURL1 = user.getAvatarURL(undefined, 80, flag);
      } else {
        const obj = { avatar: null };
        const getUserAvatarURL = AvatarUtils.getUserAvatarURL;
        AvatarUtils;
        const merged = Object.assign(user);
        avatarURL1 = getUserAvatarURL(obj);
      }
      avatarURL = avatarURL1;
    }
    tmp = avatarURL;
  }
  return tmp;
}
