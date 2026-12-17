// Module ID: 17017
// Function ID: 17018
// Name: useProfilePrivacyLock
// Dependencies: [5986, 8423, 5973, 2]
// Exports: useIsProfilePrivacyLocked, useProfilePrivacyNoticeVariant

// Module 17017 (useProfilePrivacyLock)
import AgeVerificationUtils from "AgeVerificationUtils" /* 5973 */;
import RegionalFeatureConfigUtils from "RegionalFeatureConfigUtils" /* 5986 */;
import SettingsDefaultFeature from "SettingsDefaultFeature" /* 8423 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/age_assurance/age_notice/useProfilePrivacyLock.tsx");

export function useIsProfilePrivacyLocked() {
  const obj = RegionalFeatureConfigUtils;
  let isSettingTeenByDefault = obj.useIsSettingTeenByDefault(SettingsDefaultFeature.SettingsDefaultFeature.PROFILE_VISIBILITY_FRIENDS_ONLY);
  const obj2 = AgeVerificationUtils;
  if (isSettingTeenByDefault) {
    isSettingTeenByDefault = !obj2.useIsVerifiedAdult();
  }
  return isSettingTeenByDefault;
}
export function useProfilePrivacyNoticeVariant() {
  const obj = RegionalFeatureConfigUtils;
  let isSettingTeenByDefault = obj.useIsSettingTeenByDefault(SettingsDefaultFeature.SettingsDefaultFeature.PROFILE_VISIBILITY_FRIENDS_ONLY);
  const obj2 = AgeVerificationUtils;
  if (isSettingTeenByDefault) {
    isSettingTeenByDefault = !obj2.useIsVerifiedAdult();
  }
  AgeVerificationUtils;
  if (isSettingTeenByDefault) {
    let str = "unconfirmed";
    if (tmp5) {
      str = "teen";
    }
    return str;
  }
}
