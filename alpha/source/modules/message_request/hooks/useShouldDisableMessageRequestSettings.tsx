// Module ID: 18474
// Function ID: 18475
// Name: useShouldDisableMessageRequestSettings
// Dependencies: [5954, 5967, 8410, 2]
// Exports: useShouldDisableMessageRequestSettings

// Module 18474 (useShouldDisableMessageRequestSettings)
import AgeVerificationUtils from "AgeVerificationUtils" /* 5954 */;
import RegionalFeatureConfigUtils from "RegionalFeatureConfigUtils" /* 5967 */;
import SettingsDefaultFeature from "SettingsDefaultFeature" /* 8410 */;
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
