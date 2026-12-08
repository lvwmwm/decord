// Module ID: 8281
// Function ID: 8282
// Name: SensitiveMediaGoreRedactionSettingsUtils
// Dependencies: [19, 1389, 1071, 1197, 5850, 8278, 5837, 5013, 2]
// Exports: getGoreContentSettingOrDefault, resolveGoreSettingWithDefaultsForTeen, updateGoreContentSetting, useSensitiveContentFilterHelpArticle

// Module 8281 (SensitiveMediaGoreRedactionSettingsUtils)
import Constants from "Constants" /* 1071 */;
import preloaded_user_settings from "preloaded_user_settings" /* 1197 */;
import UserSettings from "UserSettings" /* 5013 */;
import AgeVerificationUtils from "AgeVerificationUtils" /* 5837 */;
import RegionalFeatureConfigUtils from "RegionalFeatureConfigUtils" /* 5850 */;
import SettingsDefaultFeature from "SettingsDefaultFeature" /* 8278 */;
import react from "react" /* 19 */;
import UserStore from "UserStore" /* 1389 */;
import size from "module_2" /* 2 */;

function resolveGoreSettingWithDefaults(isFriend) {
  let SHOW;
  let isDm;
  let setting;
  ({ setting, isDm } = isFriend);
  if (isDm === undefined) {
    isDm = false;
  }
  let flag = isFriend.isFriend;
  if (flag === undefined) {
    flag = false;
  }
  if (null != setting) {
    if (setting !== preloaded_user_settings.ExplicitContentRedaction.UNSET_EXPLICIT_CONTENT_REDACTION) {
      return setting;
    }
  }
  const currentUser = UserStore.getCurrentUser();
  const obj = RegionalFeatureConfigUtils;
  if (obj.isSettingTeenByDefault(SettingsDefaultFeature.SettingsDefaultFeature.SENSITIVE_CONTENT)) {
    let BLUR;
    const tmp4Result = AgeVerificationUtils;
    if (!tmp4Result.isVerifiedAdult()) {
      let flag2 = isDm;
      if (isDm === undefined) {
        flag2 = false;
      }
      let flag3 = flag;
      if (flag === undefined) {
        flag3 = false;
      }
      if (flag2) {
        if (!flag3) {
          BLUR = tmp4(1197).ExplicitContentRedaction.BLOCK;
        }
      }
      BLUR = tmp4(1197).ExplicitContentRedaction.BLUR;
    }
    return BLUR;
  }
  let nsfwAllowed;
  if (currentUser != null) {
    nsfwAllowed = currentUser.nsfwAllowed;
  }
  if (false === nsfwAllowed) {
    if (isDm === undefined) {
      isDm = false;
    }
    if (flag === undefined) {
      flag = false;
    }
    if (isDm) {
      let BLUR2;
      if (flag) {
        BLUR2 = tmp4(1197).ExplicitContentRedaction.BLUR;
      }
      SHOW = BLUR2;
    }
    const ExplicitContentRedaction2 = tmp4(1197).ExplicitContentRedaction;
    BLUR2 = isDm ? ExplicitContentRedaction2.BLOCK : ExplicitContentRedaction2.BLUR;
  } else {
    let flag4 = isDm;
    if (isDm === undefined) {
      flag4 = false;
    }
    let flag5 = flag;
    if (flag === undefined) {
      flag5 = false;
    }
    if (flag4) {
      if (flag5) {
        SHOW = tmp4(1197).ExplicitContentRedaction.SHOW;
      }
    }
    const ExplicitContentRedaction = tmp4(1197).ExplicitContentRedaction;
    SHOW = flag4 ? ExplicitContentRedaction.BLOCK : ExplicitContentRedaction.SHOW;
  }
  BLUR = SHOW;
}
const HelpdeskArticles = Constants.HelpdeskArticles;
const result = size.fileFinishedImporting("modules/explicit_media_redaction/SensitiveMediaGoreRedactionSettingsUtils.tsx");

export { resolveGoreSettingWithDefaults };
export function resolveGoreSettingWithDefaultsForTeen(isDm) {
  let flag = isDm.isDm;
  if (flag === undefined) {
    flag = false;
  }
  let flag2 = isDm.isFriend;
  if (flag2 === undefined) {
    flag2 = false;
  }
  if (flag) {
    let BLUR;
    if (flag2) {
      BLUR = preloaded_user_settings.ExplicitContentRedaction.BLUR;
    }
    return BLUR;
  }
  const ExplicitContentRedaction = preloaded_user_settings.ExplicitContentRedaction;
  BLUR = flag ? ExplicitContentRedaction.BLOCK : ExplicitContentRedaction.BLUR;
}
export function getGoreContentSettingOrDefault(arg0) {
  let goreContentFriendDm;
  let prop;
  let setting = arg0;
  if (arg0 == null) {
    const GoreContentSettings = UserSettings.GoreContentSettings;
    setting = GoreContentSettings.getSetting();
  }
  let goreContentGuilds;
  if (setting != null) {
    goreContentGuilds = setting.goreContentGuilds;
  }
  const obj = { goreContentGuilds: resolveGoreSettingWithDefaults({ setting: goreContentGuilds }), goreContentNonFriendDm: resolveGoreSettingWithDefaults({ setting: prop, isDm: true }), goreContentFriendDm: resolveGoreSettingWithDefaults({ setting: goreContentFriendDm, isDm: true, isFriend: true }) };
  prop = undefined;
  if (setting != null) {
    prop = setting.goreContentNonFriendDm;
  }
  goreContentFriendDm = undefined;
  if (setting != null) {
    goreContentFriendDm = setting.goreContentFriendDm;
  }
  return obj;
}
export function updateGoreContentSetting(arg0) {
  let goreContentFriendDm;
  let prop;
  const GoreContentSettings = UserSettings.GoreContentSettings;
  const setting = GoreContentSettings.getSetting();
  let goreContentGuilds;
  if (setting != null) {
    goreContentGuilds = setting.goreContentGuilds;
  }
  const obj = { goreContentGuilds: resolveGoreSettingWithDefaults({ setting: goreContentGuilds }), goreContentNonFriendDm: resolveGoreSettingWithDefaults({ setting: prop, isDm: true }), goreContentFriendDm: resolveGoreSettingWithDefaults({ setting: goreContentFriendDm, isDm: true, isFriend: true }) };
  prop = undefined;
  if (setting != null) {
    prop = setting.goreContentNonFriendDm;
  }
  goreContentFriendDm = undefined;
  if (setting != null) {
    goreContentFriendDm = setting.goreContentFriendDm;
  }
  const GoreContentSettings2 = UserSettings.GoreContentSettings;
  const updateSetting = GoreContentSettings2.updateSetting;
  const obj2 = {};
  const merged = Object.assign(obj);
  const merged1 = Object.assign(arg0);
  updateSetting(obj2);
}
export function useSensitiveContentFilterHelpArticle() {
  let constants;
  return react.useMemo(() => constants.EXPLICIT_MEDIA_REDACTION, []);
}
