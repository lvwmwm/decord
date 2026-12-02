// Module ID: 17654
// Function ID: 17655
// Name: useShouldDisableMessageRequestSettings
// Dependencies: [6883, 5763, 5771, 2]
// Exports: useShouldDisableMessageRequestSettings

// Module 17654 (useShouldDisableMessageRequestSettings)
import RegionalFeatureConfigUtils from "RegionalFeatureConfigUtils" /* 5763 */;
import SettingsDefaultFeature from "SettingsDefaultFeature" /* 5771 */;
import AgeVerificationUtils from "AgeVerificationUtils" /* 6883 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/message_request/hooks/useShouldDisableMessageRequestSettings.tsx");

export function useShouldDisableMessageRequestSettings() {
  const obj = AgeVerificationUtils;
  let isVerifiedTeen = obj.useIsVerifiedTeen();
  const useIsSettingTeenByDefault = RegionalFeatureConfigUtils.useIsSettingTeenByDefault;
  RegionalFeatureConfigUtils;
  if (isVerifiedTeen) {
    isVerifiedTeen = useIsSettingTeenByDefault(SettingsDefaultFeature.SettingsDefaultFeature.MESSAGE_REQUEST_RESTRICTIONS);
  }
  return isVerifiedTeen;
}
