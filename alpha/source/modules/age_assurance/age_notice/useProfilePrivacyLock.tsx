// Module ID: 17333
// Function ID: 17334
// Name: useProfilePrivacyLock
// Dependencies: [6065, 8512, 6052, 2]
// Exports: useIsProfilePrivacyLocked, useProfilePrivacyNoticeVariant

// Module 17333 (useProfilePrivacyLock)
import AgeVerificationUtils from "AgeVerificationUtils" /* 6052 */;
import RegionalFeatureConfigUtils from "RegionalFeatureConfigUtils" /* 6065 */;
import SettingsDefaultFeature from "SettingsDefaultFeature" /* 8512 */;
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
