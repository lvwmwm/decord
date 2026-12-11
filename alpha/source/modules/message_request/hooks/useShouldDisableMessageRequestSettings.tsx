// Module ID: 18093
// Function ID: 18094
// Name: useShouldDisableMessageRequestSettings
// Dependencies: [5885, 5898, 8330, 2]
// Exports: useShouldDisableMessageRequestSettings

// Module 18093 (useShouldDisableMessageRequestSettings)
import AgeVerificationUtils from "AgeVerificationUtils" /* 5885 */;
import RegionalFeatureConfigUtils from "RegionalFeatureConfigUtils" /* 5898 */;
import SettingsDefaultFeature from "SettingsDefaultFeature" /* 8330 */;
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
