// Module ID: 17821
// Function ID: 17822
// Name: useShouldDisableMessageRequestSettings
// Dependencies: [5798, 5811, 8233, 2]
// Exports: useShouldDisableMessageRequestSettings

// Module 17821 (useShouldDisableMessageRequestSettings)
import AgeVerificationUtils from "AgeVerificationUtils" /* 5798 */;
import RegionalFeatureConfigUtils from "RegionalFeatureConfigUtils" /* 5811 */;
import SettingsDefaultFeature from "SettingsDefaultFeature" /* 8233 */;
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
