// Module ID: 17390
// Function ID: 17391
// Name: useProfilePrivacyLock
// Dependencies: [6066, 8513, 6053, 2]
// Exports: useIsProfilePrivacyLocked, useProfilePrivacyNoticeVariant

// Module 17390 (useProfilePrivacyLock)
import AgeVerificationUtils from "AgeVerificationUtils" /* 6053 */;
import RegionalFeatureConfigUtils from "RegionalFeatureConfigUtils" /* 6066 */;
import SettingsDefaultFeature from "SettingsDefaultFeature" /* 8513 */;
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
