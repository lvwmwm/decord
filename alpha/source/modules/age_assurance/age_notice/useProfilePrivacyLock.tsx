// Module ID: 16619
// Function ID: 16620
// Name: useProfilePrivacyLock
// Dependencies: [5875, 8299, 5862, 2]
// Exports: useIsProfilePrivacyLocked, useProfilePrivacyNoticeVariant

// Module 16619 (useProfilePrivacyLock)
import AgeVerificationUtils from "AgeVerificationUtils" /* 5862 */;
import RegionalFeatureConfigUtils from "RegionalFeatureConfigUtils" /* 5875 */;
import SettingsDefaultFeature from "SettingsDefaultFeature" /* 8299 */;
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
