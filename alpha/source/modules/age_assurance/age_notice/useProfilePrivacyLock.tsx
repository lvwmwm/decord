// Module ID: 17319
// Function ID: 17320
// Name: useProfilePrivacyLock
// Dependencies: [6063, 8508, 6050, 2]
// Exports: useIsProfilePrivacyLocked, useProfilePrivacyNoticeVariant

// Module 17319 (useProfilePrivacyLock)
import AgeVerificationUtils from "AgeVerificationUtils" /* 6050 */;
import RegionalFeatureConfigUtils from "RegionalFeatureConfigUtils" /* 6063 */;
import SettingsDefaultFeature from "SettingsDefaultFeature" /* 8508 */;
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
