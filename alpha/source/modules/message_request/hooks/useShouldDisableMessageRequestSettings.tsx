// Module ID: 17969
// Function ID: 17970
// Name: useShouldDisableMessageRequestSettings
// Dependencies: [5833, 5846, 8270, 2]
// Exports: useShouldDisableMessageRequestSettings

// Module 17969 (useShouldDisableMessageRequestSettings)
import AgeVerificationUtils from "AgeVerificationUtils" /* 5833 */;
import RegionalFeatureConfigUtils from "RegionalFeatureConfigUtils" /* 5846 */;
import SettingsDefaultFeature from "SettingsDefaultFeature" /* 8270 */;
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
